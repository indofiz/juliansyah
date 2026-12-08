# Plan: the J logo in the header

Status: **built** (2026-12-08, `feat/portfolio-home`, not committed).
Decisions: 1 = A, but only the bar follows the palette (the disc stays the
favicon's black, with a faint white hairline, the J stays white); 2 = as
suggested; 3 = as suggested. Added: a new **Orange** palette (accent
#fa7300), first in the list, so it's the default. The favicon and app icons
(`npm run icons`, now also writing favicon.ico) use the same #fa7300 bar. Visitors
who saved another palette keep it. Checked at 390, 640, 641, 768 and 1440,
in orange and azure, footer on phone.

## In one paragraph

The round "orb" mark next to JULIANSYAH is replaced by the J from the v1
site (the one already used for the favicon and app icons). On phones
(640px and narrower) the header shows only the J; on tablets and desktops it
shows the J and JULIANSYAH, as now. The J is drawn as an inline SVG coloured
with the accent palette's CSS variables, so it changes colour the moment a
visitor picks another theme. It needs no JavaScript, and it already has the
right colour before the first paint, because the inline script in the layout
sets `data-accent` before the page shows.

## What's there now

- `Logo` in `src/components/ui/primitives.tsx:120`: an SVG orb (a radial
  gradient disc with a ring and a dot, in `--logo-light`, `--accent`,
  `--accent-800`) plus the `site.wordmark` text, with SYAH in the accent colour.
  It already follows the theme.
- Used in three places: the header (`SiteHeader.tsx:21`), the footer brand
  (`Footer.tsx:22`) and the hero dashboard mock (`DashboardMock.tsx:62`,
  `decorative`, its own `gradientId`).
- The v1 site (branch `legacy/v1`) had `public/LOGO.png` (a white J with a
  red-orange bar, no background) and `public/FAVICON.png` (the same J on a
  black disc). v1 showed the J on desktop and the word "Juliansyah" in script
  on phones. This plan turns that around, as you asked.
- The J's shape already exists as vectors: `src/app/icon.svg` and
  `scripts/make-icons.mjs` (the 412×412 space of FAVICON.png). The new mark
  reuses that exact path, so the header and the browser tab show the same J.
- Breakpoints (`src/styles/mobile.css`): `max-width: 900px` (the header
  becomes fixed, with the hamburger) and `max-width: 640px` (phones).
  Tablets (641–900px) keep the wordmark.

## Decisions for you

1. **Colour style.** Mock with all seven palettes:
   `/private/tmp/claude-501/s/787388981579/scratchpad/logo-mock/mock.png`
   - **A · dark disc, accent bar** *(recommended)*: closest to the favicon (a dark
     disc, white J, coloured bar). The disc is the palette's darkest shade
     (`--accent-900`) with a faint accent ring, and only the bar changes
     colour. It's calm and matches the browser tab.
   - **B · accent disc, dark J**: the whole disc is the accent colour (a
     soft gradient like today's orb) and the J is dark. Very visible, and
     it changes colour the most, but it's loud next to the "Hire me" button.
   - **C · no disc**: v1's LOGO.png, a white J with an accent bar. It's the
     lightest; at 26px on phones the J alone may look thin.
2. **Footer and dashboard mock.** I suggest they get the new J too and
   keep the JULIANSYAH text on every screen size, because the footer has room.
   Only the header drops the text on phones.
3. **Favicon and app icons keep their fixed colours** (black disc, orange bar:
   #fa7300 after the follow-up, was #ff5029).
   A browser tab icon can't follow a choice made on the page, and the home
   screen icons are fixed images.

## Steps (after decision 1)

1. `Logo` (`primitives.tsx`): swap the orb SVG for the J (viewBox
   `0 0 412 412`, the path from `icon.svg`), coloured with `fill`/`stroke`
   in CSS variables. No gradient for A or C, so the `gradientId` prop
   goes away (B keeps it). Wrap the text in `<span className="logo-word">`.
2. CSS (`components.css`): `.logo-mark` keeps its size; for A, the colours
   come from `--accent-900`, `--accent` and white. `mobile.css`, `max-width: 640px`:
   `.site-header .logo-word { display: none }` and the mark a little bigger
   (about 2rem) so it can stand alone. The link keeps `aria-label` "Home",
   so screen readers lose nothing when the text is hidden.
3. The palette cross-fade (`setAccent` uses a view transition) covers the
   logo automatically.
4. `scripts/make-icons.mjs`: update the header comment ("the header logo
   follows the palette; these icons keep the original colours").

## Checks

- 390, 640, 641, 768, 1024, 1440 wide: J only up to 640, J + text above;
  the header doesn't shift between the two.
- Switch all seven palettes: the bar (or disc) follows each one, with no flash
  on reload with a saved palette.
- Footer and dashboard mock look right; the Indonesian page too.
- `npx tsc --noEmit`, `npm run lint`.
