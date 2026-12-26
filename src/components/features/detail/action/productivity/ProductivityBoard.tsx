"use client";

import type { ComponentType } from "react";
import type { DemoKey } from "@/components/features/demos";
import { AppFaces, BoardFrame, useStory, type BoardProps } from "../messaging/boardKit";
import { ALERT_TIMES, AlertScreen, REMIND_TIMES, RemindScreen, SHELF_TIMES, ShelfScreen } from "./ui/reminderScreens";
import { AHEAD_TIMES, AheadScreen, DAY_TIMES, DayScreen, NEAT_TIMES, NeatScreen, SORT_TIMES, SortScreen } from "./ui/todoScreens";

const BOARDS: Partial<Record<DemoKey, { Board: ComponentType<BoardProps>; times: readonly number[] }>> = {
  reminder: { Board: RemindScreen, times: REMIND_TIMES },
  reminders: { Board: ShelfScreen, times: SHELF_TIMES },
  reminderalert: { Board: AlertScreen, times: ALERT_TIMES },
  todos: { Board: NeatScreen, times: NEAT_TIMES },
  todoreminder: { Board: DayScreen, times: DAY_TIMES },
  todofilter: { Board: SortScreen, times: SORT_TIMES },
  schedule: { Board: AheadScreen, times: AHEAD_TIMES },
};

/** A to-do or reminder capability shown in the Connect app itself: its own screen, used step by step. `still`: only its last picture. */
export function ProductivityBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  return (
    <BoardFrame high={760} most={0.8}>
      <AppFaces.Provider value={true}>
        <Board step={step} />
      </AppFaces.Provider>
    </BoardFrame>
  );
}
