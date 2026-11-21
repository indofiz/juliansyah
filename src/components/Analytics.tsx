"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_ID, track } from "@/lib/analytics";

/**
 * EEA, UK and Switzerland: analytics storage is denied by default there, and
 * there's no banner to ask, so those visitors only send cookieless pings.
 * Everyone else is counted normally. Ads storage is denied everywhere: the
 * site shows no ads.
 */
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL",
  "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

/**
 * Inline set-up, run before gtag.js: consent defaults (they must come before
 * `config`), then the config. Visiting any page with ?internal=1 marks this
 * browser as yours (?internal=0 undoes it); GA4's "Internal traffic" data
 * filter then drops those visits.
 */
const init = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
var deny = {ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'};
gtag('consent','default',Object.assign({region:${JSON.stringify(CONSENT_REGIONS)}},deny));
gtag('consent','default',Object.assign({},deny,{analytics_storage:'granted'}));
var internal = false;
try {
  var m = /[?&]internal=(0|1)/.exec(location.search);
  if (m) localStorage.setItem('ga-internal', m[1]);
  internal = localStorage.getItem('ga-internal') === '1';
} catch (e) {}
gtag('js', new Date());
gtag('config', ${JSON.stringify(GA_ID)}, internal ? {traffic_type:'internal'} : {});
`;

/**
 * Google Analytics 4, loaded after the page is interactive. The layout
 * renders it only when analyticsOn (src/lib/analytics.ts).
 *
 * Clicks: any element with data-track="<event>" sends that event, with its
 * data-track-<param> attributes as parameters. The listener runs in the
 * capture phase, so it fires before a link's own handler navigates away
 * (gtag sends with sendBeacon, which survives the navigation).
 */
export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-track]") : null;
      if (!el?.dataset.track) return;
      const params: Record<string, string> = {};
      for (const [k, v] of Object.entries(el.dataset)) {
        // data-track-method → dataset.trackMethod → "method"
        if (k.startsWith("track") && k.length > 5 && v) params[k.slice(5).toLowerCase()] = v;
      }
      track(el.dataset.track, params);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {init}
      </Script>
      <Script id="ga-tag" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
    </>
  );
}
