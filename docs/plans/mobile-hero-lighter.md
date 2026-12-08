# Plan: a lighter hero on phones

Status: **built** (2026-12-08, `feat/portfolio-home`, not committed) with A
and the shorter strip (`--peek` 4.9375rem). Checked: headline 30px at 360–640
(4 lines at 360, 3 at 390 and 430, 2 at 640), logos 36/26px, the strip's
bottom edge where it was; 641 and up unchanged. Still open: iPhone Safari.

## In one paragraph

On phones the hero feels crowded: the headline takes four lines at 36px,
and the client logos under it are as big as on desktop (48px crests). This
plan makes the headline smaller, so it fits in three lines, and makes the
logos and the space between them smaller. Only phones (640px and narrower)
change. Tablets and desktops stay as they are, and so do the words.

## What's there now

- Headline on phones: `src/styles/mobile.css:386`, `.hero-title { font-size: 2.25rem }`
  (36px), inside the `max-width: 900px` block, so tablets use it too.
  At 390px wide it's 4 lines.
- Client logos: `src/styles/mocks.css:303`, crests `3rem` (48px), wordmarks
  (`.wide`: linknet, uswah) `2.25rem` (36px), `2.5rem` apart. No phone override.
- The strip's space on the first screen: `--peek: 5.6875rem` (`mobile.css:432`),
  the bezel + the strip, sized for 48px logos.

## The mock (live page at 390px, CSS added in the browser, no files changed)

`/private/tmp/claude-501/s/787388981579/scratchpad/hero-mobile/compare.png`

| | Headline | Lines (EN / ID) | Crests / wordmarks | Gap |
|---|---|---|---|---|
| Now | 36px | 4 / 6 | 48 / 36px | 40px |
| **A** *(recommended)* | 30px | 3 / 5 | 36 / 26px | 28px |
| B | 28px | 3 / 4 | 32 / 24px | 24px |

The Indonesian headline ("Saya Merancang & Membangun Aplikasi Web dan Mobile
Cerdas yang Membesarkan Bisnis Anda.") is much longer, so it stays tall
whatever the size: 6 lines now, 5 at A, 4 at B (5 at 360px wide).

A: the headline is still clearly the biggest thing on the screen and fits in
three lines; four or five logos show at once instead of three. B is only a
little smaller than A, and at 24px some crests (Al Azhar's text ring) are too
small to read.

## Decisions for you

1. **Size:** A *(recommended)* or B.
2. **The strip's space:** with smaller logos the strip needs less room.
   I suggest making it shorter by the same amount (about 12px), so the globe
   shows a bit more under the buttons. The other choice is to keep the space
   as it is.

## Steps (after decision 1)

1. `mobile.css`, `max-width: 640px` block:
   - `.hero-title { font-size: 1.875rem }` (A) or `1.75rem` (B).
   - `.hero-frame .mock-marquee-set img { height: 2.25rem }`,
     `.wide img { height: 1.625rem }`, set `gap` and `padding-right: 1.75rem`
     (the padding must equal the gap, or the loop jumps).
   - Scoped to `.hero-frame`, so the dashboard picture on desktop is unchanged.
2. Decision 2: `--peek` for phones goes from `5.6875rem` to about
   `4.9375rem`, then I check the strip's bottom edge in Safari (the
   `--chrome-bar` part stays).

## Checks

- 360, 390, 430 and 640 wide: the headline is 3 lines with no single word on
  the last line; the logo loop doesn't jump; nothing changes at 641 and up.
- The Indonesian headline is longer: check it at 360 and 390 too.
- iPhone Safari with the bottom bar shown and hidden (memory: still an open check).
