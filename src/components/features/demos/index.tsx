"use client";

import { useContext, useEffect, useRef, useState, type ComponentType } from "react";
import { DemoStill } from "./primitives";
import { REAL_DEMOS } from "./real";
import {
  ActivityDemo,
  AiRephraseDemo,
  BroadcastDemo,
  ChatDemo,
  EncryptionDemo,
  MessageActionsDemo,
  PollDemo,
  PresenceDemo,
  ThreadDemo,
} from "./messaging";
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
  AppearanceDemo,
  GeneralSettingsDemo,
  MessagePolicyDemo,
  PermissionsDemo,
  PlatformAccessDemo,
  SecuritySettingsDemo,
  StatusPresetsDemo,
} from "./settings";
import {
  CalendarRsvpDemo,
  GuestOtpDemo,
  ImageEditorDemo,
  MeetingWizardDemo,
  PersonalizeDemo,
  ReminderDemo,
  ScheduleDemo,
  SearchDemo,
  TodoDemo,
  UploadDemo,
} from "./work";

const DARK_DEMOS = {
  chat: ChatDemo,
  thread: ThreadDemo,
  poll: PollDemo,
  broadcast: BroadcastDemo,
  presence: PresenceDemo,
  actions: MessageActionsDemo,
  ai: AiRephraseDemo,
  activity: ActivityDemo,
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
  personalize: PersonalizeDemo,
  status: StatusPresetsDemo,
  appearance: AppearanceDemo,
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
 * Renders a live demo in a box that never changes height while the demo loops:
 * an invisible frozen copy (final, fullest state) reserves the space, the box
 * only ever grows to the tallest height it has shown, and the visible frame
 * stretches to fill it — so nothing around it moves.
 */
export function Demo({ id }: { id: DemoKey }) {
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
