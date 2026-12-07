# Changelog

## 1.2.1 — 2026-11-03 (pre-release update)
- Contact e-mail everywhere is now kitobkada@kitobkada.com; copyright notice rewritten (© КИТОБКАДА, 6 languages) in Profile, book page, site, LICENSE and terms
- Content protection: screenshots / screen recording are blocked on the reader and the book page for every book (free ones too); book texts are never selectable (no copy); iOS shows a copyright notice when a screenshot slips through
- Official Kitobkada permission: Profile → "Official Kitobkada permission" takes a permission code that lifts those limits on one device (codes stored as hashes in src/lib/license.ts; issue/revoke with tools/license_code.py)

## 1.2.0 — 2026-10-29
### Features (gap-fill vs KitUP / Wajeez)
- Free book of the day (deterministic, no server) — home card, badges, full access for 24 h
- Reader: table of contents, mini player + read-along (follows the playing chapter), copyright footer
- Player: driving mode (huge high-contrast controls)
- Personal reading lists (Library → Lists; "Add to list" on the book page; list screen with remove)
- Share a quote as a branded image card (react-native-view-shot + expo-sharing), text fallback
- Achievements (11 local badges with progress) and yearly books goal in Profile
- Daily reminder (local notification, hour picker, permission handling, localized text)
- Store review prompt after finishing a book (expo-store-review, max once / 60 days)
### Billing / App Store
- RevenueCat wired end-to-end (configure, live prices, purchase, restore, silent refresh, manage URL); keys in app.json → extra.revenueCat
- Paywall: EULA + privacy links (Apple requirement), real prices, cancel handling
- app.json: buildNumber/versionCode, associated domains + Android app links, localized app names (locales/), CFBundleLocalizations, privacy manifest, usesNonExemptEncryption=false, POST_NOTIFICATIONS + BILLING permissions
- eas.json: development/preview/production profiles, submit placeholders; docs/APPSTORE.md step-by-step guide; docs/terms.md (EULA)
### Content protection
- Book texts scrambled ("kx1") in the bundle and on the server (tools/protect.py ↔ src/lib/protect.ts, cross-checked by a test)
- Text selection/copy removed from the reader and highlights; shared quotes clamped to ~320 chars with attribution
- Screenshots/screen recording blocked in the reader (expo-screen-capture; Android fully, iOS best effort)
- Android: allowBackup=false, R8 minify + resource shrinking; proprietary LICENSE + THIRD_PARTY_NOTICES; © notice in app
### Removed
- expo-clipboard (no more raw copying of book text)
