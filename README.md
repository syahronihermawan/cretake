<div align="center">

<img src="./assets/images/icon.png" alt="Cretake icon" width="120" height="120" />

# Cretake

**Cre**atine In**take** — read it like *kretek* 🚬, but the habit is actually good for you.

An offline-first daily creatine tracker: get a reminder, tap once to log your dose, and watch your
streak grow. No account, no backend, no internet required.

[![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)](https://docs.expo.dev/versions/v58.0.0/)
[![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![NativeWind](https://img.shields.io/badge/NativeWind-4-06B6D4?logo=tailwindcss&logoColor=white)](https://www.nativewind.dev)
[![Zustand](https://img.shields.io/badge/state-Zustand%205-443E38)](https://zustand.docs.pmnd.rs)
<br />
[![Platform: Android](https://img.shields.io/badge/platform-Android-3DDC84?logo=android&logoColor=white)](#-building-an-apk)
[![Offline-first](https://img.shields.io/badge/offline--first-✓-CCF91C?labelColor=000000)](#-features)
[![i18n: ID / EN](https://img.shields.io/badge/i18n-ID%20%2F%20EN-CCF91C?labelColor=000000)](#-features)
[![Tests: 80 passing](https://img.shields.io/badge/tests-80%20passing-brightgreen?logo=jest&logoColor=white)](#-testing)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

</div>

---

## 📸 Screenshots

<!-- Replace each placeholder with a real capture, e.g. ./docs/screenshots/home.png (portrait, ~1080×2340). -->

| Home | History | Statistics | Settings |
|:---:|:---:|:---:|:---:|
| <img src="https://placehold.co/270x585/000000/CCF91C?text=Home" alt="Home screen" width="200" /> | <img src="https://placehold.co/270x585/000000/CCF91C?text=History" alt="History screen" width="200" /> | <img src="https://placehold.co/270x585/000000/CCF91C?text=Statistics" alt="Statistics screen" width="200" /> | <img src="https://placehold.co/270x585/000000/CCF91C?text=Settings" alt="Settings screen" width="200" /> |

## ✨ Features

**Logging**

- 🔔 **Daily reminder** — a local notification at the time you choose, automatically skipped on
  days you've already logged. Scheduled as a rolling 14-day window so it survives the app being
  killed.
- 🥄 **Multi-dose logging** — log more than once a day (handy during a loading phase), with a
  running daily total and an undo for the last dose.
- ⏪ **Backfill** — forgot yesterday? Tap that day in the week strip to add a dose retroactively
  (limited to 2 days back to keep streaks honest).
- ✏️ **Edit & delete** — tap a history entry to fix its dose, long-press to delete it.

**Insights**

- 🔥 **Streaks** — consecutive days logged; a missed day resets it, like most habit trackers.
- 📊 **Statistics** — longest streak, total days and grams, a monthly calendar heatmap, and a
  weekly consistency chart. Home shows a compact summary that links straight to it.
- 🗓️ **History** — grouped by month with a per-month day/gram summary.

**Your data, your device**

- 📴 **Offline-first** — everything is persisted locally (AsyncStorage via Zustand).
- 💾 **Export / Import** — back up to a JSON file through the system share sheet and restore it
  later, with a confirmation before existing data is replaced.

**Make it yours**

- 🌗 **Light / dark theme** — follows the system or set manually, consistent across screens and
  native navigation chrome.
- 🌐 **Indonesian & English** — follows the device locale or set manually.
- 📅 **Configurable week start** — used by the week strip, calendar, and weekly stats.
- 👋 **Onboarding** — a short first-run flow for reminder time, dose, and notification permission.

## 🧰 Tech stack

| Area | Choice |
|---|---|
| Framework | [Expo](https://expo.dev) SDK 58 + [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing, typed routes) |
| Styling | [NativeWind](https://www.nativewind.dev) (Tailwind CSS for React Native) |
| State | [Zustand](https://zustand.docs.pmnd.rs) with `persist` → AsyncStorage |
| Reminders | [expo-notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) (local only) |
| i18n | [expo-localization](https://docs.expo.dev/versions/latest/sdk/localization/) + a small hand-rolled dictionary (no i18n library for two languages) |
| Backup | [expo-file-system](https://docs.expo.dev/versions/latest/sdk/filesystem/), [expo-sharing](https://docs.expo.dev/versions/latest/sdk/sharing/), [expo-document-picker](https://docs.expo.dev/versions/latest/sdk/document-picker/) |
| Time input | [@react-native-community/datetimepicker](https://github.com/react-native-datetimepicker/datetimepicker) (plain text input fallback on web) |
| Tooling | TypeScript, ESLint, Jest |

## 🚀 Getting started

```bash
pnpm install
pnpm start
```

Then press `a` (Android emulator), `i` (iOS simulator), or `w` (web), or scan the QR code with
Expo Go on a physical device.

## 📦 Building an APK

Local builds only (no EAS). Requires **JDK 17** — the Android Gradle plugin used by SDK 58 doesn't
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

> [!NOTE]
> The release build is signed with Expo's template debug keystore — fine for personal installs
> (updates install over the previous build and keep its data), not for Play Store distribution.
> `app.json` limits native libraries to `arm64-v8a` and enables R8 minification + resource
> shrinking via `expo-build-properties`, which keeps the APK around 34 MB instead of ~90 MB for a
> universal build.

> [!WARNING]
> If an install fails with a signature mismatch, the old app has to be uninstalled first, which
> deletes its data. Export a backup from Settings before doing that.

## 🗂️ Project structure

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

## 🧪 Testing

```bash
pnpm test        # Jest
pnpm lint        # ESLint
npx tsc --noEmit # typecheck
```

Covers streak/stats calculation, date/time formatting, i18n, import parsing, and the
intake/settings stores (80 tests across 8 suites).

## 🎨 App icon & splash screen

Branding is a neon-lime (`#CCF91C`) powder scoop on black. Every icon asset is derived from the
master artwork `assets/images/NeonLimePowderScoopIcon.png` (1254×1254): the scoop is cut out of
its background, recolored to a flat lime/white, and re-centered at the size each slot needs.

<details>
<summary>Asset list</summary>

| Asset | File | Size | Notes |
|---|---|---|---|
| App icon (also iOS) | `assets/images/icon.png` | 1024×1024 | Lime scoop on solid black, no transparency |
| Android adaptive icon — foreground | `assets/images/android-icon-foreground.png` | 1024×1024 | Transparent; scoop kept inside the center safe circle so launcher masks don't clip the handle. Background is the solid `android.adaptiveIcon.backgroundColor` (`#000000`), no image |
| Android monochrome icon | `assets/images/android-icon-monochrome.png` | 432×432 | White silhouette on transparency, for Android 13+ themed icons |
| Notification icon | `assets/images/notification-icon.png` | 96×96 | All-white silhouette on transparency (Android requirement), tinted `#CCF91C` via the `expo-notifications` plugin's `color` |
| Splash logomark | `assets/images/splash-icon.png` | 1024×1024 | Transparent; shown at `imageWidth: 200` on a `#000000` background |
| Web favicon | `assets/images/favicon.png` | 48×48 | Lime scoop on black |

`ios.icon` points at the plain `icon.png` (no layered Icon Composer `.icon` bundle).

</details>

All of these are build-time settings: after changing any of them, rebuild the native app
(`npx expo prebuild --clean && npx expo run:android`). Expo Go always shows its own icon, and some
Android launchers cache the old icon until the app is uninstalled.

## 🛣️ Roadmap

- [x] Daily reminder, streaks, history, settings (v0.1.0)
- [x] Multi-dose, backfill, edit/delete, statistics, export/import, i18n, week start, branding (v0.2.0)
- [ ] Cloud sync / backup across devices

## 📝 Development notes

See [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md) for the conventions used while
building this project (Expo-specific rules, architecture notes, workflow preferences), and
[`PRD.md`](./PRD.md) for the product scope and the decisions behind it.

## 📄 License

[MIT](./LICENSE) — made by [syahronihermawan](https://github.com/syahronihermawan).
