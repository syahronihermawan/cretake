# Creatine Intake

An offline-first React Native app for tracking daily creatine intake, built with Expo Router,
NativeWind, and Zustand. Get a daily reminder, tap to log that you took your dose, and watch your
streak grow.

## Features

- **Daily reminder** – local notification at a time you choose, automatically skipped on days
  you've already logged.
- **Streak tracking** – counts consecutive days logged, resets on a missed day (like most habit
  trackers).
- **Dose logging** – each check-in records a dose (grams), with a configurable default.
- **History** – full list of past intakes; long-press to delete a mistaken entry.
- **Offline-first** – all data persisted locally (AsyncStorage) via Zustand; no account, no
  backend required.
- **Light / dark theme** – follows the system or can be set manually, applied consistently across
  app content and native navigation chrome (header/tab bar).
- **Onboarding** – first-run flow to set reminder time, dose, and notification permission.

## Tech stack

- [Expo](https://expo.dev) + [Expo Router](https://docs.expo.dev/router/introduction/) (file-based
  routing, SDK 58)
- [NativeWind](https://www.nativewind.dev) (Tailwind CSS for React Native)
- [Zustand](https://zustand.docs.pmnd.rs) with the `persist` middleware for offline-first state
- [expo-notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) for local reminders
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

## Project structure

```
src/
  app/              Expo Router routes (file-based)
    (tabs)/         Home, History, Settings — bottom tab group
    onboarding.tsx  First-run setup screen
    _layout.tsx     Root layout: theme sync, notification setup, hydration gate
  components/       Shared UI (e.g. the native/web TimePicker split)
  stores/           Zustand stores (intake data, settings), persisted via AsyncStorage
  lib/              Pure logic: streak calculation, date/time formatting, notifications
```

## Testing

```bash
pnpm test
```

Covers streak calculation, date/time formatting, and the intake/settings stores
(33 tests across 5 suites).

## Development notes

See [`AGENTS.md`](./AGENTS.md) and [`CLAUDE.md`](./CLAUDE.md) for conventions used while building
this project (Expo-specific rules, architecture notes, workflow preferences), and
[`PRD.md`](./PRD.md) for the product scope and decisions behind the MVP.

## TODO

- **Custom app icon & splash screen.** Still using the default Expo template assets — needs
  replacing to match the black/neon-lime branding. Specs for whoever produces the assets:

  | Asset | File | Size | Notes |
  |---|---|---|---|
  | App icon | `assets/images/icon.png` | 1024×1024 | PNG, no transparency, no rounded corners (OS masks it), subject centered with a safe margin from the edges |
  | Android adaptive icon — foreground | `assets/images/android-icon-foreground.png` | 1024×1024 | PNG **with** transparency; artwork only within the center ~66% (roughly a 672×672 safe zone) |
  | Android adaptive icon — background | `assets/images/android-icon-background.png` | 1024×1024 | Solid color or simple background art, no transparency |
  | Android monochrome icon | `assets/images/android-icon-monochrome.png` | 1024×1024 | PNG, single-color (white) silhouette on a transparent background — used for Android 13+ themed icons |
  | Splash logomark | `assets/images/splash-icon.png` | ~200×200 (displayed at `imageWidth: 76` per `app.json`) | PNG with transparency, simple mark only (not the full icon with background) |
  | Web favicon | `assets/images/favicon.png` | 48×48 (or 32×32) | PNG |

  Also update `app.json`'s `android.adaptiveIcon.backgroundColor` and the `expo-splash-screen`
  plugin's `backgroundColor` from the current light blue to match the app's black/lime theme.

  `app.json` currently also points `ios.icon` at `assets/expo.icon`, an Apple "Icon Composer"
  bundle (a newer layered icon format for iOS 18+). That's more involved to hand-build than a
  single PNG — consider dropping the `ios.icon` override and letting iOS fall back to the plain
  `icon` field until/unless the fancier layered format is worth the effort.

## Roadmap

Deliberately out of scope for the current version, kept here as a note for what's next:

- Cloud sync / backup across devices
- Weekly/monthly stats and a simple chart of intake history
- Editing a past entry (currently delete-only)

## License

[MIT](./LICENSE)
