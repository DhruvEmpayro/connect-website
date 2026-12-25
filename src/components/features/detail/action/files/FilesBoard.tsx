"use client";

import type { ComponentType, CSSProperties } from "react";
import type { DemoKey } from "@/components/features/demos";
import { BoardFrame, useStory, type BoardProps } from "../messaging/boardKit";
import { HUB_TIMES, HubScreen, LOOK_TIMES, LookScreen, SEEK_TIMES, SeekScreen } from "./ui/findScreens";
import { GUARD_TIMES, GuardScreen, PASS_TIMES, PassScreen } from "./ui/passScreens";
import { DROP_TIMES, DropScreen, EDIT_TIMES, EditScreen, LOAD_TIMES, LoadScreen, NOTE_TIMES, NoteScreen } from "./ui/sendScreens";

/** `tone`: the colour of its tab on the folder. */
const BOARDS: Partial<Record<DemoKey, { Board: ComponentType<BoardProps>; times: readonly number[]; tone: string }>> = {
  upload: { Board: DropScreen, times: DROP_TIMES, tone: "#0b6a6f" },
  filenote: { Board: NoteScreen, times: NOTE_TIMES, tone: "#a8500a" },
  editor: { Board: EditScreen, times: EDIT_TIMES, tone: "#b8433a" },
  fileprogress: { Board: LoadScreen, times: LOAD_TIMES, tone: "#3c4f9e" },
  filepreview: { Board: LookScreen, times: LOOK_TIMES, tone: "#a93a72" },
  filespage: { Board: HubScreen, times: HUB_TIMES, tone: "#17607f" },
  search: { Board: SeekScreen, times: SEEK_TIMES, tone: "#6a45b8" },
  fileforward: { Board: PassScreen, times: PASS_TIMES, tone: "#2c7350" },
  encryption: { Board: GuardScreen, times: GUARD_TIMES, tone: "#1f62b5" },
};

export const fileTone = (id: DemoKey) => BOARDS[id]!.tone;

/** A file capability shown step by step in the Connect app itself, twice as wide as high. `still`: only its last picture. */
export function FilesBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times, tone } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  return (
    <div className="contents" style={{ "--tone": tone } as CSSProperties}>
      <BoardFrame ground={`color-mix(in srgb, ${tone} 10%, #fff)`} glow={`color-mix(in srgb, ${tone} 28%, #fff)`}>
        <Board step={step} />
      </BoardFrame>
    </div>
  );
}
