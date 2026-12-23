"use client";

import { useSyncExternalStore } from "react";

const isDone = () => document.documentElement.classList.contains("splash-done");

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

/** True once the first-load splash starts to lift, so an opening animation is not played behind it. */
export function useSplashDone() {
  return useSyncExternalStore(subscribe, isDone, () => false);
}
