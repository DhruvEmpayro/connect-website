"use client";

import type { ComponentType } from "react";
import type { DemoKey } from "@/components/features/demos";
import { BoardFrame, useStory, type BoardProps } from "./boardKit";
import { ACTIVITY_TIMES, ActivityScreen, CREW_TIMES, CrewScreen, HUNT_TIMES, HuntScreen, LIST_TIMES, ListScreen } from "./screens/orderScreens";
import { AI_TIMES, AiScreen, CAST_TIMES, CastScreen, LATER_TIMES, LaterScreen, POLL_TIMES, PollScreen, WRITE_TIMES, WriteScreen } from "./screens/sendScreens";
import { LIVE_TIMES, LiveScreen, THREAD_TIMES, ThreadScreen, TOOL_TIMES, ToolScreen, VOICE_TIMES, VoiceScreen } from "./screens/talkScreens";

const BOARDS: Partial<Record<DemoKey, { Board: ComponentType<BoardProps>; times: readonly number[] }>> = {
  chat: { Board: LiveScreen, times: LIVE_TIMES },
  voice: { Board: VoiceScreen, times: VOICE_TIMES },
  write: { Board: WriteScreen, times: WRITE_TIMES },
  thread: { Board: ThreadScreen, times: THREAD_TIMES },
  actions: { Board: ToolScreen, times: TOOL_TIMES },
  schedule: { Board: LaterScreen, times: LATER_TIMES },
  poll: { Board: PollScreen, times: POLL_TIMES },
  groupadmin: { Board: CrewScreen, times: CREW_TIMES },
  broadcast: { Board: CastScreen, times: CAST_TIMES },
  ai: { Board: AiScreen, times: AI_TIMES },
  search: { Board: HuntScreen, times: HUNT_TIMES },
  chatlist: { Board: ListScreen, times: LIST_TIMES },
  activity: { Board: ActivityScreen, times: ACTIVITY_TIMES },
};

/** A messaging capability shown in the Connect app itself: its own screen, used step by step. `still`: only its last picture. */
export function MessagingBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  return (
    <BoardFrame most={0.8}>
      <Board step={step} />
    </BoardFrame>
  );
}
