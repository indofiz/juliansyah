# PKP Smart: card and case study (plan)

Status (2026-12-08): BUILT, not committed yet (waiting for the owner to see the grid).
Answers: role full stack in a team of four (PM, two backend, the owner on Flutter, UI/UX and part
of the auth backend; the SSO gets its own entry), year 2026, live on both stores, 7,000+
registered citizens. The App Store page (checked 2026-12-08) shows no rating yet.
Changes while building: the card slideshow uses News instead of Activity (the activity feed is
all parking and tax items, i.e. features); the "before" line came from the owner (2026-12-08), so no TODO is left. Gallery as in §3.

Goal: add **PKP Smart**, the Pangkalpinang city super app, to Selected work as
a big card the same size as Presensi's, placed **above** Presensi. Show only the
**super app shell** (home, services, news, activity, notifications, profile,
sign-in, account verification). E-Parking, Smart Sampah and Pajak Online are
left out: they get their own portfolio entries later.

## 1. The new Selected work order

```
┌──────────────────────────────────────────────┐
│  PKP Smart          (big card, full width)   │  new
├──────────────────────────────────────────────┤
│  Presensi PKP       (big card, full width)   │  same as today
├──────────────────────┬───────────────────────┤
│  Malinau portal      │  Alindo website       │  2 columns (today: 3)
└──────────────────────┴───────────────────────┘
```

Phones and tablets keep today's stacking: the big cards stack phone-above-text,
and the small cards go 1 column (phone) / 2 columns (tablet).

## 2. Code changes

| File | Change |
|---|---|
| `src/components/sections/Work.tsx` | Render **every** `flagship: true` project as a `FlagshipCard`, in array order, then the rest in `.work-list`. Today it renders only the first flagship. |
| `src/lib/projects.ts` | `flagshipProject` → `flagshipProjects` (filter, not find); keep the "first project" fallback when none is marked. |
| `src/content/site.ts` | New `pkp-smart` entry **first**, `flagship: true`. Order becomes pkp-smart → presensi-pkp → malinau-portal → alindo-company-website (so "Next project" on each case study follows the homepage). Remove `dummyProject("dummy-flutter-app", …)`: the list you gave has no empty slot. |
| `src/content/mockups.ts` | Reuse the studio phone still for PKP Smart. `phone-front.png` + its mask are a frame with a see-through screen, so they work for any 430×932 screen; rename `presensiStills` → `phoneStills` (or alias it) so it doesn't read as Presensi-only. |
| `src/styles/sections.css` | `.work-list`: 3 → **2** columns on desktop. Malinau and Alindo cards get about 1.5× wider. |
| `src/components/work/ProjectCard.tsx` | `BrowserMedia sizes` from `370px` to roughly `560px` so the right still size is picked. The card videos are 960×600, enough for that width. |
| `src/content/site.id.ts` | Indonesian lines for the new copy; `npm run i18n:check` clean. |
| `public/projects/pkp-smart/screens/*.webp` | Screens from the app (§3), converted PNG → WebP at 1290×2796 like Presensi's. |

Nothing else needs changing by hand: the case study page `/work/pkp-smart`,
the OG image, the sitemap and the JSON-LD are all built from the project entry.

## 3. Screens (app shell only)

Source: `super-apps-mobile/tool/screenshots/output/`, rendered from the real
widgets with an invented citizen (Andi Pratama) and the **real public CMS feed**
(banners, service list, news). English, light theme, 1290×2796.

**Card + case study hero (phone slideshow, 4 like Presensi):**
`08_home`, `16_services`, `22_activity`, `27_profile`

**Case study gallery (6, each with a short caption):** tells the
"one account for every citizen" story without opening a feature:
`03_onboarding_1` → `06_login` → `13_home_guest` → `14_locked_service_sheet`
→ `38_verify_phone_otp` → `40_verify_identity_success`
(alternatives: `20_news`, `25_notifications`, `39_verify_identity`)

The home and services screens show the Parkir / Pajak Online / PDAM tiles.
That's the super app's real home, so the tiles stay, but no screen goes
**into** a feature.

**Tablet (optional):** there are no tablet shots yet. The harness can make them
(`--dart-define=SHOT_DEVICE=tablet`, iPad Pro 11"), which would add a
"phone + tablet" picture like Presensi's. Skipped unless you want it.

## 4. Copy (facts first; anything not confirmed stays a visible `TODO:`)

What the repo supports (`super-apps-mobile`, CLAUDE.md, pubspec, tests):

- Flutter, **Clean Architecture** with **BLoC / Cubit**, GetIt + injectable, GoRouter, Dio
- **Single sign-on**: PKCE through the city's Keycloak via a BFF, silent token refresh
- **Guest mode**: browse home, news and services before signing in
- **Account verification as a soft gate**: e-mail and WhatsApp OTP, then the
  **Dukcapil** identity (NIK) check; a service is locked until the citizen is verified
- **Remote config**: force/optional update and maintenance gate from the CMS
- CMS-driven home: banners, service grid and categories, news
- Activity feed, notification inbox with category filters and push (FCM)
- Light and dark theme, Indonesian and English
- Firebase **Crashlytics** and **Analytics**
- **251 test files**; GitLab CI (analyze + test on every MR), **Codemagic** for store builds
- Version 1.3.0; repo started 2025-12-30

Draft card (wording to edit; numbers wait for you):

- **Name:** PKP Smart
- **Title:** "One app and one account for Pangkalpinang's city services." (draft)
- **Summary:** "The official super app of the Pangkalpinang city government. Citizens sign in once, verify who they are, and reach the city's services, news and updates from one home screen." (draft)
- **Client:** Pemerintah Kota Pangkalpinang · Diskominfo
- **Role / year / status / metric / store links / rating:** `TODO:` until §6 is answered
- **Key tech:** Clean Architecture · BLoC · Keycloak SSO (draft)

Case study sections, same shape as Presensi: problem, role and what I did,
process, built with, key decisions (SSO via BFF, soft verification gate,
CMS-driven home, remote update/maintenance gate), gallery, result.

## 5. Steps and checks

1. Screens: pick, convert to WebP, add with alt text.
2. Data: project entry, order, remove the dummy, stills rename.
3. Grid: multiple flagships + 2-column list. **Screenshot of the new
   homepage grid (desktop and phone) to you before commit**, since it changes
   a section's layout.
4. Copy + Indonesian; `npm run i18n:check`.
5. Checks: `npm run lint`, `npm run build`; `/work/pkp-smart` renders in both
   languages; "Next project" chain is right; Malinau/Alindo hover videos still
   play and the score rings fit the wider card; no layout jump on phone widths.
6. Commit on `feat/portfolio-home`; list every `TODO:` left (file + line).

## 6. Questions for the owner

1. **Role:** were you the UI/UX designer and the Flutter developer here too? Team size and roles?
2. **Year:** 2026 (repo starts 30 Dec 2025)?
3. **Live?** Is it in the stores? If so, the App Store and Google Play links (the Android id in the repo is `id.go.pangkalpinangkota.superapp`).
4. **Card number:** a real metric for the card (users, downloads, services in one app…), or leave `TODO:`?

Taken from your message, not asked: Malinau goes before Alindo, and the empty
"Flutter project" slot is removed (your list has no place for it).
