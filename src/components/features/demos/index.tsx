"use client";

import { useContext, useEffect, useRef, useState, type ComponentType } from "react";
import { FillPictures } from "@/components/connect-ui/ConnectWindowPicture";
import { AppearanceStudioDemo } from "./appearance";
import { DemoStill } from "./primitives";
import { ConnectShell, type ShellSpec } from "./shell";
import { REAL_DEMOS } from "./real";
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
  GeneralSettingsDemo,
  MessagePolicyDemo,
  PermissionsDemo,
  PlatformAccessDemo,
  SecuritySettingsDemo,
} from "./settings";
import {
  CalendarRsvpDemo,
  GuestOtpDemo,
  ImageEditorDemo,
  MeetingWizardDemo,
  ReminderDemo,
  ScheduleDemo,
  SearchDemo,
  TodoDemo,
  UploadDemo,
} from "./work";

const DARK_DEMOS = {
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
  todo: TodoDemo,
  reminder: ReminderDemo,
  personalize: AppearanceStudioDemo,
  status: PresencePageDemo,
  appearance: AppearanceStudioDemo,
  permissions: PermissionsDemo,
  policies: MessagePolicyDemo,
  platforms: PlatformAccessDemo,
  securitySettings: SecuritySettingsDemo,
  general: GeneralSettingsDemo,
} satisfies Record<string, ComponentType>;

/** Real Connect replicas take over where one exists; the rest use the light Connect theme. */
export const DEMOS = { ...DARK_DEMOS, ...REAL_DEMOS } satisfies Record<string, ComponentType>;

export type DemoKey = keyof typeof DEMOS;

/**
 * Where each card-style demo lives in the Connect app. On the capability stage these demos open as
 * a page inside the full desktop app (rail + section list), so they match the real-UI replicas.
 */
const CHAT = (active: string): ShellSpec => ({ rail: "chat", pane: { kind: "inbox", active } });
const CALLS = (active: number): ShellSpec => ({ rail: "calls", pane: { kind: "calls", active } });
const MEET = (active: number): ShellSpec => ({ rail: "meetings", pane: { kind: "meetings", active } });
const SET = (active: Extract<ShellSpec["pane"], { kind: "settings" }>["active"]): ShellSpec => ({
  rail: "settings",
  pane: { kind: "settings", active },
});

/** Full-page demos: the rail only, and the page fills the rest of the window. */
const PAGE = (rail: ShellSpec["rail"]): ShellSpec => ({ rail, pane: { kind: "none" }, fill: true });

const SHELLS: Partial<Record<DemoKey, ShellSpec>> = {
  thread: PAGE("chat"),
  actions: PAGE("chat"),
  poll: PAGE("chat"),
  ai: PAGE("chat"),
  activity: PAGE("activity"),
  presence: PAGE("settings"),
  status: PAGE("settings"),
  encryption: CHAT("Rahul Mehta"),
  editor: CHAT("Neha Kapoor"),
  call: CALLS(0),
  prejoin: CALLS(0),
  incoming: CALLS(0),
  noise: CALLS(0),
  background: CALLS(0),
  reconnect: CALLS(0),
  history: CALLS(1),
  incall: MEET(0),
  host: MEET(0),
  guest: MEET(1),
  todo: { rail: "todos", pane: { kind: "todos", active: 0 } },
  personalize: PAGE("settings"),
  appearance: PAGE("settings"),
  policies: SET("policies"),
  securitySettings: SET("security"),
  general: SET("security"),
};

/**
 * Renders a live demo in a box that never changes height while the demo loops:
 * an invisible frozen copy (final, fullest state) reserves the space, the box
 * only ever grows to the tallest height it has shown, and the visible frame
 * stretches to fill it — so nothing around it moves.
 */
export function Demo({ id }: { id: DemoKey }) {
  const inStage = useContext(FillPictures);
  const shell = inStage ? SHELLS[id] : undefined;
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
      <ConnectShell spec={shell}>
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
