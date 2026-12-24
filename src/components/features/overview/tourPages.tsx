import type { ComponentType } from "react";
import { LayoutGrid } from "lucide-react";
import { AdminVisual } from "@/components/connect-ui/AdminSettingsVisual";
import { FilesPageVisual } from "@/components/connect-ui/FilesPageVisual";
import { GroupCallVisual } from "@/components/connect-ui/GroupCallVisual";
import { MeetingFlowVisual } from "@/components/connect-ui/MeetingFlowVisual";
import { DirectScreenShareVisual } from "@/components/connect-ui/ScreenShareVisual";
import { TodosPageVisual } from "@/components/connect-ui/TodosPageVisual";
import { ThreadPanelDemo } from "@/components/features/demos/richChat";
import type { ShellSpec } from "@/components/features/demos/shell";
import { featureDetailPages, type FeatureDetailSlug } from "@/config/features";
import { featureStories } from "@/config/featureStories";
import { mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils";

const page = (rail: ShellSpec["rail"], more?: Partial<ShellSpec>): ShellSpec => ({ rail, pane: { kind: "none" }, fill: true, ...more });

/** The Connect page that stands for each feature, and the feature's colour (dark enough for white text). */
const PAGES: Record<FeatureDetailSlug, { spec: ShellSpec; View: ComponentType; accent: string }> = {
  messaging: { spec: page("chat", { tabs: true }), View: ThreadPanelDemo, accent: "#0b5c9e" },
  "voice-video": { spec: page("calls"), View: padded(DirectScreenShareVisual, "bg-[#202124] p-1.5"), accent: "#12704a" },
  "group-calls": { spec: page("calls"), View: padded(GroupCallVisual, "bg-[#202124] p-1.5"), accent: "#4a3fb8" },
  meetings: { spec: page("meetings"), View: MeetingFlowVisual, accent: "#7d32b3" },
  "file-sharing": { spec: page("files"), View: FilesPageVisual, accent: "#0b6a6f" },
  productivity: { spec: page("todos"), View: TodosPageVisual, accent: "#a5305c" },
  settings: { spec: page("settings"), View: padded(AdminVisual), accent: "#8a5710" },
};

/** Calls get their own dark colour to the edges of the window. */
function padded(View: ComponentType, className = "p-4") {
  return function PaddedPage() {
    return (
      <div className={cn("flex min-h-0 flex-1 flex-col justify-center", className)}>
        <View />
      </div>
    );
  };
}

/** The Connect logo's seven colours, left to right, one per feature: the bright one for its icon, a deep one that carries white text. */
const LOGO: { tile: string; deep: string }[] = [
  { tile: "#ea0f0f", deep: "#a81212" },
  { tile: "#ff6600", deep: "#ad4300" },
  { tile: "#f5b50f", deep: "#9c6000" },
  { tile: "#35c41f", deep: "#1f7415" },
  { tile: "#0aa05f", deep: "#076b45" },
  { tile: "#22b4f2", deep: "#0a6690" },
  { tile: "#0d6be0", deep: "#0b4aa3" },
];

const menuItems = mainNav.flatMap((item) => (item.type === "dropdown" ? item.items : []));

export const tourPages = (Object.keys(featureDetailPages) as FeatureDetailSlug[]).map((slug, i) => ({
  slug,
  title: featureDetailPages[slug].title,
  featureIds: featureDetailPages[slug].featureIds,
  story: featureStories[slug],
  icon: menuItems.find((item) => item.href === `/features/${slug}`)?.icon ?? LayoutGrid,
  ...PAGES[slug],
  ...LOGO[i],
}));

export type TourPage = (typeof tourPages)[number];
