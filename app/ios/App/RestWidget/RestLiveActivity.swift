// Lock Screen Live Activity and Dynamic Island for Ginou's rest timer.
import SwiftUI
import WidgetKit
import ActivityKit
import AppIntents

let ginouCoral = Color(red: 234 / 255, green: 97 / 255, blue: 19 / 255) // Iron orange #EA6113
let ginouInk = Color(red: 0.08, green: 0.085, blue: 0.1)

private func clock(_ s: Int) -> String {
    let m = max(0, s) / 60, x = max(0, s) % 60
    return String(format: "%d:%02d", m, x)
}

struct RestPhase {
    let ready: Bool
    let paused: Bool
    init(_ s: RestAttributes.ContentState, stale: Bool) {
        paused = s.paused
        ready = !s.paused && (stale || s.end <= Date())
    }
    var label: String { ready ? "READY" : paused ? "PAUSED" : "RESTING" }
}

struct Countdown: View {
    let s: RestAttributes.ContentState
    let stale: Bool
    var body: some View {
        let p = RestPhase(s, stale: stale)
        let now = Date()
        Group {
            if p.ready {
                Text("Go")
            } else if p.paused || s.end <= now {
                Text(clock(s.left))
            } else {
                Text(timerInterval: now...s.end, countsDown: true)
            }
        }
        // +15 / −15 / pause: the digits roll to the new time instead of cross-fading
        .contentTransition(.numericText())
        .monospacedDigit()
        .animation(.snappy(duration: 0.35), value: s.rev)
    }
}

struct RestBar: View {
    let s: RestAttributes.ContentState
    let stale: Bool
    var body: some View {
        let p = RestPhase(s, stale: stale)
        let start = s.end.addingTimeInterval(-Double(max(1, s.dur)))
        Group {
            if p.ready {
                ProgressView(value: 1.0)
            } else if p.paused || s.end <= Date() || start >= s.end {
                ProgressView(value: Double(max(0, s.left)), total: Double(max(1, s.dur)))
            } else {
                ProgressView(timerInterval: start...s.end, countsDown: true) { EmptyView() } currentValueLabel: { EmptyView() }
            }
        }
        .tint(p.paused ? Color.gray : ginouCoral)
    }
}

@available(iOS 17.0, *)
struct RestButtons: View {
    let s: RestAttributes.ContentState
    let stale: Bool
    var body: some View {
        let p = RestPhase(s, stale: stale)
        HStack(spacing: 8) {
            if p.ready {
                pill(RestAdjustIntent(seconds: s.step), "+\(s.step) s", strong: false)
                pill(RestSkipIntent(), "Done", strong: true)
            } else {
                pill(RestAdjustIntent(seconds: -s.step), "−\(s.step)", strong: false)
                pill(RestAdjustIntent(seconds: s.step), "+\(s.step)", strong: false)
                Button(intent: RestToggleIntent()) {
                    Image(systemName: s.paused ? "play.fill" : "pause.fill")
                        .font(.system(size: 15, weight: .bold))
                        .frame(maxWidth: .infinity, minHeight: 36)
                        .background(Capsule().fill(Color.white.opacity(0.14)))
                }
                .buttonStyle(.plain)
                .accessibilityLabel(s.paused ? "Resume rest" : "Pause rest")
                pill(RestSkipIntent(), "Skip", strong: true)
            }
        }
        .foregroundColor(.white)
    }

    func pill<I: AppIntent>(_ intent: I, _ title: String, strong: Bool) -> some View {
        Button(intent: intent) {
            Text(title)
                .font(.system(size: 15, weight: .bold, design: .rounded))
                .monospacedDigit()
                .frame(maxWidth: .infinity, minHeight: 36)
                .background(Capsule().fill(strong ? ginouCoral : Color.white.opacity(0.14)))
        }
        .buttonStyle(.plain)
    }
}

struct RestLockView: View {
    let s: RestAttributes.ContentState
    let stale: Bool
    var body: some View {
        let p = RestPhase(s, stale: stale)
        VStack(alignment: .leading, spacing: 10) {
            HStack(alignment: .center, spacing: 12) {
                VStack(alignment: .leading, spacing: 3) {
                    HStack(spacing: 6) {
                        Circle().fill(p.paused ? Color.gray : ginouCoral).frame(width: 6, height: 6)
                        Text(p.label).font(.system(size: 11, weight: .heavy)).kerning(0.8)
                            .foregroundColor(p.paused ? .gray : ginouCoral)
                        Text("· GINOU").font(.system(size: 11, weight: .heavy)).kerning(0.8).foregroundColor(.white.opacity(0.45))
                    }
                    Text(p.ready ? "Ready for your next set" : s.exercise)
                        .font(.system(size: 17, weight: .bold)).foregroundColor(.white).lineLimit(1)
                    if !p.ready && !s.setText.isEmpty {
                        Text(s.setText).font(.system(size: 13, weight: .semibold)).foregroundColor(.white.opacity(0.75)).lineLimit(1)
                    }
                    Text(s.nextText).font(.system(size: 12)).foregroundColor(.white.opacity(0.6)).lineLimit(1)
                }
                Spacer(minLength: 4)
                Countdown(s: s, stale: stale)
                    .font(.system(size: 40, weight: .heavy, design: .rounded))
                    .monospacedDigit()
                    .foregroundColor(p.ready ? ginouCoral : p.paused ? .white.opacity(0.55) : .white)
                    .multilineTextAlignment(.trailing)
                    .frame(maxWidth: 120, alignment: .trailing)
            }
            RestBar(s: s, stale: stale)
            if #available(iOS 17.0, *) { RestButtons(s: s, stale: stale) }
        }
        .padding(16)
    }
}

struct RestLiveActivity: Widget {
    var body: some WidgetConfiguration {
        ActivityConfiguration(for: RestAttributes.self) { ctx in
            RestLockView(s: ctx.state, stale: ctx.isStale)
                .activityBackgroundTint(ginouInk.opacity(0.94))
                .activitySystemActionForegroundColor(.white)
        } dynamicIsland: { ctx in
            let p = RestPhase(ctx.state, stale: ctx.isStale)
            return DynamicIsland {
                DynamicIslandExpandedRegion(.leading) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(p.label).font(.system(size: 11, weight: .heavy)).foregroundColor(p.paused ? .gray : ginouCoral)
                        Text(p.ready ? "Next set" : ctx.state.exercise).font(.system(size: 15, weight: .bold)).lineLimit(1)
                    }
                    .padding(.leading, 4)
                }
                DynamicIslandExpandedRegion(.trailing) {
                    Countdown(s: ctx.state, stale: ctx.isStale)
                        .font(.system(size: 30, weight: .heavy, design: .rounded))
                        .monospacedDigit()
                        .foregroundColor(p.ready ? ginouCoral : .white)
                        .frame(maxWidth: 100, alignment: .trailing)
                        .padding(.trailing, 4)
                }
                DynamicIslandExpandedRegion(.bottom) {
                    VStack(alignment: .leading, spacing: 8) {
                        RestBar(s: ctx.state, stale: ctx.isStale)
                        Text([p.ready ? "" : ctx.state.setText, ctx.state.nextText].filter { !$0.isEmpty }.joined(separator: " · "))
                            .font(.system(size: 12)).foregroundColor(.white.opacity(0.65)).lineLimit(1)
                        if #available(iOS 17.0, *) { RestButtons(s: ctx.state, stale: ctx.isStale) }
                    }
                }
            } compactLeading: {
                Image(systemName: p.ready ? "checkmark.circle.fill" : p.paused ? "pause.circle.fill" : "timer")
                    .foregroundColor(p.paused ? .gray : ginouCoral)
            } compactTrailing: {
                Countdown(s: ctx.state, stale: ctx.isStale)
                    .font(.system(size: 15, weight: .bold, design: .rounded))
                    .monospacedDigit()
                    .foregroundColor(p.ready ? ginouCoral : .white)
                    .frame(maxWidth: 50)
            } minimal: {
                Image(systemName: p.ready ? "checkmark.circle.fill" : "timer")
                    .foregroundColor(ginouCoral)
            }
            .keylineTint(ginouCoral)
        }
    }
}
