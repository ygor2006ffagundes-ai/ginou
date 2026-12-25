# Ginou native app (iPhone + Android)

The same Ginou web app, packaged with Capacitor, plus native code for the rest timer on the Lock Screen:

- **iPhone:** Live Activity on the Lock Screen and in the Dynamic Island, with −/+, pause/resume and skip (iOS 17+), and an alert when rest ends.
- **Android:** an ongoing notification that counts down by itself, with −/+ and Skip, an exact alarm when rest ends, and a Live Update (status bar chip / Samsung Now Bar) on Android 16.
- **Health sync:** finished workouts go to Apple Health (iPhone) or Health Connect (Android 14+), with type, name, time, estimated calories and distance. Write only, off until you turn it on in Profile. Editing or deleting a workout updates its entry.

The website (repo root, GitHub Pages) is not affected by anything in this folder.

## Folder

| Path | What it is |
|---|---|
| `native-src/ios/` | Swift sources: rest engine, Lock Screen button intents, Live Activity + Dynamic Island, plugin |
| `native-src/android/` | Java sources (plugin, notification, alarm, buttons) and icons |
| `scripts/setup-ios.rb`, `scripts/setup-android.mjs` | Add the native pieces to the generated projects (safe to run again) |
| `ios/`, `android/` | Generated projects, kept up to date by GitHub Actions |
| `web-src/` | The Ginou web app sources and `build2.py` |
| `test/android-e2e.mjs` | Emulator test run by GitHub Actions |

## Install on your Samsung (Android)

1. Download `ginou-test.apk` (sent in the chat, or from the `apk` branch on GitHub).
2. Open it on the phone. Allow "Install unknown apps" for the app you opened it with when asked.
3. Open Ginou. When you finish your first set, allow notifications.
4. In Ginou → Profile → Rest timer, tap **Allow exact alerts**. On Android 16, also tap **Allow live notifications** for the Now Bar chip.
5. Samsung tip: Settings → Apps → Ginou → Battery → **Unrestricted**, so alerts are never late.

Every test build is signed with the same key, so a new APK installs over the old one and keeps your data.
The app keeps its own data, separate from the website.

## Build and install on your iPhone (Mac + Xcode)

One-time setup:

1. Install **Xcode** from the Mac App Store and open it once.
2. Install **Node.js 22** (nodejs.org).
3. In Terminal:
   ```sh
   git clone -b native https://github.com/ygor2006ffagundes-ai/ginou.git
   cd ginou/app
   npm install
   npm run ios
   ```
   Xcode opens the Ginou project.
4. In Xcode, select the **App** project → **Signing & Capabilities**:
   - Target **App**: Team = your Apple ID (Personal Team for now).
   - Target **RestWidget**: the same Team.
   - If Xcode says the bundle ID is taken, change `com.ygorfagundes.ginou` to something unique in both targets (keep `.RestWidget` at the end of the widget's).
5. Plug in your iPhone, pick it at the top of Xcode, press **Run** (▶).
6. On the iPhone: Settings → General → VPN & Device Management → trust your developer certificate. On iOS 16+ also turn on Settings → Privacy & Security → **Developer Mode**.
7. Make sure Settings → Ginou → **Live Activities** is on.
8. Apple Health: the project already has the **HealthKit** capability. If Xcode reports a signing error about it, open Signing & Capabilities on the App target and let Xcode repair the profile.

With a free Apple ID the app works for 7 days, then press Run again. With the Apple Developer Program ($99/year) it lasts a year and can go to TestFlight / the App Store.

To get the newest version later: `git pull`, then `npm run ios`, then Run.

## Phone test checklist

Mark each one on both phones. The Lock Screen feature is only finished when all of these pass on real devices.

**Start and show**
- [ ] Finish a set → a Live Activity (iPhone) / notification (Android) appears with the exercise, "Set X of Y done" and the next set.
- [ ] Lock the phone → the countdown is on the Lock Screen and keeps counting.
- [ ] iPhone 14 Pro or newer: countdown in the Dynamic Island; long-press it for the expanded view with buttons.
- [ ] Samsung S26+: countdown chip in the status bar / Now Bar (after allowing live notifications).

**Controls without opening the app**
- [ ] −15 and +15 on the Lock Screen change the countdown.
- [ ] iPhone: pause and resume on the Lock Screen.
- [ ] Skip on the Lock Screen removes it.
- [ ] Open Ginou after each of these → the workout shows the same time / state.

**Rest ends**
- [ ] With the phone locked, rest ends → alert with sound (and vibration on Android).
- [ ] With Ginou open, rest ends → the card shows "Ready for your next set" and chimes once (no duplicate banner).
- [ ] Focus / Do Not Disturb on → the alert respects it.
- [ ] Sound off in Ginou's settings → the alert is silent.

**Accuracy and edge cases**
- [ ] Switch to another app for a while, come back → the time is right.
- [ ] Force-close Ginou during rest → the Lock Screen countdown and the end alert still work.
- [ ] Tap +15 five times quickly → +75 s, nothing doubled.
- [ ] Finish or discard the workout during rest → the Lock Screen timer disappears.
- [ ] Notifications denied → Ginou's settings explain it and open the right settings page.
- [ ] Low Power Mode / battery saver on → countdown still correct.

**Health sync**
- [ ] Profile → Apple Health / Health Connect → turn on Sync workouts → the phone asks for permission.
- [ ] Finish a workout → it shows in Apple Health / Health Connect with the right type, time and calories, once.
- [ ] Change its time or name in Ginou → the same entry changes, no duplicate.
- [ ] Delete it in Ginou → it is gone from the health app.
- [ ] Turn sync off → new workouts are not sent; old ones stay.
