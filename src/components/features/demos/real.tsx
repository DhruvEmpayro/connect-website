"use client";

import { useContext, type ComponentType, type ReactNode } from "react";
import { Icon } from "@iconify/react";
import {
  ActivityVisual,
  AdminVisual,
  AppsVisual,
  BroadcastVisual,
  CallsVisual,
  MeetingsVisual,
  PollVisual,
  ScheduledVisual,
  SearchVisual,
  ThreadsVisual,
} from "@/components/connect-ui/ConnectBento";
import { DesktopMoment } from "@/components/connect-ui/ConnectScenes";
import { DESK_H, DESK_W, StageScaler } from "@/components/connect-ui/ConnectStoryScenes";
import { DemoStill } from "./primitives";

/**
 * Feature demos that use the real Empayro Connect replicas (the same screens as empayro.com/chat):
 * the desktop app playing one moment of its story, or a real-UI picture in a Connect window.
 */

/** A real-UI picture inside the Connect desktop window. */
function ConnectWindow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="connect-ui flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-[0_40px_80px_-40px_rgba(15,42,92,0.45),0_2px_6px_-2px_rgba(15,23,42,0.06)]">
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-3.5">
        <span className="flex min-w-0 items-center gap-2 text-[12px] font-semibold text-slate-700">
          <img src="https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/1500x390.png" alt="Empayro Connect" className="h-[18px] w-auto shrink-0 select-none" draggable={false} />
          <span className="truncate font-normal text-slate-400">· {title}</span>
        </span>
        <span className="flex shrink-0 items-center gap-3.5 text-[14px] text-slate-400" aria-hidden>
          <Icon icon="mdi:minus" />
          <Icon icon="mdi:checkbox-blank-outline" className="text-[12px]" />
          <Icon icon="mdi:close" />
        </span>
      </div>
      <div className="hf-bento-visual flex min-h-0 flex-1 flex-col justify-center overflow-hidden p-5">{children}</div>
    </div>
  );
}

function Desk({ moment }: { moment: number }) {
  const still = useContext(DemoStill);
  return <DesktopMoment moment={moment} playing={!still} />;
}

const pic = (title: string, V: ComponentType) =>
  function RealPicture() {
    return (
      <StageScaler w={DESK_W} h={DESK_H} aspect max={2}>
        <ConnectWindow title={title}>
          <V />
        </ConnectWindow>
      </StageScaler>
    );
  };

export const REAL_DEMOS = {
  chat: () => <Desk moment={0} />,
  wizard: () => <Desk moment={3} />,
  upload: () => <Desk moment={4} />,
  reminder: () => <Desk moment={5} />,
  thread: pic("Threads", ThreadsVisual),
  poll: pic("Web platform · Poll", PollVisual),
  broadcast: pic("Broadcast", BroadcastVisual),
  activity: pic("Activity", ActivityVisual),
  screenshare: pic("Web platform call", CallsVisual),
  groupcall: pic("Web platform call", CallsVisual),
  calendar: pic("Meetings", MeetingsVisual),
  search: pic("Search", SearchVisual),
  schedule: pic("Scheduled & Drafts", ScheduledVisual),
  permissions: pic("Settings · Admin", AdminVisual),
  platforms: pic("Desktop · Web · Mobile", AppsVisual),
} satisfies Record<string, ComponentType>;
