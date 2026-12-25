"use client";

import { useContext, type ComponentType } from "react";
import { SecureFlowVisual } from "@/components/features/SecureFlowVisual";
import {
  BroadcastVisual,
  MeetingsVisual,
  SearchVisual,
} from "@/components/connect-ui/ConnectBento";
import { ScheduledVisual } from "@/components/connect-ui/ScheduledDraftsVisual";
import { GeneralSettingsVisual } from "@/components/connect-ui/GeneralSettingsVisual";
import { ChatBackupVisual } from "@/components/connect-ui/ChatBackupVisual";
import { MemberPermissionsVisual } from "@/components/connect-ui/MemberPermissionsVisual";
import { MessagePoliciesVisual } from "@/components/connect-ui/MessagePoliciesVisual";
import { PlanBillingVisual } from "@/components/connect-ui/PlanBillingVisual";
import { PlatformAccessVisual } from "@/components/connect-ui/PlatformAccessVisual";
import { ProfileSettingsVisual } from "@/components/connect-ui/ProfileSettingsVisual";
import { FilesPageVisual } from "@/components/connect-ui/FilesPageVisual";
import { MeetingFlowVisual } from "@/components/connect-ui/MeetingFlowVisual";
import { GroupCallVisual } from "@/components/connect-ui/GroupCallVisual";
import { DirectScreenShareVisual, ScreenShareVisual } from "@/components/connect-ui/ScreenShareVisual";
import { ScreenAnnotateVisual } from "@/components/connect-ui/ScreenAnnotateVisual";
import { BackgroundEffectsVisual } from "@/components/connect-ui/BackgroundEffectsVisual";
import { CallHistoryPageVisual } from "@/components/connect-ui/CallHistoryPageVisual";
import { CallPreJoinVisual } from "@/components/connect-ui/CallPreJoinVisual";
import { DirectCallVisual } from "@/components/connect-ui/DirectCallVisual";
import { GuestJoinVisual } from "@/components/connect-ui/GuestJoinVisual";
import { AttachmentReviewVisual } from "@/components/connect-ui/AttachmentReviewVisual";
import { SecuritySettingsVisual } from "@/components/connect-ui/SecuritySettingsVisual";
import { TodosPageVisual } from "@/components/connect-ui/TodosPageVisual";
import { MeetingHostVisual } from "@/components/connect-ui/MeetingHostVisual";
import { HostControlsVisual } from "@/components/connect-ui/HostControlsVisual";
import { InCallToolsVisual } from "@/components/connect-ui/InCallToolsVisual";
import { IncomingCallVisual } from "@/components/connect-ui/IncomingCallVisual";
import { NoiseSuppressionVisual } from "@/components/connect-ui/NoiseSuppressionVisual";
import { ReconnectVisual } from "@/components/connect-ui/ReconnectVisual";
import { DesktopMoment } from "@/components/connect-ui/ConnectScenes";
import { ScreenWidth, ZOOM, pic } from "@/components/connect-ui/ConnectWindowPicture";
import { DemoStill } from "./primitives";

/**
 * Feature demos that use the real Empayro Connect replicas (the same screens as empayro.com/chat):
 * the desktop app playing one moment of its story, or a real-UI picture in a Connect window.
 */

/** `zoom` below ZOOM draws the app larger in the same box (for scenes with small text). */
function Desk({ moment, zoom = ZOOM }: { moment: number; zoom?: number }) {
  const still = useContext(DemoStill);
  return <DesktopMoment moment={moment} playing={!still} zoom={zoom} titleBar={false} />;
}

const AllSearchResults = () => <SearchVisual more />;
const UpcomingMeetings = () => <MeetingsVisual more />;

/** File sharing: a file encrypted for the trip, stored sealed on the server and decrypted on arrival. */
function SecureFileFlow() {
  return <SecureFlowVisual variant="file" framed={false} />;
}

/** A picture of a page that needs a window at least this wide. */
const wide = (width: number, V: ComponentType) =>
  function WidePicture() {
    const stage = useContext(ScreenWidth);
    return (
      <ScreenWidth.Provider value={Math.max(stage, width)}>
        <V />
      </ScreenWidth.Provider>
    );
  };

export const REAL_DEMOS = {
  chat: () => <Desk moment={0} zoom={1} />,
  wizard: pic("Schedule meeting", MeetingFlowVisual, 1, true),
  upload: pic("Files", FilesPageVisual, 1, true),
  reminder: () => <Desk moment={5} zoom={0.85} />,
  broadcast: pic("Broadcast", BroadcastVisual),
  screenshare: pic("Web platform call", ScreenShareVisual, 0.86),
  screenshare1to1: pic("Direct call", DirectScreenShareVisual, 0.86),
  annotate: pic("Screen share", ScreenAnnotateVisual, 0.95),
  groupcall: pic("Weekly all-hands call", GroupCallVisual),
  prejoin: pic("Join call", CallPreJoinVisual, 0.95),
  call: pic("Direct call", DirectCallVisual, 0.86),
  incoming: pic("Incoming call", IncomingCallVisual, 0.95),
  host: pic("Release planning call", HostControlsVisual, 1),
  incall: pic("In-call tools", InCallToolsVisual, 1),
  noise: pic("Noise suppression", NoiseSuppressionVisual, 0.86),
  background: pic("Background effects", BackgroundEffectsVisual, 0.86),
  history: pic("Calls", CallHistoryPageVisual),
  reconnect: pic("Reconnecting", ReconnectVisual, 0.86),
  encryption: SecureFileFlow,
  editor: pic("Review attachment", AttachmentReviewVisual, 1.1, true),
  meetinghost: pic("Meetings", MeetingHostVisual, 1.05),
  guest: pic("Join as guest", GuestJoinVisual, 1.12),
  todos: () => <TodosPageVisual />,
  securitySettings: wide(640, pic("Settings · Security", SecuritySettingsVisual, 1.15, true)),
  calendar: pic("Meetings", UpcomingMeetings),
  search: pic("Search", AllSearchResults),
  schedule: pic("Scheduled & Drafts", ScheduledVisual),
  permissions: wide(720, pic("Settings · Member Permissions", MemberPermissionsVisual, 1, true)),
  policies: wide(640, pic("Settings · Message Policies", MessagePoliciesVisual, 1, true)),
  platforms: wide(720, pic("Settings · Device & Platform Access", PlatformAccessVisual, 1, true)),
  general: wide(640, pic("Settings · General", GeneralSettingsVisual, 1, true)),
  profile: wide(720, pic("Settings · Profile", ProfileSettingsVisual, 1, true)),
  backup: wide(640, pic("Settings · Chat Backup", ChatBackupVisual, 1, true)),
  billing: wide(720, pic("Settings · Plan & Billing", PlanBillingVisual, 1, true)),
} satisfies Record<string, ComponentType>;
