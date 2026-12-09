// Shared by the Ginou app and the RestWidget extension.
// One rest timer: the end time is the source of truth, so the countdown stays right while the app is suspended.
import Foundation
import UserNotifications
#if canImport(ActivityKit)
import ActivityKit
#endif

public struct RestState: Codable, Equatable {
    public var id: String
    public var end: Double        // ms since 1970, when the rest ends (running)
    public var dur: Int           // seconds, for the progress bar
    public var paused: Bool
    public var left: Int          // seconds left while paused
    public var rev: Int
    public var step: Int
    public var exercise: String
    public var setText: String
    public var nextText: String
    public var sound: Bool
    public var fired: Bool?
}

public extension Notification.Name {
    static let ginouRestChanged = Notification.Name("ginouRestChanged")
}

@available(iOS 16.1, *)
public struct RestAttributes: ActivityAttributes {
    public struct ContentState: Codable, Hashable {
        public var end: Date
        public var dur: Int
        public var paused: Bool
        public var left: Int
        public var exercise: String
        public var setText: String
        public var nextText: String
        public var step: Int
        public var rev: Int
    }
    public var startedAt: Date
}

public enum RestStore {
    static let key = "ginou.rest.state.v1"
    static var defaults: UserDefaults { UserDefaults.standard }
    public static func load() -> RestState? {
        guard let d = defaults.data(forKey: key) else { return nil }
        return try? JSONDecoder().decode(RestState.self, from: d)
    }
    public static func save(_ s: RestState?) {
        if let s = s, let d = try? JSONEncoder().encode(s) { defaults.set(d, forKey: key) } else { defaults.removeObject(forKey: key) }
    }
    public static var rev: Int {
        get { defaults.integer(forKey: key + ".rev") }
        set { defaults.set(newValue, forKey: key + ".rev") }
    }
}

public enum RestEngine {
    static let endId = "ginou.rest.end"
    static func nowMs() -> Double { Date().timeIntervalSince1970 * 1000 }

    public static func leftSeconds(_ s: RestState) -> Int {
        if s.paused { return max(0, s.left) }
        return max(0, Int(ceil((s.end - nowMs()) / 1000)))
    }

    // ---- actions from the Lock Screen / Dynamic Island ----
    public static func adjust(_ d: Int) async {
        guard var s = RestStore.load() else { return }
        let n = nowMs()
        if s.paused {
            s.left = max(0, s.left + d)
            if d > 0 { s.dur = max(s.dur, s.left) }
        } else if leftSeconds(s) == 0 {
            guard d > 0 else { return }
            s.end = n + Double(d) * 1000; s.dur = d; s.fired = false
        } else {
            s.end = max(n, s.end + Double(d) * 1000)
            s.dur = max(leftSeconds(s), s.dur + d, 1)
            if leftSeconds(s) == 0 { s.fired = false }
        }
        await commit(s)
    }

    public static func toggle() async {
        guard var s = RestStore.load() else { return }
        if !s.paused && leftSeconds(s) == 0 { return }
        if s.paused { s.end = nowMs() + Double(s.left) * 1000; s.paused = false }
        else { s.left = leftSeconds(s); s.paused = true }
        await commit(s)
    }

    public static func skip() async { await commit(nil) }

    static func commit(_ s: RestState?) async {
        var st = s
        let r = RestStore.rev + 1
        st?.rev = r
        RestStore.rev = r
        RestStore.save(st)
        if #available(iOS 16.2, *) { await renderActivity(st) }
        // tell the open app right away; the alert is rescheduled after
        await MainActor.run { NotificationCenter.default.post(name: .ginouRestChanged, object: nil) }
        scheduleEnd(st)
    }

    // ---- from the Ginou web app ----
    public static func setFromApp(_ s: RestState?, rev: Int) async {
        RestStore.rev = max(RestStore.rev, rev)
        RestStore.save(s)
        await render(s)
    }

    /// Lock Screen first (that's what the person is looking at), then the end-of-rest alert.
    static func render(_ s: RestState?) async {
        if #available(iOS 16.2, *) { await renderActivity(s) }
        scheduleEnd(s)
    }

    /// The "rest over" alert works while the phone is locked: a local notification at the end time.
    static func scheduleEnd(_ s: RestState?) {
        let c = UNUserNotificationCenter.current()
        // Rest already over: leave the scheduled/delivered alert alone (the app may notice the end a moment before iOS shows it).
        if let s = s, !s.paused, s.end <= nowMs() + 500 { return }
        c.removePendingNotificationRequests(withIdentifiers: [endId])
        guard let s = s, !s.paused else { c.removeDeliveredNotifications(withIdentifiers: [endId]); return }
        let secs = (s.end - nowMs()) / 1000
        guard secs > 0.5 else { return }
        c.removeDeliveredNotifications(withIdentifiers: [endId])
        let content = UNMutableNotificationContent()
        content.title = "Ready for your next set"
        content.body = s.nextText.isEmpty ? s.exercise : s.nextText
        if s.sound { content.sound = .default }
        content.threadIdentifier = "ginou.rest"
        if #available(iOS 15.0, *) { content.interruptionLevel = .active }
        let req = UNNotificationRequest(identifier: endId, content: content,
                                        trigger: UNTimeIntervalNotificationTrigger(timeInterval: secs, repeats: false))
        c.add(req, withCompletionHandler: nil)
    }

    @available(iOS 16.2, *)
    static func renderActivity(_ s: RestState?) async {
        let acts = Activity<RestAttributes>.activities
        guard let s = s else {
            for a in acts { await a.end(nil, dismissalPolicy: .immediate) }
            return
        }
        let st = RestAttributes.ContentState(
            end: Date(timeIntervalSince1970: s.end / 1000), dur: max(1, s.dur), paused: s.paused, left: s.left,
            exercise: s.exercise, setText: s.setText, nextText: s.nextText, step: s.step, rev: s.rev)
        let content = ActivityContent(state: st, staleDate: s.paused ? nil : st.end)
        if let a = acts.first {
            await a.update(content)
            if acts.count > 1 { for b in acts.dropFirst() { await b.end(nil, dismissalPolicy: .immediate) } }
        } else if ActivityAuthorizationInfo().areActivitiesEnabled && (s.paused || leftSeconds(s) > 0) {
            _ = try? Activity.request(attributes: RestAttributes(startedAt: Date()), content: content, pushType: nil)
        }
    }
}
