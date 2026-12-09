# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

MVP is complete (v0.1.0): onboarding, reminder scheduling, dose logging, streak tracking, history, and settings (theme, reminder, dose, export/reset) are all implemented and tested. See [`PRD.md`](./PRD.md) for scope and [`README.md`](./README.md)'s Roadmap/TODO sections for what's next. Don't assume anything beyond what's in `src/` and these docs — check directly rather than relying on this description going stale.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present) — this repo uses pnpm (`pnpm-lock.yaml`, `pnpm-workspace.yaml`), so prefer `pnpm` for non-Expo-specific tasks.

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start               # start the dev server (also: pnpm start)
npx expo start --ios         # pnpm ios
npx expo start --android     # pnpm android
npx expo start --web         # pnpm web
npx expo lint                # lint (also: pnpm lint)
npx tsc --noEmit             # typecheck
npx expo-doctor              # diagnose dependency and config issues
npx expo install --fix       # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release (this project is on SDK 58). APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch `https://docs.expo.dev/llms.txt` — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Architecture

- **Routing**: Expo Router with file-based routes under `src/app/`. Every file there is a screen; `_layout.tsx` files define navigators (currently just a root `<Stack />`). `typedRoutes` is enabled in `app.json`, so route params are typed. Keep non-route code (components, hooks, constants, utils) outside `src/app/` — put it in sibling `src/` directories (`src/components/`, `src/hooks/`, `src/constants/`).
- **Path aliases**: `@/*` maps to `src/*`, and `@/assets/*` maps to `assets/*` (configured in `tsconfig.json`). Use these instead of relative imports across directories.
- **Platform-specific files**: use the `.web.tsx` suffix convention for web-only implementations alongside a default (native) implementation of the same component/hook — Metro/webpack resolve the right one per platform automatically.
- **Native config**: there are no `ios/`/`android/` directories — this project uses Continuous Native Generation. Never create or hand-edit native project files; configure native behavior through `app.json` and config plugins instead.
- **Styling**: React Native `StyleSheet.create`, not CSS-in-JS, for native code; `src/global.css` (if reintroduced) is for the web build only.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router` for navigation.

## Rules

- This project does **not** use EAS. Build and test locally only — Expo Go for pure-JS changes, `npx expo run:ios|android` for a local dev build after adding native code. Never suggest or configure `eas build`/`eas submit`/`eas update`.
- Prefer recommended Expo modules over third-party libraries, and check available skills before adding dependencies.

## How to work with me

Treat this like working with a senior engineer who wants to stay in the loop, not an autopilot:

- **Discuss before implementing.** For anything beyond a trivial one-line fix, explain your proposed approach (and relevant tradeoffs) first and wait for explicit approval before writing code. Don't jump straight to edits.
- **Never write code unprompted.** Only write/edit files after I've confirmed the approach for that specific change — approval for one change doesn't carry over to the next.
- **No overengineering.** No speculative abstractions, config flags, or "future-proofing" for requirements that don't exist yet. Smallest change that correctly solves the actual problem. If you're tempted to add a layer "just in case," flag it as a question instead of adding it.
- **Never commit.** Never run `git commit`, `git push`, or open a PR unless I explicitly ask for that exact action in that moment.
- **Flag tradeoffs and risks like a reviewer would**, especially around offline-first data integrity, sync/merge conflicts, and state management boundaries (Zustand store shape, persistence) — call these out proactively rather than silently picking one option.
- If a request is ambiguous or has multiple reasonable implementations, ask rather than guessing.
