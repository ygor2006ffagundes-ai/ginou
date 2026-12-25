// Writes finished Ginou workouts to Apple Health. Write only: Ginou never reads other health data.
import Foundation
import UIKit
import Capacitor
import HealthKit

@objc(HealthPlugin)
public class HealthPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "HealthPlugin"
    public let jsName = "Health"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "status", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "requestPermission", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "saveWorkout", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "deleteWorkout", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "openSettings", returnType: CAPPluginReturnPromise)
    ]
    private let store = HKHealthStore()
    private static let revKey = "GinouRevision"
    private let energy = HKQuantityType(.activeEnergyBurned)
    private let distances = [HKQuantityType(.distanceWalkingRunning), HKQuantityType(.distanceCycling), HKQuantityType(.distanceSwimming)]
    private var writeTypes: Set<HKSampleType> { Set([HKObjectType.workoutType(), energy] + distances) }

    private func allowed(_ t: HKObjectType) -> Bool { store.authorizationStatus(for: t) == .sharingAuthorized }

    private func payload() -> [String: Any] {
        let ok = HKHealthStore.isHealthDataAvailable()
        let p: String
        switch store.authorizationStatus(for: HKObjectType.workoutType()) {
        case .sharingAuthorized: p = "granted"
        case .sharingDenied: p = "denied"
        default: p = "prompt"
        }
        return ["platform": "ios", "available": ok, "permission": ok ? p : "denied", "calories": ok && allowed(energy)]
    }

    @objc func status(_ call: CAPPluginCall) { call.resolve(payload()) }

    @objc func requestPermission(_ call: CAPPluginCall) {
        guard HKHealthStore.isHealthDataAvailable() else { call.resolve(payload()); return }
        store.requestAuthorization(toShare: writeTypes, read: nil) { _, error in
            if let e = error { call.reject(e.localizedDescription) } else { call.resolve(self.payload()) }
        }
    }

    private func activity(_ kind: String) -> HKWorkoutActivityType {
        switch kind {
        case "running": return .running
        case "walking": return .walking
        case "hiking": return .hiking
        case "cycling": return .cycling
        case "rowing": return .rowing
        case "swimming": return .swimming
        case "stairs": return .stairClimbing
        case "elliptical": return .elliptical
        case "hiit": return .highIntensityIntervalTraining
        case "rope": return .jumpRope
        case "mobility": return .flexibility
        case "core": return .coreTraining
        case "cardio": return .mixedCardio
        default: return .traditionalStrengthTraining
        }
    }

    private func distanceType(_ kind: String) -> HKQuantityType? {
        switch kind {
        case "running", "walking", "hiking": return HKQuantityType(.distanceWalkingRunning)
        case "cycling": return HKQuantityType(.distanceCycling)
        case "swimming": return HKQuantityType(.distanceSwimming)
        default: return nil
        }
    }

    @objc func saveWorkout(_ call: CAPPluginCall) {
        guard let id = call.getString("id"), let s = call.getDouble("start"), let e = call.getDouble("end"), e > s else {
            call.reject("Missing workout time"); return
        }
        guard allowed(HKObjectType.workoutType()) else { call.reject("Apple Health access is off"); return }
        let rev = call.getInt("rev") ?? 1
        let kind = call.getString("kind") ?? "strength"
        let title = call.getString("title") ?? "Workout"
        let kcal = call.getDouble("kcal") ?? 0
        let meters = call.getDouble("meters") ?? 0
        let start = Date(timeIntervalSince1970: s / 1000), end = Date(timeIntervalSince1970: e / 1000)
        Task {
            do {
                let tag: [String: Any] = [HKMetadataKeyExternalUUID: id, Self.revKey: rev]
                let conf = HKWorkoutConfiguration()
                conf.activityType = activity(kind)
                let builder = HKWorkoutBuilder(healthStore: store, configuration: conf, device: .local())
                try await builder.beginCollection(at: start)
                var samples: [HKSample] = []
                if kcal > 0, allowed(energy) {
                    samples.append(HKQuantitySample(type: energy, quantity: HKQuantity(unit: .kilocalorie(), doubleValue: kcal), start: start, end: end, metadata: tag))
                }
                if meters > 0, let t = distanceType(kind), allowed(t) {
                    samples.append(HKQuantitySample(type: t, quantity: HKQuantity(unit: .meter(), doubleValue: meters), start: start, end: end, metadata: tag))
                }
                if !samples.isEmpty { try await builder.addSamples(samples) }
                var meta = tag
                meta[HKMetadataKeyWorkoutBrandName] = title
                try await builder.addMetadata(meta)
                try await builder.endCollection(at: end)
                _ = try await builder.finishWorkout()
                // the new version is in: now remove the older ones, so an edited workout is never doubled or lost
                await remove(id, except: rev)
                call.resolve(["saved": true, "calories": kcal > 0])
            } catch { call.reject(error.localizedDescription) }
        }
    }

    private func remove(_ id: String, except rev: Int?) async {
        var p = HKQuery.predicateForObjects(withMetadataKey: HKMetadataKeyExternalUUID, operatorType: .equalTo, value: id)
        if let r = rev {
            let other = HKQuery.predicateForObjects(withMetadataKey: Self.revKey, operatorType: .notEqualTo, value: r)
            p = NSCompoundPredicate(andPredicateWithSubpredicates: [p, other])
        }
        for t in writeTypes where allowed(t) { _ = try? await store.deleteObjects(of: t, predicate: p) }
    }

    @objc func deleteWorkout(_ call: CAPPluginCall) {
        guard let id = call.getString("id") else { call.reject("Missing id"); return }
        guard allowed(HKObjectType.workoutType()) else { call.reject("Apple Health access is off"); return }
        Task { await remove(id, except: nil); call.resolve(["deleted": true]) }
    }

    @objc func openSettings(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            if let u = URL(string: "x-apple-health://") { UIApplication.shared.open(u) }
            call.resolve()
        }
    }
}
