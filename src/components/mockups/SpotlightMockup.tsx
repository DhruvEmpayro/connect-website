"use client";

import { useState } from "react";
import type { SpotlightFeature } from "@/config/featureSpotlight";
import { SpotlightScene } from "@/components/connect-ui/ConnectScenes";

/**
 * Feature spotlight picture: the real Empayro Connect app UI for the selected capability.
 * A scene mounts the first time its tab is opened and stays mounted (so switching back is instant),
 * which keeps the page from building every app scene up front.
 */
export function SpotlightMockup({ feature, active = true }: { feature: SpotlightFeature; active?: boolean }) {
  const [opened, setOpened] = useState(active);
  if (active && !opened) setOpened(true);
  if (!opened) return null;
  return <SpotlightScene id={feature.id} active={active} />;
}
