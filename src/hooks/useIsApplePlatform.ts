"use client";

import { useSyncExternalStore } from "react";

type NavigatorWithUAData = Navigator & { userAgentData?: { platform?: string } };

function detect() {
  const nav = navigator as NavigatorWithUAData;
  const platform = nav.userAgentData?.platform || nav.platform || "";
  return /mac|iphone|ipad|ipod/i.test(platform) || /Macintosh|iPhone|iPad|iPod/.test(nav.userAgent);
}

const subscribe = () => () => {};

/** True on macOS / iOS / iPadOS, where the Microsoft Store app can't be installed. */
export function useIsApplePlatform() {
  return useSyncExternalStore(subscribe, detect, () => false);
}
