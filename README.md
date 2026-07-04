# AquaRing Tracker

AquaRing Tracker is a very simple, offline, manual water tracker for Android. The home screen is built around one large circular progress ring: open the app, see your progress, tap an amount, done.

It is built with React Native and Expo, is Android-focused, portrait-only, and works fully in airplane mode. There is no backend, no account, and no internet permission.

---

## 1. Project description

AquaRing Tracker helps you log water intake manually and see it fill a large ring. It focuses on a single, clear visual instead of a cluttered dashboard, journal, bottle shelf, or spreadsheet. All data stays on your device.

## 2. Features

- Large circular progress ring on the home screen (percentage, total, goal, remaining, and a "Goal reached" state).
- Manual logging with quick-add buttons: 150, 250, 330, and 500 ml.
- Custom amount entry with an optional label.
- Undo the last entry for the selected day.
- Editable daily water goal (default 2000 ml).
- Day history with per-day summaries.
- Day detail screen with edit/delete entries and reset day.
- Simple streak (current and best).
- Gentle in-app reminder cards.
- Light, Dark, and Aqua themes.
- Everything stored locally with AsyncStorage.

## 3. Manual tracking disclaimer

AquaRing Tracker is a manual water tracker. It does not detect drinking automatically and does not connect to Health Connect, Google Fit, sensors, or wearable devices. Every drink is entered manually by tapping a quick amount or entering a custom amount.

## 4. Offline-first explanation

The app never contacts a server. All screens work with no connection. Your entries, goal, streak, reminder preferences, and theme are read from and written to on-device storage only.

## 5. No internet / no permissions note

The app does not request any runtime permissions and does not require internet, location, camera, microphone, contacts, storage/gallery, files, notifications, calendar, alarms, activity recognition, or body sensors. The Android manifest does not include the `INTERNET` permission, and common permissions are explicitly blocked in `app.json` under `android.blockedPermissions`.

## 6. No sensors note

The app does not read any device sensors and contains no sensor libraries.

## 7. No Google Fit note

The app does not integrate with Google Fit and contains no Google Fit SDK.

## 8. No Health Connect note

The app does not integrate with Health Connect and contains no Health Connect SDK.

## 9. No wearable integration note

The app does not connect to smartwatches or any wearable device.

## 10. No automatic water detection claim

The app makes no claim of automatic detection. Water intake is entered manually.

## 11. Non-medical disclaimer

AquaRing Tracker is a simple wellness utility. It is not a medical app, does not provide medical advice, and does not diagnose dehydration or any condition.

## 12. In-app reminders explanation

Reminders are gentle text cards shown **inside the app only**, based on the current time and today's progress:

- After 11:00 with nothing logged: "No water added today. Add a drink if you had one."
- After 16:00 and below 50% of the goal: "You can still add today's drinks manually."
- After 20:00 with the goal not reached: "Add any drinks you missed today."

Reminders are checked when the home screen opens or regains focus. They never appear once the goal is reached.

## 13. No notification permission explanation

AquaRing Tracker uses in-app reminder cards only. It does not send system notifications. It does not use `expo-notifications`, background tasks, alarm managers, or calendar integration, and it never requests notification permission.

## 14. Streak explanation (no rewards / no leaderboard)

A streak counts consecutive calendar days where your total reaches your daily goal. If you miss a day or do not reach the goal, the current streak resets. If there is no entry for today yet, the streak is not incorrectly increased — today is treated as "in progress" and your run through yesterday is preserved until the day ends. The streak is informational only: there are no rewards, coins, prizes, or leaderboards.

## 15. Theme settings explanation

Choose Light, Dark, or Aqua on the Theme screen. Your choice is stored locally and persists after restart. All colors come from a central theme object with safe fallbacks, so every screen stays readable.

## 16. Undo last entry explanation

After adding water, an "Undo last" action appears on the home screen. It removes the most recent entry for the selected day and recalculates the ring. It is safe to tap when there is no entry to remove.

## 17. Reset day confirmation explanation

Resetting a day shows a confirmation dialog ("Reset this day? This will remove all water entries for the selected day."). It deletes only that day's entries and keeps your goal, reminders, theme, and other days. It is safe to run on a day that has no entries.

## 18. Airplane mode support

The app works fully in airplane mode because it never uses the network.

## 19. Local storage explanation

All data is stored under a single AsyncStorage key as JSON. On load, the data is merged with safe defaults, so empty storage, missing fields, or corrupted JSON never crash the app. Data survives app restarts.

## 20. Circular progress ring explanation

The ring is drawn with `react-native-svg` (two circles: a track and a progress arc). It shows the percentage, `total / goal ml`, and remaining amount, and turns to a "goal reached" color when complete. The visual is capped at 100% while the real total is still shown. There is no heavy chart library and no complex animation.

## 21. Quick add buttons explanation

Quick-add chips (150 / 250 / 330 / 500 ml) each create a water entry for today with a timestamp. A custom amount screen is available for other values.

## 22. Daily goal explanation

The default goal is 2000 ml. You can set any value from 1 to 10000 ml. If the goal is missing or invalid, the app falls back to 2000 ml. Progress is `dailyTotalMl / dailyGoalMl`, capped at 100% for display.

## 23. History explanation

The History screen lists days newest-first with total ml, a goal-reached indicator, entry count, and an open-day action. Everything is local.

## 24. App icon concept

A rounded-square deep-teal background with a simple circular ring and a small water drop inside it — a clean tracker look, readable at small sizes, with no medical symbols. See `assets/icon.png` and `assets/adaptive-icon.png`.

## 25. Splash screen concept

A centered ring with a small water drop and the app name "AquaRing Tracker" on a deep-teal background. Simple and focused, with no heavy image assets. See `assets/splash.png`.

## 26. Visual style concept

"AquaRing Clean Focus" — simple, clean, calm, fresh, and minimal. Soft aqua/teal accents, pale panels, thin dividers, and small decorative touches (ring, water dots, soft chips). No medical, neon, casino, mascot, or cluttered-dashboard styling.

## 27. Clean Ring Focus layout uniqueness

The home screen is intentionally different from a generic template. There is no mascot header, no large vertical stack of identical buttons, no stats-card dashboard, no bottle/drop-grid/glass-shelf/logbook UI. Instead: a compact header with a settings icon, one big centered ring, quick-add chips near the ring, a quiet streak label, a small undo action, and secondary links kept visually minimal.

## 28. How to scaffold with the Expo template

This repository already contains the full source. To recreate the scaffold from scratch:

```bash
npx create-expo-app aquaring-tracker
```

Then copy the `src/`, `assets/`, `App.js`, `index.js`, `app.json`, and `babel.config.js` from this repository over the generated files.

## 29. How to install dependencies through `npx expo install`

Install everything through Expo so versions match your SDK. Never hand-edit dependency versions.

```bash
npm install
npx expo install expo-asset expo-constants expo-font expo-modules-core expo-splash-screen expo-status-bar
npx expo install @react-native-async-storage/async-storage
npx expo install react-native-svg
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native @react-navigation/native-stack
npx expo install --fix
```

Every imported package is a direct dependency in `package.json` (no reliance on transitive dependencies). Commit a complete `package-lock.json` from a full `npm install`.

## 30. How to run locally

```bash
npm install
npx expo start
```

Press `a` to open on an Android emulator or scan the QR code with a development build. For native modules like `react-native-svg`, use a development build or a release build rather than the classic Expo Go if you hit a native-module error.

## 31. How to build Android

Generate the native project, then build with Gradle:

```bash
npx expo prebuild --platform android --no-install
python3 tools/patch_signing.py          # adds the release signing config
cd android
./gradlew assembleRelease               # signed release APK
./gradlew bundleRelease                 # signed release AAB
```

Outputs:

- APK: `android/app/build/outputs/apk/release/app-release.apk`
- AAB: `android/app/build/outputs/bundle/release/app-release.aab`

The signing config reads `AQUARING_UPLOAD_*` gradle properties (see below). If those properties are not present, the release falls back to the debug signing config so local builds still work.

## 32. How to generate a PKCS12 keystore

Use a single password for both the keystore and the key.

```bash
keytool -genkeypair -v -storetype PKCS12 \
  -keystore aquaring-tracker-release-key.p12 \
  -alias aquaring_tracker_key \
  -keyalg RSA -keysize 2048 -validity 10000
```

Never commit the keystore or its passwords to the repository (`.gitignore` already excludes `*.p12`, `*.keystore`, and `*.jks`).

To supply the keystore to a local Gradle build, add these to `android/gradle.properties` (do not commit real secrets):

```
AQUARING_UPLOAD_STORE_FILE=/absolute/path/aquaring-tracker-release-key.p12
AQUARING_UPLOAD_STORE_PASSWORD=your-password
AQUARING_UPLOAD_KEY_ALIAS=aquaring_tracker_key
AQUARING_UPLOAD_KEY_PASSWORD=your-password
```

## 33. How to add GitHub Secrets

In your GitHub repository, go to **Settings → Secrets and variables → Actions** and add:

- `ANDROID_KEYSTORE_BASE64` — the PKCS12 keystore, base64-encoded:
  ```bash
  base64 -i aquaring-tracker-release-key.p12 | tr -d '\n' > keystore.base64
  # paste the contents of keystore.base64 as the secret value
  ```
- `ANDROID_KEYSTORE_PASSWORD` — the keystore password.
- `ANDROID_KEY_ALIAS` — `aquaring_tracker_key`.
- `ANDROID_KEY_PASSWORD` — the key password (same as the keystore password).

## 34. GitHub Actions explanation

`.github/workflows/android-build.yml` runs on push to `main` (and manual dispatch). It:

1. Checks out the repo and installs Node.js 20 and JDK 17.
2. Runs `npm install`.
3. Runs `npx expo install --fix`.
4. Runs `npx expo-doctor` and `npx expo install --check`.
5. Installs Android SDK Platform 35 and Build Tools 35.0.0.
6. Decodes the keystore from `ANDROID_KEYSTORE_BASE64`.
7. Runs `expo prebuild` and patches the release signing config.
8. Builds a signed release APK (`assembleRelease`).
9. Builds a signed release AAB (`bundleRelease`).
10. Uploads the APK and AAB as workflow artifacts.

CI handles fast, stable APK/AAB building and signing only. It does not launch an emulator smoke-test on free runners.

## 35. Google Play compatibility notes

The app targets Android API 35 (not 34), avoids old native libraries, and includes no Firebase, ads, analytics, payment, Google Fit, Health Connect, sensor, wearable, notification, or background-task SDKs. This avoids the common Play rejections for targeting API 34 and for unsupported 16 KB memory page sizes.

## 36. Android API 35 notes

`app.json` sets `compileSdkVersion` and `targetSdkVersion` to 35 with `minSdkVersion` 24 (compatible with React Native 0.79). Build Tools 35.0.0 are installed in CI.

## 37. 16 KB page size compatibility note

The app uses the current Expo SDK / React Native version and its native modules, which support Android 15+ 16 KB memory page sizes. No old native libraries are added that would break 16 KB alignment, so the final AAB is compatible.

## 38. Release optimization notes

Use standard Android R8/ProGuard only (no third-party obfuscation tools). First verify a non-minified release:

```gradle
// android/app/build.gradle (release buildType)
minifyEnabled false
shrinkResources false
```

Then enable optimization and re-test the launch:

```gradle
minifyEnabled true
shrinkResources true
proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
```

Merge the rules from `proguard-rules.pro` (in the repo root) into `android/app/proguard-rules.pro` after prebuild.

## 39. Local launch verification checklist

CI success is not proof the app launches. Before release:

```bash
adb install android/app/build/outputs/apk/release/app-release.apk
adb logcat
```

Confirm there are no errors such as: "Cannot find native module", "Module has not been registered", "Invariant Violation", `theme.fonts.regular is undefined`, AsyncStorage JSON parse crash, missing route params crash, invalid date/number crash, SVG native module crash, or theme color undefined crash.

Then walk through:

- First launch with empty storage.
- Add 150, 250, 330, and 500 ml.
- Undo last entry.
- Add a custom amount.
- Reset the selected day.
- Change the daily goal.
- Check the ring updates, history, streak, and in-app reminders.
- Switch Light, Dark, and Aqua themes.
- Reset all local data, then relaunch.
- Launch in airplane mode.
- Confirm no sensor, Google Fit, Health Connect, wearable, notification, or internet permission is requested (check **App info → Permissions**).

## 40. Privacy note

AquaRing Tracker stores water entries, goals, streaks, reminders, and theme settings only on this device. No account, no ads, no analytics, no internet connection, no sensors, no Google Fit, no Health Connect, and no notification permission.

---

## Project structure

```
aquaring-tracker/
├── App.js                     # Providers + navigation stack
├── index.js                   # Entry point
├── app.json                   # Expo config (API 35, blocked permissions, icon/splash)
├── babel.config.js
├── package.json
├── proguard-rules.pro         # Standard R8/ProGuard rules
├── assets/                    # Custom icon, adaptive icon, splash, favicon
├── tools/
│   ├── make_assets.py         # Regenerates icon & splash
│   └── patch_signing.py       # Adds release signing config after prebuild
├── .github/workflows/
│   └── android-build.yml      # CI: build + sign APK & AAB
└── src/
    ├── components/            # ProgressRing, QuickAddChips, ReminderCard, ui
    ├── context/AppContext.js  # State, persistence, all actions
    ├── screens/               # 10 screens
    ├── storage/               # defaults + AsyncStorage load/save
    ├── theme/themes.js        # Light / Dark / Aqua + navigation theme
    └── utils/                 # date, water math, streak, reminders
```

## Data models

```js
WaterEntry = { id, date, time, amountMl, label, createdAt, updatedAt }
ReminderSettings = { enabled, morningEnabled, afternoonEnabled, eveningEnabled }
Settings = { onboardingCompleted, dailyGoalMl, themeMode, compactMode, reminders }
```

Dates are `YYYY-MM-DD`; times are `HH:mm`. Invalid dates, times, amounts, or goals fall back to safe defaults and show friendly messages instead of crashing.
