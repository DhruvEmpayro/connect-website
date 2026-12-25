"use client";

import { FEATURE_ACCENT } from "@/config/features";
import type { ComponentType, CSSProperties } from "react";
import type { DemoKey } from "@/components/features/demos";
import { BoardFrame, useStory, type BoardProps } from "../messaging/boardKit";
import { HUB_TIMES, HubScreen, LOOK_TIMES, LookScreen, SEEK_TIMES, SeekScreen } from "./ui/findScreens";
import { GUARD_TIMES, GuardScreen, PASS_TIMES, PassScreen } from "./ui/passScreens";
import { DROP_TIMES, DropScreen, EDIT_TIMES, EditScreen, LOAD_TIMES, LoadScreen, NOTE_TIMES, NoteScreen } from "./ui/sendScreens";

/** The one colour of the whole section. */
const TONE = FEATURE_ACCENT;

const BOARDS: Partial<Record<DemoKey, { Board: ComponentType<BoardProps>; times: readonly number[] }>> = {
  upload: { Board: DropScreen, times: DROP_TIMES },
  filenote: { Board: NoteScreen, times: NOTE_TIMES },
  editor: { Board: EditScreen, times: EDIT_TIMES },
  fileprogress: { Board: LoadScreen, times: LOAD_TIMES },
  filepreview: { Board: LookScreen, times: LOOK_TIMES },
  filespage: { Board: HubScreen, times: HUB_TIMES },
  search: { Board: SeekScreen, times: SEEK_TIMES },
  fileforward: { Board: PassScreen, times: PASS_TIMES },
  encryption: { Board: GuardScreen, times: GUARD_TIMES },
};

/** A file capability shown step by step in the Connect app itself, twice as wide as high. `still`: only its last picture. */
export function FilesBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  return (
    <div className="contents" style={{ "--tone": TONE } as CSSProperties}>
      <BoardFrame>
        <Board step={step} />
      </BoardFrame>
    </div>
  );
}
