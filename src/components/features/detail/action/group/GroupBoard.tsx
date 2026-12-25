"use client";

import type { ComponentType, CSSProperties } from "react";
import type { DemoKey } from "@/components/features/demos";
import { cn } from "@/lib/utils";
import { Ic } from "../connect/appKit";
import { EFFECTS_TIMES, EffectsScreen, INVITE_TIMES, InviteScreen, JOIN_TIMES, JoinScreen, THREAD_TIMES, ThreadScreen, WORK_TIMES, WorkScreen } from "../connect/groupScreens";
import { AppFaces, BoardFrame, useStory, type BoardProps } from "../messaging/boardKit";
import { GRID_TIMES, GridScreen, HOST_TIMES, HostScreen, LINK_TIMES, LinkScreen, PRESENT_TIMES, PresentScreen, TURNS_TIMES, TurnsScreen } from "./ui/roomScreens";

type Entry = {
  Board: ComponentType<BoardProps>;
  times: readonly number[];
  /** The capability's own colour, also seen on its small tile. */
  tone: string;
  /** What the visitor is shown, and the step at which each part begins. */
  guide: readonly (readonly [text: string, from: number])[];
};
const BOARDS: Partial<Record<DemoKey, Entry>> = {
  groupcall: { Board: GridScreen, times: GRID_TIMES, tone: "#4a3fb8", guide: [["Everyone in one grid", 0], ["See who is speaking", 3], ["Click to see one bigger", 5]] },
  latejoin: { Board: JoinScreen, times: JOIN_TIMES, tone: "#8a3f9e", guide: [["Press Join in the group", 0], ["Check camera and mic", 3], ["You are in the call", 6]] },
  addpeople: { Board: InviteScreen, times: INVITE_TIMES, tone: "#17607f", guide: [["Press Add people", 0], ["Pick from your company", 2], ["They ring and join", 7]] },
  incall: { Board: TurnsScreen, times: TURNS_TIMES, tone: "#c2416b", guide: [["Raise your hand", 0], ["React without talking", 3], ["See it in the people list", 6]] },
  callchat: { Board: ThreadScreen, times: THREAD_TIMES, tone: "#66701a", guide: [["Share a file in the call", 0], ["Reply while you talk", 2], ["Find it in the group later", 5]] },
  host: { Board: HostScreen, times: HOST_TIMES, tone: "#0f7f86", guide: [["Approve invites", 0], ["Mute a mic", 3], ["Remove someone", 5], ["Hand over host", 8]] },
  screenshare: { Board: PresentScreen, times: PRESENT_TIMES, tone: "#b4560b", guide: [["Everyone sees the screen", 0], ["Press the pencil and draw", 1], ["The team draws too", 4]] },
  background: { Board: EffectsScreen, times: EFFECTS_TIMES, tone: "#12704a", guide: [["Open background effects", 0], ["Blur your room", 3], ["Or pick a picture", 4]] },
  callbar: { Board: WorkScreen, times: WORK_TIMES, tone: "#a03a3a", guide: [["Make the call small", 0], ["Open your files", 3], ["The call goes on below", 5]] },
  reconnect: { Board: LinkScreen, times: LINK_TIMES, tone: "#2f6fd0", guide: [["See a weak connection", 0], ["Connect brings them back", 2], ["Same call, no new invite", 3]] },
};

/** A group call capability shown in the Connect app itself, with what happens now written above it. `still`: only its last picture. */
export function GroupBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times, tone, guide } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  const at = guide.filter(([, from]) => step >= from).length - 1;
  return (
    <div className="contents" style={{ "--tone": tone } as CSSProperties}>
      <BoardFrame ground={`color-mix(in srgb, ${tone} 9%, #fff)`} glow={`color-mix(in srgb, ${tone} 26%, #fff)`} high={790} most={0.82}>
        <div className="absolute inset-x-5 top-4 flex h-[48px] gap-2.5">
          {guide.map(([text], i) => (
            <span key={text} className={cn("flex min-w-0 flex-1 items-center justify-center gap-2.5 rounded-full border-2 px-3 text-[17px] font-semibold transition-colors duration-300", i === at ? "border-(--tone) bg-(--tone) text-[#fff]" : "border-(--tone)/40 bg-[#fff] text-slate-700")}>
              <span className={cn("grid h-7 w-7 shrink-0 place-items-center rounded-full text-[15px] font-bold text-(--tone)", i === at ? "bg-[#fff]" : "bg-(--tone)/15")}>{i < at ? <Ic i="mdi:check-bold" size={16} /> : i + 1}</span>
              <span className="truncate">{text}</span>
            </span>
          ))}
        </div>
        <div className="absolute inset-x-5 top-[78px] bottom-5 overflow-hidden rounded-2xl shadow-[0_24px_50px_-28px_rgba(15,23,42,0.7)] ring-1 ring-slate-300">
          <AppFaces.Provider value={true}>
            <Board step={step} />
          </AppFaces.Provider>
        </div>
      </BoardFrame>
    </div>
  );
}
