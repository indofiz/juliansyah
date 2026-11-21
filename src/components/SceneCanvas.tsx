"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { catchError } from "next/error";
import { EARTH_MASK_URL, loadImage } from "@/lib/sceneAssets";

// WebGL only exists in the browser, so the 3D scene is never server-rendered.
const Scene = dynamic(() => import("./canvas/Scene"), { ssr: false });

const FIRST_INPUT = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;

/**
 * Marks the page as having no particles, so CSS can fill the spaces they'd
 * use (and the hero's stand-in globe stays, unanimated).
 */
const markNoWebGL = () => {
  document.documentElement.classList.remove("scene-live");
  document.documentElement.classList.add("no-webgl");
};

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

/** Chrome's estimate of the visitor's connection (Safari and Firefox don't have it). */
type Connection = { saveData?: boolean; effectiveType?: string };
const connection = () => (navigator as Navigator & { connection?: Connection }).connection;

/** Data Saver on, or a 2G-class connection: the page does without the scene. */
const savingData = () => {
  const c = connection();
  return Boolean(c?.saveData) || c?.effectiveType === "2g" || c?.effectiveType === "slow-2g";
};

/**
 * A 3G-class connection (round trips of ~270 ms and up). Its download alone
 * takes several seconds, so the scene doesn't wait the extra 3 s first.
 * Lighthouse and PageSpeed run on fast connections and simulate the slow
 * one, so this never changes what they measure.
 */
const slowNetwork = () => connection()?.effectiveType === "3g";

function NoScene() {
  useEffect(markNoWebGL, []);
  return null;
}

/**
 * If the scene throws anyway (context creation fails, the GPU process
 * crashes…), the page carries on without particles instead of the whole
 * route failing.
 */
const SceneBoundary = catchError(() => <NoScene />);

/**
 * The scene (three.js + post-processing, the biggest script on the page)
 * starts on the visitor's first interaction, or 3 s after the page has
 * loaded if they don't interact (at once on a slow connection). It never
 * competes with the headline for the first paint (LCP) or with hydration,
 * and the particles' fly-in reads as an intro either way. Until then the
 * hero shows a CSS stand-in for the globe (.globe-ghost). Without WebGL, or
 * with Data Saver on, it never loads at all.
 */
export function SceneCanvas() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (savingData()) {
      markNoWebGL();
      return;
    }
    let timer = 0;
    let idle = 0;
    const start = () => {
      cleanup();
      if (!hasWebGL()) return markNoWebGL();
      // Requested now, so it arrives alongside the scene's code instead of after it.
      loadImage(EARTH_MASK_URL).catch(() => {});
      setReady(true);
    };
    const afterLoad = () => {
      timer = window.setTimeout(
        () => {
          // Safari has no requestIdleCallback.
          if (typeof window.requestIdleCallback === "function") idle = window.requestIdleCallback(start, { timeout: 1000 });
          else start();
        },
        slowNetwork() ? 0 : 3000,
      );
    };
    const cleanup = () => {
      FIRST_INPUT.forEach((e) => window.removeEventListener(e, start));
      window.removeEventListener("load", afterLoad);
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };

    FIRST_INPUT.forEach((e) => window.addEventListener(e, start, { passive: true }));
    if (document.readyState === "complete") afterLoad();
    else window.addEventListener("load", afterLoad, { once: true });
    return cleanup;
  }, []);

  return (
    <div className="scene-layer" aria-hidden="true">
      {ready && (
        <SceneBoundary>
          <Scene />
        </SceneBoundary>
      )}
    </div>
  );
}
