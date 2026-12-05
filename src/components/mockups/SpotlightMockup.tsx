"use client";

import type { SpotlightFeature } from "@/config/featureSpotlight";
import {
  ChatView,
  FilesView,
  GroupsView,
  MeetingsView,
  RemindersView,
  TodosView,
  VcView,
} from "@/components/mockups/spotlightViews";

export function SpotlightMockup({ feature }: { feature: SpotlightFeature }) {
  const props = { accent: feature.accent, soft: feature.soft };
  switch (feature.id) {
    case "chat":
      return <ChatView {...props} />;
    case "vc":
      return <VcView {...props} />;
    case "meetings":
      return <MeetingsView {...props} />;
    case "todos":
      return <TodosView {...props} />;
    case "reminders":
      return <RemindersView {...props} />;
    case "files":
      return <FilesView {...props} />;
    case "groups":
      return <GroupsView {...props} />;
    default:
      return <ChatView {...props} />;
  }
}
