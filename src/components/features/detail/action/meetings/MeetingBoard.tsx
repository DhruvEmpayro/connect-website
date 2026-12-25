"use client";

import type { ComponentType } from "react";
import type { DemoKey } from "@/components/features/demos";
import { BoardFrame, useStory, type BoardProps } from "../messaging/boardKit";
import { CHANGE_TIMES, ChangeScreen, PAST_TIMES, PastScreen } from "./screens/afterScreens";
import { ALERT_TIMES, AlertScreen, GUEST_TIMES, GuestScreen, LIVE_TIMES, LiveScreen, TIME_TIMES, TimeScreen, TOOLS_TIMES, ToolsScreen } from "./screens/liveScreens";
import { CALENDAR_TIMES, CalendarScreen, FIND_TIMES, FindScreen, PLAN_TIMES, PlanScreen } from "./screens/planScreens";

const BOARDS: Partial<Record<DemoKey, { Board: ComponentType<BoardProps>; times: readonly number[] }>> = {
  wizard: { Board: PlanScreen, times: PLAN_TIMES },
  calendar: { Board: CalendarScreen, times: CALENDAR_TIMES },
  meetingfind: { Board: FindScreen, times: FIND_TIMES },
  meetingalert: { Board: AlertScreen, times: ALERT_TIMES },
  meetinglive: { Board: LiveScreen, times: LIVE_TIMES },
  guest: { Board: GuestScreen, times: GUEST_TIMES },
  screenshare: { Board: ToolsScreen, times: TOOLS_TIMES },
  meetingtime: { Board: TimeScreen, times: TIME_TIMES },
  meetinghost: { Board: ChangeScreen, times: CHANGE_TIMES },
  meetingchat: { Board: PastScreen, times: PAST_TIMES },
};

/** A meetings capability shown in the app itself. `still`: only its last picture. */
export function MeetingBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  return (
    <BoardFrame ground="#f5edfb" glow="#e2c9f4">
      <Board step={step} />
    </BoardFrame>
  );
}
