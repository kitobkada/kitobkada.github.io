# Kitobkada — Tajik library app (read + listen)

Expo / React Native (SDK 57, expo-router, TypeScript) app for Android, iOS and web. Every book has a short **summary** and the **full text**, each readable and (once audio is built) listenable.

## Stack
- Expo Router (`src/app`), React Native 0.86, TypeScript strict
- Fonts bundled: Nunito (UI) and PT Serif (reader) — both cover Tajik Cyrillic (ҳ ҷ қ ғ ӣ ӯ)
- State: React context + AsyncStorage (`src/lib/store.tsx`), key `kitobkada:state:v2` (migrates from v1 automatically)
- Audio: `expo-audio` with background playback and lock-screen controls
- Content: bundled JSON in `src/content/books` (offline) or a static server (`app.json → extra.apiBaseUrl`)
- Subscriptions: simulated in dev; wire RevenueCat per `docs/OBUNA.md` before release

## Structure
```
src/app/_layout.tsx        fonts, splash, onboarding gate (Stack.Protected), stack
src/app/onboarding.tsx     language → interests → daily goal
src/app/(tabs)/            index (home), search, library, profile
src/app/book/[id].tsx      book page, chapters, similar books, share
src/app/collection/[id]    curated list
src/app/read/[id].tsx      reader: fonts, spacing, themes, long-press → highlight/share/copy, time tracking
src/app/player.tsx         player: speed, sleep timer, chapter list
src/app/paywall.tsx        Free vs Premium table, yearly trial CTA, restore purchases
src/lib/i18n.ts            UI strings tg / ru / en / ar / fa / tr (`translate`, `useT`); ar + fa are RTL
src/lib/rtl.ts             applies layout direction (I18nManager on native — needs one restart; instant on web)
src/lib/store.tsx          persisted state: progress, saved, highlights, activity (minutes/day), streak, settings
src/lib/player.tsx         audio provider incl. sleep timer + listening-time credit
src/lib/share.ts           share texts, deep links, haptics, quote of the day
src/lib/useActivity.ts     credits reading time while the reader is open and the app is foregrounded
src/components/            Cover (typographic cover + SVG ornament), BookCard/BookRow (progress bars),
                           ProgressRing, MiniPlayer, ui (Button, Chip, Card, Sheet, Row, Empty)
tools/build_book.py        DOCX/MD → JSON (+ MMS-TTS Tajik audio); `quotes` in book.json flow to the catalog
```

## Run
```bash
npm install
npx expo start          # Expo Go / dev build
npm run typecheck && npx expo lint && npx expo-doctor
npm test                # Jest render test of all 10 screens (__tests__/screens.test.tsx)
npx expo export --platform web   # static web build in dist/
```

## Build & release
```bash
npm i -g eas-cli && eas login
eas build -p android --profile preview      # APK for testers
eas build -p android --profile production   # AAB for Google Play
eas build -p ios --profile production       # App Store
```
See `docs/RELEASE_CHECKLIST.md`, `docs/privacy.md`, `store/`.

## Notes
- `npm audit` findings are all in build tooling (metro / @expo/cli); nothing ships in the app binary.
- Background audio and lock-screen controls need a real build, not Expo Go.
- Keep ids stable: package/bundle `com.kitobkada.app`, products `kitobkada_month` / `kitobkada_year`.
