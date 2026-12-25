"use client";

import { useContext, useEffect, useRef, useState, type ComponentType } from "react";
import { DESK_H, DESK_W } from "@/components/connect-ui/ConnectStoryScenes";
import { FillPictures, ScreenWidth } from "@/components/connect-ui/ConnectWindowPicture";
import { CallingBoard } from "@/components/features/detail/action/calling/CallingBoard";
import { GroupBoard } from "@/components/features/detail/action/group/GroupBoard";
import { MeetingBoard } from "@/components/features/detail/action/meetings/MeetingBoard";
import { FilesBoard } from "@/components/features/detail/action/files/FilesBoard";
import { ProductivityBoard } from "@/components/features/detail/action/productivity/ProductivityBoard";
import { AppearanceStudioDemo } from "./appearance";
import { DemoStill } from "./primitives";
import { ConnectShell, SHELL_H, type ShellSpec } from "./shell";
import { REAL_DEMOS } from "./real";
import { MessagingBoard } from "@/components/features/detail/action/messaging/MessagingBoard";
import { BroadcastDemo, ChatDemo, EncryptionDemo } from "./messaging";
import { MessageMenuDemo, ThreadPanelDemo } from "./richChat";
import { AiImproveDemo, PollStageDemo } from "./richCompose";
import { ActivityPageDemo, PresencePageDemo } from "./richPages";
import {
  BackgroundDemo,
  CallDemo,
  CallHistoryDemo,
  GroupCallDemo,
  HostControlsDemo,
  ScreenShareDemo,
} from "./calls";
import { InCallToolsDemo, IncomingCallDemo, NoiseSuppressionDemo, PreJoinDemo, ReconnectDemo } from "./callsExtra";
import {
  PermissionsDemo,
} from "./settings";
import {
  CalendarRsvpDemo,
  GuestOtpDemo,
  ImageEditorDemo,
  MeetingWizardDemo,
  ReminderDemo,
  ScheduleDemo,
  SearchDemo,
  UploadDemo,
} from "./work";

/** Call moments that exist only as the call page's own pictures. */
const callPicture = (id: "callbar" | "calldevice" | "callcard"): ComponentType =>
  function CallPicture() {
    return (
      <div className="relative aspect-[1.6] overflow-hidden rounded-3xl">
        <CallingBoard id={id} playing still={useContext(DemoStill)} />
      </div>
    );
  };

/** The same for group calls. */
const groupPicture = (id: "latejoin" | "addpeople" | "callchat"): ComponentType =>
  function GroupPicture() {
    return (
      <div className="relative aspect-[1.6] overflow-hidden rounded-3xl">
        <GroupBoard id={id} playing still={useContext(DemoStill)} />
      </div>
    );
  };

/** Meeting moments that exist only as the meetings page's own pictures. */
const meetingPicture = (id: "meetingfind" | "meetingalert" | "meetinglive" | "meetingtime" | "meetingchat"): ComponentType =>
  function MeetingPicture() {
    return (
      <div className="relative aspect-[1.6] overflow-hidden rounded-3xl">
        <MeetingBoard id={id} playing still={useContext(DemoStill)} />
      </div>
    );
  };

/** File moments that exist only as the files page's own pictures. */
const filePicture = (id: "filenote" | "fileprogress" | "filepreview" | "filespage" | "fileforward"): ComponentType =>
  function FilePicture() {
    return (
      <div className="relative aspect-[2] overflow-hidden rounded-3xl">
        <FilesBoard id={id} playing still={useContext(DemoStill)} />
      </div>
    );
  };

/** To-do and reminder moments that exist only as the productivity page's own pictures. */
const todoPicture = (id: "reminders" | "reminderalert" | "todoreminder" | "todofilter"): ComponentType =>
  function TodoPicture() {
    return (
      <div className="relative aspect-[1.6] overflow-hidden rounded-3xl">
        <ProductivityBoard id={id} playing still={useContext(DemoStill)} />
      </div>
    );
  };

/** Capabilities that have no picture of the app, only a simple board. */
const board = (id: "voice" | "write" | "groupadmin" | "chatlist") =>
  function BoardDemo() {
    return (
      <div className="relative aspect-[1.6] overflow-hidden rounded-3xl">
        <MessagingBoard id={id} playing />
      </div>
    );
  };

const DARK_DEMOS = {
  reminders: todoPicture("reminders"),
  reminderalert: todoPicture("reminderalert"),
  todoreminder: todoPicture("todoreminder"),
  todofilter: todoPicture("todofilter"),
  voice: board("voice"),
  write: board("write"),
  groupadmin: board("groupadmin"),
  chatlist: board("chatlist"),
  callbar: callPicture("callbar"),
  calldevice: callPicture("calldevice"),
  callcard: callPicture("callcard"),
  filenote: filePicture("filenote"),
  fileprogress: filePicture("fileprogress"),
  filepreview: filePicture("filepreview"),
  filespage: filePicture("filespage"),
  fileforward: filePicture("fileforward"),
  meetingfind: meetingPicture("meetingfind"),
  meetingalert: meetingPicture("meetingalert"),
  meetinglive: meetingPicture("meetinglive"),
  meetingtime: meetingPicture("meetingtime"),
  meetingchat: meetingPicture("meetingchat"),
  latejoin: groupPicture("latejoin"),
  addpeople: groupPicture("addpeople"),
  callchat: groupPicture("callchat"),
  chat: ChatDemo,
  thread: ThreadPanelDemo,
  poll: PollStageDemo,
  broadcast: BroadcastDemo,
  presence: PresencePageDemo,
  actions: MessageMenuDemo,
  ai: AiImproveDemo,
  activity: ActivityPageDemo,
  encryption: EncryptionDemo,
  call: CallDemo,
  screenshare: ScreenShareDemo,
  groupcall: GroupCallDemo,
  host: HostControlsDemo,
  history: CallHistoryDemo,
  background: BackgroundDemo,
  reconnect: ReconnectDemo,
  prejoin: PreJoinDemo,
  incoming: IncomingCallDemo,
  incall: InCallToolsDemo,
  noise: NoiseSuppressionDemo,
  wizard: MeetingWizardDemo,
  calendar: CalendarRsvpDemo,
  guest: GuestOtpDemo,
  upload: UploadDemo,
  search: SearchDemo,
  editor: ImageEditorDemo,
  schedule: ScheduleDemo,
  reminder: ReminderDemo,
  personalize: AppearanceStudioDemo,
  status: PresencePageDemo,
  appearance: AppearanceStudioDemo,
  permissions: PermissionsDemo,
} satisfies Record<string, ComponentType>;

/** Real Connect replicas take over where one exists; the rest use the light Connect theme. */
export const DEMOS = { ...DARK_DEMOS, ...REAL_DEMOS } satisfies Record<string, ComponentType>;

export type DemoKey = keyof typeof DEMOS;

/**
 * Where each card-style demo lives in the Connect app. On the capability stage these demos open as
 * a page inside the full desktop app (rail + section list), so they match the real-UI replicas.
 */
/** Full-page demos: the rail only, and the page fills the rest of the window. */
const PAGE = (rail: ShellSpec["rail"]): ShellSpec => ({ rail, pane: { kind: "none" }, fill: true });

const SHELLS: Partial<Record<DemoKey, ShellSpec>> = {
  thread: { rail: "chat", pane: { kind: "none" }, fill: true, tabs: true },
  todos: PAGE("todos"),
  actions: PAGE("chat"),
  poll: PAGE("chat"),
  ai: PAGE("chat"),
  activity: PAGE("activity"),
  presence: PAGE("settings"),
  status: PAGE("settings"),
  personalize: PAGE("settings"),
  appearance: PAGE("settings"),
};

/**
 * Renders a live demo in a box that never changes height while the demo loops:
 * an invisible frozen copy (final, fullest state) reserves the space, the box
 * only ever grows to the tallest height it has shown, and the visible frame
 * stretches to fill it — so nothing around it moves.
 */
export function Demo({ id }: { id: DemoKey }) {
  const inStage = useContext(FillPictures);
  const width = useContext(ScreenWidth);
  // The to-do page has no size of its own, so it always needs the app around it.
  const shell = inStage || id === "todos" ? SHELLS[id] : undefined;
  const C = DEMOS[id];
  const still = useContext(DemoStill);
  const liveRef = useRef<HTMLDivElement>(null);
  const [minH, setMinH] = useState(0);

  useEffect(() => {
    const el = liveRef.current;
    if (still || !el) return;
    const ro = new ResizeObserver(() => {
      const h = el.scrollHeight;
      setMinH((m) => (h > m + 0.5 ? h : m));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [still, id]);

  // The shell has a fixed size, so it needs no sizer copy.
  if (shell)
    return (
      <ConnectShell spec={shell} w={width > DESK_W ? (SHELL_H * width) / DESK_H : undefined}>
        <C />
      </ConnectShell>
    );
  if (still) return <C />;

  return (
    <div className="grid grid-cols-1" style={minH ? { minHeight: minH } : undefined}>
      <DemoStill.Provider value={true}>
        <div aria-hidden inert className="invisible [grid-area:1/1] [&>div]:h-full">
          <C />
        </div>
      </DemoStill.Provider>
      <div ref={liveRef} className="[grid-area:1/1] [&>div]:h-full">
        <C />
      </div>
    </div>
  );
}
