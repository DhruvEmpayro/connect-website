import type { ComponentType } from "react";
import type { TargetAndTransition } from "framer-motion";
import type { FeatureDetailSlug } from "@/config/features";
import type { SceneProps } from "./ActionStage";
import { CalendarScene } from "./CalendarScene";
import { ChatScene } from "./ChatScene";
import { ChecklistScene } from "./ChecklistScene";
import { DialScene } from "./DialScene";
import { FolderScene } from "./FolderScene";
import { RoomScene } from "./RoomScene";
import { SwitchScene } from "./SwitchScene";

/** "See it in action" looks different on every feature page. `enter`: how a screen comes in on phones, in the same spirit. */
export const actionScenes: Record<FeatureDetailSlug, { Scene: ComponentType<SceneProps>; enter: TargetAndTransition; origin: string }> = {
  messaging: { Scene: ChatScene, enter: { opacity: 0, scale: 0.35 }, origin: "0% 100%" },
  "voice-video": { Scene: DialScene, enter: { opacity: 0, rotate: -14, x: -60 }, origin: "0% 50%" },
  "group-calls": { Scene: RoomScene, enter: { opacity: 0, scale: 0.4 }, origin: "100% 0%" },
  meetings: { Scene: CalendarScene, enter: { opacity: 0, rotateX: 80, transformPerspective: 1200 }, origin: "50% 0%" },
  "file-sharing": { Scene: FolderScene, enter: { opacity: 0, y: 140, rotate: 4 }, origin: "50% 100%" },
  productivity: { Scene: ChecklistScene, enter: { opacity: 0, x: 90, y: -40, rotate: 10 }, origin: "50% 100%" },
  settings: { Scene: SwitchScene, enter: { opacity: 0, x: 120 }, origin: "50% 50%" },
};
