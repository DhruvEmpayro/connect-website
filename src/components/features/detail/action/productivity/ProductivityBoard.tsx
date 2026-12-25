"use client";

import { FEATURE_ACCENT } from "@/config/features";
import type { ComponentType, CSSProperties } from "react";
import type { DemoKey } from "@/components/features/demos";
import { BoardFrame, useStory, type BoardProps } from "../messaging/boardKit";
import { AHEAD_TIMES, AheadBoard } from "./aheadBoard";
import { ALERT_TIMES, AlertBoard, REMIND_TIMES, RemindBoard, SHELF_TIMES, ShelfBoard } from "./reminderBoards";
import { DAY_TIMES, DayBoard, NEAT_TIMES, NeatBoard, SORT_TIMES, SortBoard } from "./todoBoards";

const TONE = FEATURE_ACCENT;
/** These boards show more at once than the other pages' boards, so they are drawn on a larger sheet: 1344 by 840. */
const HIGH = 840;

const BOARDS: Partial<Record<DemoKey, { Board: ComponentType<BoardProps>; times: readonly number[] }>> = {
  reminder: { Board: RemindBoard, times: REMIND_TIMES },
  reminders: { Board: ShelfBoard, times: SHELF_TIMES },
  reminderalert: { Board: AlertBoard, times: ALERT_TIMES },
  todos: { Board: NeatBoard, times: NEAT_TIMES },
  todoreminder: { Board: DayBoard, times: DAY_TIMES },
  todofilter: { Board: SortBoard, times: SORT_TIMES },
  schedule: { Board: AheadBoard, times: AHEAD_TIMES },
};

/** A to-do or reminder capability told in a few big, simple pictures. `still`: only its last picture. */
export function ProductivityBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  return (
    <div className="contents" style={{ "--tone": TONE } as CSSProperties}>
      <BoardFrame high={HIGH}>
        <Board step={step} />
      </BoardFrame>
    </div>
  );
}
