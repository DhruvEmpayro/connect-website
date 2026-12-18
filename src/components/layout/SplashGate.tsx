"use client";

import { useEffect } from "react";
import { getLenis } from "@/components/motion/ScrollChrome";

/** Shortest time (from navigation start) the splash shows, so it never just flashes. */
const MIN_VISIBLE_MS = 450;
/** Never hold the page longer than this waiting for web fonts. */
const MAX_WAIT_MS = 1200;

/**
 * Dismisses the first-load splash (#app-splash, rendered by the root layout) as soon as
 * the page is hydrated and fonts are ready — it does not wait for images or other
 * slow assets, so it only covers real loading time. Client-side navigations never
 * re-mount the layout, so the splash shows only on a full load / hard refresh.
 */
export function SplashGate() {
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("splash-done")) return;
    getLenis()?.stop();

    const fonts = document.fonts?.ready ?? Promise.resolve();
    const cap = new Promise<void>((resolve) => setTimeout(resolve, MAX_WAIT_MS));

    let hideTimer = 0;
    let goneTimer = 0;
    let cancelled = false;
    void Promise.race([fonts, cap]).then(() => {
      if (cancelled) return;
      // performance.now() counts from navigation start, so fast loads still get a calm minimum
      const wait = Math.max(0, MIN_VISIBLE_MS - performance.now());
      hideTimer = window.setTimeout(() => {
        html.classList.add("splash-done");
        getLenis()?.start();
        goneTimer = window.setTimeout(() => html.classList.add("splash-gone"), 750);
      }, wait);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(hideTimer);
      window.clearTimeout(goneTimer);
      getLenis()?.start();
    };
  }, []);

  return null;
}
