# First load: the hero before the globe arrives

Status: BUILT 2026-11-21 (user said "go with your best approach"), stand-in
made brighter on phones at the user's request (`.globe-ghost` --ghost-* in
mobile.css), committed. Asked the same day: "on slow internet the visitor has landed but
the 3D object hasn't. Add a full-screen loader first?"

## Result (A/B, same machine, runs alternated old/new)

Phone 390×844, CPU 4× slower, cache off, median of 3. "Particles" = the first
frame that draws the particle cloud.

| Network | Headline visible | Particles, before | Particles, after |
| ------- | ---------------- | ----------------- | ---------------- |
| Slow 4G | ~1.0 s           | 11.4 s            | **9.3 s**        |
| 3G      | ~1.5 s           | 15.8 s            | **10.6 s**       |

The machine was loaded (load average 12–25), so the absolute times run higher
than in the first table below; the before/after gap is what counts. On a fast
connection, nothing changes in timing (the 3 s wait stays). Lighthouse 13.6
mobile, runs at benchmarkIndex ≈ 1820: old 86 (TBT 549 ms), new 89 (TBT 433 ms),
same FCP/LCP (~1.1–1.2 s), CLS ≈ 0, so no regression.

What changed from the plan: **A3 became "skip the 3 s wait on a 3G-class
connection"**. Next can't download a lazy chunk without also running it
(`import()` downloads and runs; `next/dynamic` has no prefetch-only option,
see node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md), so
"download early, run later" wasn't possible. Instead, SceneCanvas starts at
`load` when `navigator.connection.effectiveType` is `3g`. Lighthouse and
PageSpeed load on fast connections and only simulate the slow one, so they
still get the 3 s wait. Slow 4G reports `4g` (RTT 150 ms), so it keeps the
wait but still gains from A1 + A2.

Files: `src/lib/sceneAssets.ts` (new, import-free image loader shared by
SceneCanvas and particleShapes), `SceneCanvas.tsx` (mask request, Data Saver,
3G), `canvas/ParticleMorph.tsx` (portrait after the fly-in, `scene-live`),
`sections/Hero.tsx` + `sections.css` + `mobile.css` + `reduced-motion.css`
(`.globe-ghost`), `ScrollFx.tsx` (ghost fades with the hero glow on scroll),
`particleShapes.ts` (mask via the shared loader), `sceneKeyframes.ts` (comment).

Checked: lint, tsc, build; screenshots at 1440×900 and 390×844 (waiting,
handover, globe); landing on `/#about` (portrait forms); Data Saver (no scene
or requests, even after input; `no-webgl` layout, still rim); reduced motion
(rim holds still, hidden once the scene is up); no WebGL (still rim).

## What happens today (measured)

Production build (`next start`), headless Chrome with the real GPU (Iris Plus
650 via `--use-angle=metal`), 390×844 phone, CPU 4× slower, cache off. Times
are from the moment the link is opened.

| Network                     | Headline visible | Page `load` | Scene JS downloaded | Particles first drawn | Globe assembled* |
| --------------------------- | ---------------- | ----------- | ------------------- | --------------------- | ---------------- |
| No throttle                 | 0.6 s            | 0.6 s       | 4.3 s               | 4.9 s                 | ~7.6 s           |
| Slow 4G (1.6 Mbps, 150 ms)  | 1.0 s            | 2.9 s       | 8.3 s               | 10.7 s                | ~13.4 s          |
| 3G (750 kbps, 300 ms)       | 2.3 s            | 5.7 s       | 13.1 s              | 16.8 s                | ~19.6 s          |
| Slow 4G, desktop 1440×900   | 2.4 s            | 3.3 s       | 8.7 s               | 12.0 s                | ~14.7 s          |

\* first draw + the 2.6 s fly-in (+0.15 s delay).

Why the globe is late:

1. **On purpose.** `SceneCanvas.tsx` starts the scene on the first
   interaction, or 3 s after `load`. This keeps three.js (~290 KB gzip, the two
   chunks `2n8_ti1…` 184 KB and `1cc2p…` 108 KB) out of the first paint,
   hydration and Lighthouse's trace.
2. **The download only starts then.** The 3 s wait and the 290 KB download
   happen one after the other.
3. **A waterfall inside the scene.** `ParticleMorph.tsx` does: JS → earth mask
   (19 KB) → build globe → **portrait map (144 KB)** → first frame. The
   portrait is only used in About, yet the hero globe waits for it: 1.0 s on
   slow 4G, 2.1 s on 3G.
4. While waiting, the glass bars fade in at 0.5 s (`ScrollFx.tsx`), so slow
   visitors see frosted panels over empty black.

## Verdict on a full-screen loader

Not recommended. It solves "the hero looks empty" by making everyone wait for
the slowest and least important part of the page:

- Slow 4G visitors would look at a loader for ~10.7 s instead of reading the
  headline at 1.0 s; on 3G, ~17 s instead of 2.3 s. Bounce rates climb steeply
  past 3 s.
- Even on a fast connection it would be ~5 s, unless the 3 s wait is removed.
  That puts three.js back into hydration, which the scene was moved out of.
- Hiding the hero until the globe is ready moves LCP to the reveal. Mobile
  Lighthouse is ~80 today, and the target is 90.
- The headline, the buttons and the contact link are what a recruiter needs,
  and they are ready in 1–2 s. The globe is atmosphere.

A loader capped at ~1.5 s and shown once per session would be harmless, but on
slow connections it would end long before the globe arrives, so it wouldn't fix
the problem either.

## Proposed instead

### Part A: the globe sooner (no visual change)

- **A1. Don't wait for the portrait.** Build the geometry from globe + scatter,
  with the scatter positions standing in for `aShape` (and `aShade` = 0, so the
  stand-in is invisible). Load the portrait after the first frame, swap in
  `aShape`/`aShade`/`shapeMeta` when it arrives, and fade `uShapeBrightness`
  from 0 so it never pops. Landing straight on About (reload, `#about`): the
  portrait fades in a moment later. Landing in How I work still waits for its
  step picture, as now.
- **A2. Fetch the earth mask alongside the JS.** `SceneCanvas` starts the mask
  request at the same time as `import()`. `loadLandMask` then decodes it from
  cache.
- **A3. Download early, run at the same time as now.** Start fetching the scene
  chunk at `load` (when idle), but still mount it at load + 3 s or on the first
  interaction. Downloading doesn't block the main thread; only running does.
  Risk: the download could keep Lighthouse's trace open into the 3 s timer and
  add blocking time. Keep A3 only if Lighthouse 13.6 (mobile, median of 5,
  benchmarkIndex ≈ 1800) is no worse; otherwise drop it. A1 and A2 still help.

Estimated particles-first-drawn: slow 4G 10.7 s → ~6.5 s, 3G 16.8 s → ~11 s
(to be measured).

### Part B: design the wait (visible, needs a yes on a mock first)

- **B1. Globe placeholder in the server HTML.** A soft accent glow and a thin
  rim arc at the globe's exact spot, reusing `.hero-bars`' `--r`/`--cy`, so it
  lines up at every size, including the ≤900px override. Pure CSS, painted
  with the headline, no JS, ~1 KB. It breathes slowly (holds still with reduced
  motion). When the fly-in starts, the scene sets `html.scene-live` (like
  `html.no-webgl`) and the placeholder fades out over ~1 s, handing over to the
  real atmosphere. Without WebGL it stays as a static glow, so the no-WebGL
  hero is no longer empty either.
- **B2. Glass bars**: keep their timing. Over the glow they frost something
  instead of nothing.

### Part C: Data Saver (optional)

If `navigator.connection.saveData` is on, or `effectiveType` is `2g`/`slow-2g`,
don't load the 3D. The placeholder stays, and the page uses the existing
no-WebGL layout (photo in About, step images in How I work). Chrome/Android
only; Safari doesn't expose this, so nothing changes there.

## Steps

0. **Mock**: screenshots of the placeholder at 1440×900 and 390×844, plus a
   before/after strip on 3G (0 s / 2 s / 6 s / 12 s). Wait for a yes.
1. A1 + A2: `canvas/ParticleMorph.tsx`, `SceneCanvas.tsx`.
2. A3, then the Lighthouse comparison; keep A3 or revert it.
3. B1: `sections/Hero.tsx`, `styles/sections.css`, `styles/mobile.css`,
   `styles/reduced-motion.css`, plus the `scene-live` class from
   `ParticleMorph.tsx`.
4. C, if wanted: `SceneCanvas.tsx`.

Checks after each step: `npm run lint`, `npm run build`, the timing script
(network table above), and screenshots at both sizes. Also check landing on
`#about`, on `#process` and at the page bottom, the palette switch, reduced
motion and no WebGL. No new dependencies and no copy changes.

## Open questions

1. Placeholder look: glow + rim arc (default) or glow only?
2. Part C (Data Saver), include it? Default: yes.
