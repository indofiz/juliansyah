/**
 * Google Analytics 4. The Measurement ID comes from NEXT_PUBLIC_GA_ID, set
 * only for Production on Vercel, so local builds and preview deployments
 * send nothing. It's inlined at build time: change it, then redeploy.
 *
 * Events are named on the elements themselves (`data-track`, via
 * trackAttrs), and one listener in components/Analytics.tsx sends them, so
 * server components stay server components.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** True when the GA tag is on the page (production build with an ID). */
export const analyticsOn = Boolean(GA_ID) && process.env.NODE_ENV === "production";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type Params = Record<string, string | undefined>;

/** Sends a GA4 event; does nothing when GA isn't loaded (dev, previews, blockers). */
export function track(name: string, params?: Params) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

/**
 * Attributes that make a click on this element send `event`:
 * trackAttrs("contact_click", { method: "email" }) →
 * { "data-track": "contact_click", "data-track-method": "email" }.
 * Param names: one lowercase word each (they come back from `dataset`).
 * Register each one in GA4 (Admin → Custom definitions) to see it in reports.
 */
export function trackAttrs(event: string, params: Params = {}): Record<`data-${string}`, string> {
  const attrs: Record<`data-${string}`, string> = { "data-track": event };
  for (const [k, v] of Object.entries(params)) if (v) attrs[`data-track-${k}`] = v;
  return attrs;
}

export type TrackAttrs = ReturnType<typeof trackAttrs>;
