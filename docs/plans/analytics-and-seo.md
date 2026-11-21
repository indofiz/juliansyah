# Google Analytics + SEO plan

Status: Parts 2 and 3 BUILT 2026-11-21 (user said "go" = defaults: no banner, hand-written loader, draft copy, delete leftovers, icon from `public/FAVICON.png`). Not committed. Parts 1 and 4 are yours.

As built (differences from the sketches below):
- `src/lib/analytics.ts` also exports `analyticsOn` (ID set + production) and `trackAttrs()`; `Button` and Contact's `MaybeLink` take a `track` prop.
- Store badges send `store` + `app` (not `project`). Register these custom dimensions: `method`, `location`, `store`, `app`, `to`.
- The email address in Contact sends `location=contact_address` (the Send button is `contact`).
- Icons: `npm run icons` (scripts/make-icons.mjs) draws the J mark from shapes measured on FAVICON.png → `src/app/icon.svg`, `src/app/apple-icon.png`, `public/icons/{icon-192,icon-512,maskable-512}.png`. FAVICON.png and LOGO.png kept as sources.
- Removed: `public/ikanSegarV9.apk`, `ikanSegarV10.apk`, `next.svg`, `vercel.svg`, `icon_launcher.png` (a fish image from the IKAN SEGAR app). All are in git history.
- Verified on `next start` with a test ID: titles/descriptions/og per page in both languages, icons + manifest linked, JSON-LD graph + breadcrumbs, sitemap dates, one gtag.js request, consent → js → config order, all 9 events with their params, `?internal=1` persists, no page errors, no GA on `next dev`.
- Found, not changed: `/work/<unknown>` answers 200 + noindex in production (soft 404, known since 2026-11-13). Case-study meta descriptions are the visible summaries (218–330 characters), longer than Google shows.

Checked 2026-11-21 against the dev server on :3000 and the live site (Vercel, `sin1`).

## What already works (keep it)

| Area | Where | State |
|---|---|---|
| Title, description, keywords, author | `src/app/[lang]/layout.tsx:21` | Present, in both languages |
| Canonical + hreflang (en, id, x-default) | `layout.tsx:44`, `work/[slug]/page.tsx:39`, `src/lib/locales.ts` | Correct on every page |
| Open Graph + X cards, one image per page per language | `[lang]/opengraph-image.tsx`, `work/[slug]/opengraph-image.tsx`, `src/lib/ogImage.tsx` | Correct (localhost in dev is Next's dev fallback; production uses `https://juliansyah.com`) |
| robots.txt, sitemap.xml with hreflang | `src/app/robots.ts`, `src/app/sitemap.ts` | Live and valid |
| JSON-LD Person (home), CreativeWork + MobileApplication (case studies) | `src/lib/jsonLd.ts` | Present |
| One `<h1>` per page, server-rendered text | Hero, case study | OK |
| Real 404s | `/nope`, `/work/nope` | 404 |
| Dummy case studies left out | `noindex` + left out of the sitemap | OK (Alindo too, until its metric/result are in) |
| Old v1 URLs redirected | `next.config.ts` | 308 to sections |

So the work is: add GA4, tighten a few weak spots, then the Search Console and off-site steps.

## Part 1: accounts (you, in the browser)

1. **GA4 property.** analytics.google.com → Admin → Create → Property "juliansyah.com", time zone *(GMT+07:00) Jakarta*, currency IDR → Web data stream `https://juliansyah.com`. Copy the Measurement ID (`G-XXXXXXXXXX`).
2. **Stream settings** (Data streams → the stream):
   - Enhanced measurement ON for page views, scrolls, outbound clicks, file downloads. OFF for site search, form interactions, video engagement (none of them exist on the site).
   - Admin → Data collection: Google signals OFF (no ads, less personal data).
   - Admin → Data retention: 14 months.
3. **Vercel env var.** Project → Settings → Environment Variables → `NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX`, **Production only** (previews and localhost send nothing). It's inlined at build time, so redeploy after adding it.
4. **Search Console.** search.google.com/search-console → Add property → **Domain** `juliansyah.com` → add the TXT record at your domain registrar (covers http/https/www/subdomains). Can be done today: the site is already crawlable.
5. **Submit the sitemap**: Sitemaps → `https://juliansyah.com/sitemap.xml`.
6. **Request indexing** (URL Inspection → Request indexing) for `/`, `/id`, `/work/presensi-pkp`, `/work/malinau-portal`, `/id/work/presensi-pkp`, `/id/work/malinau-portal`.
7. **Link GA4 to Search Console**: GA4 Admin → Product links → Search Console links.
8. **Bing Webmaster Tools**: bing.com/webmasters → Import from Google Search Console. One click; covers Bing, DuckDuckGo, Yahoo and the AI search tools that use Bing's index.

## Part 2: Google Analytics in code

Branch: `feat/portfolio-home`, then merge to main as usual.

### A1. `src/lib/analytics.ts` (new, small)

```ts
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Sends a GA4 event; does nothing when GA isn't loaded (dev, previews, blockers). */
export function track(name: string, params?: Record<string, string | undefined>) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
```

### A2. `src/components/Analytics.tsx` (new, client)

Written by hand with `next/script`. No new dependency (`@next/third-parties` has no consent-default hook, and the consent call has to run before `config`).

```tsx
"use client";
import Script from "next/script";
import { useEffect } from "react";
import { GA_ID, track } from "@/lib/analytics";

// EEA + UK + CH: analytics off by default there (no banner = no consent asked). See decision 1.
const CONSENT_REGIONS = ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"];

export function Analytics() {
  // One listener for every [data-track] link/button, so server components stay server-only.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      const { track: name, ...rest } = el.dataset; // data-track-method → trackMethod
      const params = Object.fromEntries(Object.entries(rest).filter(([k]) => k.startsWith("track")).map(([k, v]) => [k.slice(5).toLowerCase(), v]));
      track(name!, params);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        var deny = {analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'};
        gtag('consent','default',Object.assign({region:${JSON.stringify(CONSENT_REGIONS)}},deny));
        gtag('consent','default',Object.assign({},deny,{analytics_storage:'granted'}));
        var internal = false;
        try {
          var m = /[?&]internal=(0|1)/.exec(location.search);
          if (m) localStorage.setItem('ga-internal', m[1]);
          internal = localStorage.getItem('ga-internal') === '1';
        } catch (e) {}
        gtag('js', new Date());
        gtag('config', '${GA_ID}', internal ? {traffic_type:'internal'} : {});
      `}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  );
}
```

Plus a `gtag` declaration on `Window` (in `analytics.ts` or a `global.d.ts`).

### A3. Render it once, in `src/app/[lang]/layout.tsx`

After `<ContentProvider>` in `<body>`:

```tsx
{GA_ID && process.env.NODE_ENV === "production" && <Analytics />}
```

### A4. Events (the part that tells you if the site gets you work)

Add `data-track` attributes. Server components stay server components.

| Event | Element | Params |
|---|---|---|
| `contact_click` | WhatsApp FAB, `src/components/ChatButton.tsx:20` | `method=whatsapp`, `location=chat_button` |
| `contact_click` | WhatsApp button, `src/components/sections/Contact.tsx` (`chatHref`) | `method=whatsapp`, `location=contact` |
| `contact_click` | Email address, `src/components/contact/CopyEmail.tsx:58` | `method=email`, `location=contact` |
| `contact_click` | Copy button in `CopyEmail.tsx` (already client: call `track()` in its handler) | `method=copy_email`, `location=contact` |
| `contact_click` | Footer "Email me", `src/components/sections/Footer.tsx:77` | `method=email`, `location=footer` |
| `contact_click` | Phone menu email, `src/components/MobileMenu.tsx:95` | `method=email`, `location=menu` |
| `resume_view` | `Footer.tsx:62`, `Contact.tsx:77` | `location` |
| `store_click` | Badges, `src/components/work/StoreLinks.tsx:13-14` | `store`, `project` |
| `language_switch` | `LanguagePicker.tsx` links | `to` |

Example: `<a … data-track="contact_click" data-track-method="whatsapp" data-track-location="chat_button">`.

Social profile clicks (LinkedIn, GitHub, Dribbble) are counted by enhanced measurement as `click` (outbound), so they need no code.

In GA4 afterwards:
- Admin → Events → mark `contact_click` and `resume_view` as **Key events**.
- Admin → Custom definitions → event-scoped dimensions `method`, `location`, `store`, `app`, `to` (without these the params don't show in reports).
- Admin → Data filters → "Internal traffic" → set to **Active**, then open `https://juliansyah.com/?internal=1` once on each of your own devices/browsers (`?internal=0` undoes it).

### A5. Check page views on navigation

Next's client navigation uses `history.pushState`, which GA4 counts as a page view. Two things to check in DebugView after deploy:
- clicking nav anchors (`/#work`, `/#about`) must **not** add a page view each time;
- `page_title` on `/work/…` must be the case study's title, not the previous page's.

If either is wrong: turn off "Page changes based on browser history events" (Enhanced measurement → Page views → advanced) and send `page_view` from `Analytics.tsx` with `usePathname()` in an effect. (`usePathname` only; `useSearchParams` would need a Suspense boundary under Cache Components.)

### A6. Privacy line

Footer line in `site.ts` + `site.id.ts`: "This site counts visits with Google Analytics. No ads, no cross-site tracking." + link to Google's opt-out add-on. Wording to confirm (decision 1).

### A7. Verify

- `npm run lint && npm run build && npm run i18n:check`.
- Production build locally with a test ID (`NEXT_PUBLIC_GA_ID=G-TEST npm run build && npm start -p 3100`): one `gtag/js` request, `collect` requests after load, none in `next dev`.
- After deploy: GA4 Realtime + DebugView (Tag Assistant), click each tracked element once.
- Lighthouse mobile before and after, on an idle Mac (benchmarkIndex ≈ 1800). `afterInteractive` loads gtag after hydration. If performance drops more than ~3 points, switch the src script to `lazyOnload` (very short visits are lost, but the score is kept).

## Part 3: SEO fixes in code

### S1. Home title and description (copy: needs your OK)

Now: title 70 characters, description 180. Google cuts titles at about 60 characters and descriptions at about 155–160 on desktop, less on phones.

| | Now | Draft |
|---|---|---|
| EN title | Juliansyah \| Flutter developer, front-end developer and UI/UX designer (70) | Juliansyah · Flutter & Front-end Developer, UI/UX Designer (58) |
| EN description | …(UTC+7): UI/UX design, Flutter, React and Next.js, from first sketch to shipped release. (180) | Flutter apps and web front-ends, designed and built by Juliansyah in Pangkalpinang, Indonesia. UI/UX, Flutter, React and Next.js, from first sketch to release. (159) |
| ID title | Juliansyah \| Flutter developer, front-end developer, dan UI/UX designer | Juliansyah · Developer Flutter & Front-end, Desainer UI/UX (58) |
| ID description | (dictionary translation of the EN one) | Aplikasi Flutter dan website, dirancang dan dibangun oleh Juliansyah di Pangkalpinang. Desain UI/UX, Flutter, React, dan Next.js, dari sketsa sampai rilis. (155) |

`site.role` / `site.description` are used only for metadata and JSON-LD (checked), so no visible copy changes. Add `site.title` for the title, update the `site.id.ts` keys, keep i18n:check green.

### S2. Case study titles

Now `Presensi PKP | Juliansyah` (says nothing about the work) and og:title `Presensi PKP`.
- `<title>`: `${p.name} · ${p.platforms.join(", ")} case study` → "Presensi PKP · Flutter case study | Juliansyah" (`case study` comes from a label, so /id gets "studi kasus").
- og:title / twitter:title: the outcome headline `p.title` ("GPS-verified check-ins replaced paper sign-in sheets…"), which makes a better link preview.
- og:image alt is "Case study" on every project: give each its own alt with `generateImageMetadata` in `work/[slug]/opengraph-image.tsx` (low priority).

### S3. Structured data (`src/lib/jsonLd.ts`)

- Home: one `@graph` with
  - `WebSite` { name "Juliansyah", alternateName "juliansyah.com", url, inLanguage }: Google uses this for the site name shown above results;
  - `ProfilePage` { mainEntity → Person };
  - `Person` + `image` (`https://juliansyah.com/image-me.png`, the About photo) + `knowsLanguage` ["id", "en"].
- Case studies: add `BreadcrumbList` (Home → case study name). Google shows it in place of the raw URL.
- Validate: search.google.com/test/rich-results and validator.schema.org on the live URLs.

### S4. Icons + web manifest

Only `favicon.ico` exists (`/apple-icon.png` and `/manifest.webmanifest` are 404).
- `src/app/icon.png` (512×512) and `src/app/apple-icon.png` (180×180): source to pick from `public/FAVICON.png`, `public/LOGO.png` or `public/icon_launcher.png` (none are used by the site now).
- `src/app/manifest.ts`: name, short_name, `theme_color` / `background_color` from the default palette in `src/lib/palettes.ts`, icons.
- Check they show on `/` and `/id` (root-level metadata files with a `[lang]` root layout: confirm in the built HTML like `favicon.ico` does today).

### S5. Real sitemap dates

`sitemap.ts` uses one fixed `LAST_MODIFIED = "2026-11-16"` for every URL, already stale (Malinau went in on 2026-11-17). Google trusts `lastmod` only when it's accurate. Add an `updated` date per project (and one for the home page) in `site.ts` and use those. `priority` / `changefreq` can go: Google ignores them.

### S6. Leftover public files (needs your OK to delete)

Served at juliansyah.com but not linked anywhere in `src`: `public/ikanSegarV10.apk` (tracked), `public/ikanSegarV9.apk`, `next.svg`, `vercel.svg`, plus the three PNGs from S4 once icons are made. The APKs especially: anyone with the URL can download them, and a search engine can index them.

### S7. Optional

- Branded `not-found` page with links to home and case studies (UX more than ranking).
- Performance is a ranking signal (Core Web Vitals, from real Chrome users). Mobile lab score was ~80 vs the 90 target; the ideas in the earlier notes still apply (idle-defer the scroll setup, build the portrait shape lazily). Separate task.

### S8. Verify

`npm run lint`, `npm run build`, `npm run i18n:check`; `curl` the `<head>` of `/`, `/id`, `/work/presensi-pkp`, `/id/work/malinau-portal` on `next start`; Rich Results Test on the live URLs after deploy.

## Part 4: ongoing (off-site, no code)

1. Link every profile to juliansyah.com: LinkedIn (Contact info → Website, plus a Featured link), GitHub profile + profile README, Dribbble. These are the `sameAs` links in the Person JSON-LD, so linking both ways helps Google tie "Juliansyah" to this site.
2. Ask clients for a credit link where it's normal (e.g. Alindo footer "Design & front-end: Juliansyah"). Don't expect it on government sites.
3. Search terms to aim for: name + skill ("Juliansyah Flutter"), skill + place ("Flutter developer Indonesia", "UI/UX designer Bangka Belitung"), and in Indonesian on /id ("jasa pembuatan aplikasi Flutter", "jasa pembuatan website Pangkalpinang"). The /id copy is still a draft waiting for your review, so tune it for these words then.
4. Each finished case study is a new page that can rank (Alindo once its metric/result are in; the 3 empty slots). Removing `dummy` puts a project in the sitemap and makes it indexable automatically.
5. Check-ins: week 1 (GSC Page indexing: every sitemap URL "Indexed"; GA Realtime working), week 2–4 (GSC Performance: which queries show you; GA: Key events per source), after ~28 days (GSC Core Web Vitals has field data).

Expectations: indexing takes days to a couple of weeks. Your name will rank first, skill + place terms take months. "Juliansyah" alone is a common name in Indonesia, so "Juliansyah" + a skill is the realistic first target.

## Decisions

1. **Consent.** (A, recommended) No banner: analytics off by default in EEA/UK/CH via Consent Mode (those visitors send only cookieless pings), on elsewhere, plus a footer privacy line. (B) Cookie banner for everyone: needs a design mock first.
2. **Loader.** (A, recommended) Hand-written `next/script`, no dependency. (B) `@next/third-parties/google` (official, adds a package, consent default needs an extra script).
3. **Copy in S1/S2.** Approve or edit the drafts.
4. **S6 deletions.** Delete the leftover files or keep them.
5. **Icon source for S4.** Which PNG (or the wordmark as an SVG).

Order: Part 1 steps 1–6 today (Search Console doesn't wait on code) → A1–A7 once the Measurement ID exists → S1–S6 → Part 4 ongoing.
