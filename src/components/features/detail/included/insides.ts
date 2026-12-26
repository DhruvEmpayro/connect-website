import type { ComponentType } from "react";
import type { FeatureDetailSlug } from "@/config/features";
import { AgendaInside } from "./AgendaInside";
import { InboxInside } from "./InboxInside";
import type { InsideProps } from "./insideKit";
import { KeypadInside } from "./KeypadInside";
import { NotesInside } from "./NotesInside";
import { PanelInside } from "./PanelInside";
import { SearchInside } from "./SearchInside";
import { StageInside } from "./StageInside";

/** "What's inside" looks different on every feature page. */
export const insides: Record<FeatureDetailSlug, { Inside: ComponentType<InsideProps>; title: string }> = {
  messaging: { Inside: InboxInside, title: "Everything a chat needs" },
  "voice-video": { Inside: KeypadInside, title: "Every key to a good call" },
  "group-calls": { Inside: StageInside, title: "Everything is on the call" },
  meetings: { Inside: AgendaInside, title: "Before, during, and after" },
  "file-sharing": { Inside: SearchInside, title: "Everything for your files" },
  productivity: { Inside: NotesInside, title: "Nothing gets forgotten" },
  settings: { Inside: PanelInside, title: "Every switch in one place" },
};
