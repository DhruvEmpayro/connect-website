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
  switch (feature.id) {
    case "chat":
      return <ChatView />;
    case "vc":
      return <VcView />;
    case "meetings":
      return <MeetingsView />;
    case "todos":
      return <TodosView />;
    case "reminders":
      return <RemindersView />;
    case "files":
      return <FilesView />;
    case "groups":
      return <GroupsView />;
    default:
      return <ChatView />;
  }
}
