"use client";

import { useContext, type ComponentType } from "react";
import {
  ActivityVisual,
  AppsVisual,
  BroadcastVisual,
  MeetingsVisual,
  PollVisual,
  SearchVisual,
  ThreadsVisual,
} from "@/components/connect-ui/ConnectBento";
import { ScheduledVisual } from "@/components/connect-ui/ScheduledDraftsVisual";
import { AdminVisual } from "@/components/connect-ui/AdminSettingsVisual";
import { FilesPageVisual } from "@/components/connect-ui/FilesPageVisual";
import { MeetingFlowVisual } from "@/components/connect-ui/MeetingFlowVisual";
import { GroupCallVisual } from "@/components/connect-ui/GroupCallVisual";
import { DirectScreenShareVisual, ScreenShareVisual } from "@/components/connect-ui/ScreenShareVisual";
import { DesktopMoment } from "@/components/connect-ui/ConnectScenes";
import { ZOOM, pic } from "@/components/connect-ui/ConnectWindowPicture";
import { DemoStill } from "./primitives";

/**
 * Feature demos that use the real Empayro Connect replicas (the same screens as empayro.com/chat):
 * the desktop app playing one moment of its story, or a real-UI picture in a Connect window.
 */

function Desk({ moment }: { moment: number }) {
  const still = useContext(DemoStill);
  return <DesktopMoment moment={moment} playing={!still} zoom={ZOOM} titleBar={false} />;
}

export const REAL_DEMOS = {
  chat: () => <Desk moment={0} />,
  wizard: pic("Schedule meeting", MeetingFlowVisual, 1, true),
  upload: pic("Files", FilesPageVisual, 1, true),
  reminder: () => <Desk moment={5} />,
  thread: pic("Threads", ThreadsVisual),
  poll: pic("Web platform · Poll", PollVisual),
  broadcast: pic("Broadcast", BroadcastVisual),
  activity: pic("Activity", ActivityVisual),
  screenshare: pic("Web platform call", ScreenShareVisual, 0.86),
  screenshare1to1: pic("Direct call", DirectScreenShareVisual, 0.86),
  groupcall: pic("Weekly all-hands call", GroupCallVisual),
  calendar: pic("Meetings", MeetingsVisual),
  search: pic("Search", SearchVisual),
  schedule: pic("Scheduled & Drafts", ScheduledVisual),
  permissions: pic("Settings · Admin", AdminVisual),
  platforms: pic("Desktop · Web · Mobile", AppsVisual),
} satisfies Record<string, ComponentType>;
