# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md
@docs/WeatherApp_Proyecto.md

## Commands

```bash
npm install --legacy-peer-deps   # plain `npm install` fails: the tree has orphaned peer conflicts
npx expo start                   # dev server (press i/a/w, or scan QR with Expo Go)
npm run android / ios / web      # expo start --android / --ios / --web
npx tsc --noEmit                 # typecheck (no linter is configured)
npm test                         # jest (jest-expo); unit tests live in __tests__/
```

**Development runs on Expo Go for SDK 54, not a development build.** The Play Store Expo Go
auto-updates to the latest SDK and stops opening this project: install the SDK 54 Expo Go APK
from https://expo.dev/go (pick SDK 54, Android), then `npx expo start` and scan the QR. Don't
install `expo-dev-client`: on Android, autolinking links `expo-dev-launcher`/`expo-dev-menu` into
**release** too (`debugOnly` is iOS-only), so the production AAB would carry ML Kit, Compose,
Apollo and OkHttp 3.14.9 (clashing with the 4.12.1 pinned by `plugins/withOkHttpVersion.js`), plus
an ML Kit `meta-data` and an `exp+weather-alert-app` scheme in the manifest. What Expo Go can't run
(background task, RevenueCat purchases) is tested on a `preview` EAS build (release, installable
APK) with adb — steps in `docs/WeatherApp_Proyecto.md` ("Cómo probar el refresco en segundo plano").

There is no lint script — `tsc --noEmit` and `npm test` are the only automated verification
available. `.github/workflows/ci.yml` runs both on every pull request. When adding Expo-specific packages, use
`npx expo install <pkg>` (not plain npm) so the version matches the installed SDK.

After any `npx expo install` or other dependency change, run `rm -rf .expo` before the next
`npx expo start` — otherwise Metro can throw a false `Asset not found: assets/images/icon.png`
error from a stale `.expo` cache.

EAS build (Android, production) runs via `.github/workflows/eas-build.yml` **only** when a `v*`
tag is pushed (e.g. `git tag v1.4.1 && git push origin v1.4.1`) or when triggered by hand
(`workflow_dispatch`) — **not** on every push to `master`. With a tag, the workflow fails unless
it matches `app.json`'s `version`. It uses `npm install --legacy-peer-deps` and
`eas build --platform android --profile production`; EAS sets `versionCode` (`autoIncrement`).

**Release rule**: every build that goes to Internal testing or production carries a **new
`version` in `app.json`** — patch (1.4.0 → 1.4.1) for fixes, minor (1.4 → 1.5.0) for features —
and its own entry in `docs/WeatherApp_Proyecto.md`. Never rebuild an already-shipped version
number.

## Architecture

**Avisa** is an Expo Router weather app (SDK 54). Routing is file-based under `app/`:
`app/_layout.tsx` is the root layout (gates rendering on i18n init, see below), and
`app/(tabs)/` holds the four tab screens (`index` = home, `forecast`, `alerts`, `settings`) plus
`(tabs)/_layout.tsx` which defines the tab bar.

**`index.ts` at the repo root is the REAL entry point (`package.json` `"main"`) — never delete it.**
It imports `services/backgroundRefresh.ts` (which calls `TaskManager.defineTask` at module scope)
and then `expo-router/entry`. The task must be defined globally as soon as the bundle loads,
because when Android runs it with the app closed no component is mounted, so defining it in
`app/_layout.tsx` would not work. (An older `index.ts` was the unused Expo template and was deleted
in July 2026; this one is different — don't repeat that.)

**Data flow**: `hooks/useWeather.ts` is the single orchestration point for weather data. It decides
between GPS (`expo-location`) and a manually-searched city, applies a 30-minute cache
(`lastUpdated` in the store), calls `services/weatherApi.ts` to fetch from the Visual Crossing
Timeline API (key in `EXPO_PUBLIC_WEATHER_API_KEY`, `.env`) and reverse-geocodes via Nominatim,
then calls `replanAlerts()` (`services/alertScheduler.ts`).

**Background refresh** (`services/backgroundRefresh.ts`, `expo-background-task` +
`expo-task-manager`): every `BACKGROUND_REFRESH_INTERVAL_MINUTES` (240) it refetches with the
**last saved GPS coordinates** (from the GPS snapshot; it never asks for a new location — no
`ACCESS_BACKGROUND_LOCATION`), saves the snapshot and calls `replanAlerts({ gpsData })`, skipping
Nominatim by reusing the saved city name. Outside the mounted app it must call `initI18n()` and
`ensureUnitsHydrated()` itself. It always emits `background_refresh { ok, reason, had_coords,
scheduled_count, ms }` and flushes PostHog. Registered only while at least one alert is active
(`syncBackgroundRefreshRegistration()`, called at startup and when alerts change); there is
deliberately no unregister-on-inactivity. The registered interval is stored; if it differs from the
constant, the task is unregistered and re-registered, so changing it in a new version reaches
existing installs. Pure helpers live in `utils/backgroundRefresh.ts`.
Doesn't run in Expo Go, nor while the app is in the foreground.

**Alerts**: `services/alertEngine.ts` is pure (`planAlerts`, unit-tested): for each active alert it
finds the first hour in the next 24 h of forecast that crosses the threshold and plans a notice
`LEAD_MINUTES` (60) before it. `alertScheduler.ts` holds the side effects: cancel our scheduled
notifications → plan → dedupe per episode (`alertEpisodes` in AsyncStorage) → reschedule with stable
ids (`avisa-alert-*`) via `services/notifications.ts`, plus history and `alert_scheduled` analytics.
Alerts are tied to GPS: the scheduler only uses GPS data (this session's last GPS fetch, else the
persisted snapshot), never a searched/saved city. Thresholds are always stored in metric; all unit
conversion lives in `utils/alertUnits.ts`. Unit labels (°C/°F, km/h/mph, mm/in) come only from
`utils/units.ts` (`useUnitLabels()` in components) — never hardcode them. Hour instants come from `datetimeEpoch` (`hour.epoch`);
data without it (old snapshots) is not plannable.

**State**: `store/weatherStore.ts` is a plain Zustand store with no persistence middleware.
`services/weatherPersistence.ts` selectively persists two things via `AsyncStorage`: the `units`
preference and a snapshot of the last **GPS** weather (never a manually searched city).
`app/_layout.tsx` awaits `hydrateWeatherStore()` alongside `initI18n()` before first render, so Home
paints the snapshot instantly; `isFromPersistedCache` then forces `useWeather` to refetch on launch
regardless of the 30-min cache (the user may have moved). A fresh launch still always starts from
GPS. Alert configuration (`services/alertsStorage.ts`), saved locations, alert history and the
language preference (`i18n/index.ts`) are persisted separately via direct `AsyncStorage` calls.

**Official warnings**: `fetchWeather` requests `include=...,alerts` (verified: no extra
`queryCost`). `parseWarnings()` in `services/weatherApi.ts` drops expired ones and infers a
yellow/orange/red level from keywords in the source-language text (Visual Crossing has no
normalized severity field). Shown free for everyone via `components/weather/OfficialWarningsCard.tsx`.

**Android build tweaks**: `plugins/withOkHttpVersion.js` (local config plugin) forces OkHttp
4.12.1 for the eMudhra CA revocation — without it Gradle resolves 4.12.0.
`plugins/withOptionalHardwareFeatures.js` declares `android.hardware.screen.portrait`,
`android.hardware.location` and `android.hardware.location.gps` as `required="false"`: Play blocked
1.4.1 because `"orientation": "portrait"` and the location permissions make those features
implicitly *required*, restricting device availability. Keep `"orientation": "portrait"` (the app
must not rotate); `android.hardware.touchscreen` is deliberately not declared. There is no `android/`
folder (CNG), so native Gradle/manifest changes must go through config plugins, not hand edits.

**Before publishing, any change to orientation or permissions** (in `app.json` or from a new
native library) can add implicit required `uses-feature` entries that restrict which devices can
install the app. Review the manifest first: run `npx expo prebuild --platform android --no-install`
in a temporary copy of the repo (symlink `node_modules`, never in the repo itself) and check
`<uses-feature>`, permissions and `screenOrientation` in `android/app/src/main/AndroidManifest.xml`;
then confirm the supported devices in Play Console for the uploaded AAB.

**Theming**: `constants/theme.ts` exports `LightTheme`/`DarkTheme` objects plus `Typography`,
`Spacing`, `Radius` scales; `hooks/useTheme.ts` picks light/dark from the Settings preference
(`services/appearance.ts`: auto/light/dark, persisted, hydrated before first render) and, in "auto", from
`useColorScheme()` (`userInterfaceStyle: "automatic"` + `expo-system-ui`, required on Android). Always take colors
from `theme` — the static `Colors` export is light-only and must not be used in UI (the tab bar
did, and stayed white in dark mode). Every
screen follows the same pattern: a `makeStyles(theme: Theme)` function returning
`StyleSheet.create(...)`, called at the top of the component body. `nativewind`/`tailwindcss` are
listed in `package.json` but are **not actually wired up** (no babel plugin, no config, no
`className` usage anywhere) — don't reach for Tailwind classes, use the `makeStyles` pattern.

**i18n**: `i18n/index.ts` initializes i18next (`react-i18next`, resources for `es`/`es-419`/`en`
loaded eagerly from `i18n/locales/*.json`). `resolveDeviceLanguage()` maps `expo-localization`'s
device locale to one of the three supported languages (LATAM region codes → `es-419`, else `es`
for Spanish, `en` for English, `es` as ultimate fallback). `app/_layout.tsx` calls `initI18n()` and
renders nothing until it resolves, so the correct language (persisted choice, else device
detection) is known before first paint. Changing language via Settings
(`setAppLanguage` in `i18n/index.ts`; `setAutomaticLanguage` clears the saved choice) persists to `AsyncStorage` and triggers a weather refetch,
because `services/weatherApi.ts` also passes the current language to the Visual Crossing (`lang=`)
and Nominatim (`accept-language=`) requests — those two only distinguish `es`/`en`
(`toApiLanguage()`), while the app's own UI strings/condition text distinguish all three locales.
When adding user-facing text, add a key to all three files in `i18n/locales/`, not just one.

## Notes

- The free tier only allows one active weather alert at a time (`app/(tabs)/alerts.tsx`,
  `isFreeTierFull`) — the rest of the UI (pricing banner, lock icons) assumes this constraint.
- Icon/store-asset generation (`generate_icons.py`, `generate_store_assets.py`,
  `generate_store_screenshots.py`) are local scripts (Pillow), not part of the app build. Store
  headlines live in `store_captions.json`, the font in `assets/fonts/` (Inter Bold, OFL); output goes
  to `dist-store-assets/` (gitignored). Workflow documented in `docs/WeatherApp_Proyecto.md`.
- `react-native-purchases` (RevenueCat) is a real native module and does not initialize in Expo
  Go, so premium features can't be tested there through a real purchase. `hooks/useIsPremium.ts`
  has a dev-only bypass: set `EXPO_PUBLIC_DEBUG_FORCE_PREMIUM=true` in your local `.env` (gitignored)
  to force `isPremium` to `true` without touching RevenueCat. It only takes effect when `__DEV__` is
  also true, so it's inert in any production/preview build regardless of this var, and it logs a
  `console.warn` every time it's active so it can't go unnoticed. **Never add
  `EXPO_PUBLIC_DEBUG_FORCE_PREMIUM` to EAS Environment Variables or reference it in any build
  profile** — it exists only as a local `.env` value for testing in Expo Go.
