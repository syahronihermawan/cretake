# Cretake

**Cre**atine In**take** — an offline-first React Native app for tracking daily creatine intake, built with Expo Router,
NativeWind, and Zustand. Get a daily reminder, tap to log that you took your dose, and watch your
streak grow.

## Features

- **Daily reminder** – local notification at a time you choose, automatically skipped on days
  you've already logged. Scheduled as a rolling 14-day window so it survives the app being killed.
- **Streak tracking** – counts consecutive days logged, resets on a missed day (like most habit
  trackers).
- **Multi-dose logging** – log more than once a day (useful during a creatine loading phase), with
  a running total and an undo for the last dose.
- **Backfill** – forgot to log yesterday or the day before? Tap that day in the week strip to add
  a dose retroactively (limited to a 2-day window to keep streaks honest).
- **Edit & delete entries** – tap a history row to correct its dose, long-press to delete it.
- **History** – grouped by month with a per-month day/gram summary.
- **Statistics** – longest streak, total days/grams, a monthly calendar heatmap, and a weekly
  consistency chart. Home also shows a compact summary (this week's consistency, longest streak,
  and a mini weekly trend) that links to the full Statistics tab.
- **Export / Import** – back up all data to a JSON file (shared via the system share sheet) and
  restore it later (with a confirmation before overwriting existing data).
- **Offline-first** – all data persisted locally (AsyncStorage) via Zustand; no account, no
  backend required.
- **Light / dark theme** – follows the system or can be set manually, applied consistently across
  app content and native navigation chrome (header/tab bar).
- **Multi-language** – Indonesian and English, following the system locale or set manually.
- **Configurable week start** – pick any day of the week as the first day shown in the week strip,
  calendar, and weekly stats.
- **Onboarding** – first-run flow to set reminder time, dose, and notification permission.

## Tech stack

- [Expo](https://expo.dev) + [Expo Router](https://docs.expo.dev/router/introduction/) (file-based
  routing, SDK 58)
- [NativeWind](https://www.nativewind.dev) (Tailwind CSS for React Native)
- [Zustand](https://zustand.docs.pmnd.rs) with the `persist` middleware for offline-first state
- [expo-notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) for local reminders
- [expo-localization](https://docs.expo.dev/versions/latest/sdk/localization/) for system-locale
  detection, backing a small hand-rolled translation dictionary (no i18n library — just 2
  languages)
- [expo-file-system](https://docs.expo.dev/versions/latest/sdk/filesystem/) +
  [expo-sharing](https://docs.expo.dev/versions/latest/sdk/sharing/) +
  [expo-document-picker](https://docs.expo.dev/versions/latest/sdk/document-picker/) for
  file-based export/import
- [@react-native-community/datetimepicker](https://github.com/react-native-datetimepicker/datetimepicker)
  for native time selection (falls back to a plain text input on web, which the library doesn't
  support)
- TypeScript, ESLint, Jest

## Getting started

```bash
pnpm install
pnpm start
```

Then press `a` (Android emulator), `i` (iOS simulator), or `w` (web) in the terminal, or scan the
QR code with Expo Go on a physical device.

## Building an APK

Local builds only (no EAS). Requires JDK 17 — the Android Gradle plugin used by SDK 58 doesn't
run on newer JDKs.

```bash
# Regenerate android/ from app.json (use --clean after changing icons, splash, or plugins)
npx expo prebuild --platform android --clean

cd android
JAVA_HOME=/path/to/jdk17 ./gradlew assembleRelease

# Output
ls -lh app/build/outputs/apk/release/app-release.apk
adb install -r app/build/outputs/apk/release/app-release.apk   # or copy the APK to the phone
```

The release build is signed with Expo's template debug keystore — fine for personal installs
(updates install over the previous build and keep its data), not for Play Store distribution.
`app.json` limits native libraries to `arm64-v8a` and enables R8 minification + resource shrinking
via `expo-build-properties`, which keeps the APK around 34 MB instead of ~90 MB for a universal
build.

If an install fails with a signature mismatch, the old app has to be uninstalled first, which
deletes its data — export a backup from Settings before doing that.

## Project structure

```
src/
  app/              Expo Router routes (file-based)
    (tabs)/         Home, History, Statistics, Settings — bottom tab group
    onboarding.tsx  First-run setup screen
    _layout.tsx     Root layout: theme sync, notification setup, hydration gate
  components/       Shared UI (Select, and the native/web TimePicker split)
  hooks/            use-translation (resolves language + exposes t())
  stores/           Zustand stores (intake data, settings), persisted via AsyncStorage
  lib/              Pure logic: streak/stats calculation, date/time formatting, notifications,
                    import/export parsing, i18n dictionary, navigation theme
```

## Testing

```bash
pnpm test
```

Covers streak/stats calculation, date/time formatting, i18n, import parsing, and the
intake/settings stores (80 tests across 8 suites).

## Development notes

See [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md) for conventions used while building
this project (Expo-specific rules, architecture notes, workflow preferences), and
[`PRD.md`](./PRD.md) for the product scope and decisions behind the MVP.

## App icon & splash screen

Branding is a neon-lime (`#CCF91C`) powder scoop on black. Every icon asset is derived from the
master artwork `assets/images/NeonLimePowderScoopIcon.png` (1254×1254): the scoop is cut out of
its background, recolored to a flat lime/white, and re-centered at the size each slot needs.

| Asset | File | Size | Notes |
|---|---|---|---|
| App icon (also iOS) | `assets/images/icon.png` | 1024×1024 | Lime scoop on solid black, no transparency |
| Android adaptive icon — foreground | `assets/images/android-icon-foreground.png` | 1024×1024 | Transparent; scoop kept inside the center safe circle so launcher masks don't clip the handle. Background is the solid `android.adaptiveIcon.backgroundColor` (`#000000`), no image |
| Android monochrome icon | `assets/images/android-icon-monochrome.png` | 432×432 | White silhouette on transparency, for Android 13+ themed icons |
| Notification icon | `assets/images/notification-icon.png` | 96×96 | All-white silhouette on transparency (Android requirement), tinted `#CCF91C` via the `expo-notifications` plugin's `color` |
| Splash logomark | `assets/images/splash-icon.png` | 1024×1024 | Transparent; shown at `imageWidth: 200` on a `#000000` background |
| Web favicon | `assets/images/favicon.png` | 48×48 | Lime scoop on black |

`ios.icon` points at the plain `icon.png` (no layered Icon Composer `.icon` bundle).

All of these are build-time settings: after changing any of them, rebuild the native app
(`npx expo prebuild --clean && npx expo run:android`). Expo Go always shows its own icon, and some
Android launchers cache the old icon until the app is uninstalled.

## Roadmap

Deliberately out of scope for the current version, kept here as a note for what's next:

- Cloud sync / backup across devices

## License

[MIT](./LICENSE) — made by [syahronihermawan](https://github.com/syahronihermawan).
