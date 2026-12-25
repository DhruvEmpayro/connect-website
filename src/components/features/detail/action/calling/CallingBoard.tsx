"use client";

import type { ComponentType } from "react";
import type { DemoKey } from "@/components/features/demos";
import { BoardFrame, useStory, type BoardProps } from "../messaging/boardKit";
import { HISTORY_TIMES, HistoryScreen, PairEffectsScreen, RECONNECT_TIMES, ReconnectScreen } from "../connect/careScreens";
import { EFFECTS_TIMES } from "../connect/groupScreens";
import { CALL_TIMES, DirectCallScreen, INCOMING_TIMES, IncomingScreen, PREJOIN_TIMES, PrejoinScreen } from "../connect/startScreens";
import { ANNOTATE_TIMES, INCALL_TIMES, InCallScreen, NOISE_TIMES, NoiseScreen, ShareScreen } from "../connect/talkScreens";
import { AFTERCALL_TIMES, AfterCallScreen, SMALLCALL_TIMES, SmallCallScreen, SWITCH_TIMES, SwitchScreen } from "../connect/voiceScreens";

const BOARDS: Partial<Record<DemoKey, { Board: ComponentType<BoardProps>; times: readonly number[] }>> = {
  prejoin: { Board: PrejoinScreen, times: PREJOIN_TIMES },
  call: { Board: DirectCallScreen, times: CALL_TIMES },
  incoming: { Board: IncomingScreen, times: INCOMING_TIMES },
  annotate: { Board: ShareScreen, times: ANNOTATE_TIMES },
  incall: { Board: InCallScreen, times: INCALL_TIMES },
  callbar: { Board: SmallCallScreen, times: SMALLCALL_TIMES },
  calldevice: { Board: SwitchScreen, times: SWITCH_TIMES },
  callcard: { Board: AfterCallScreen, times: AFTERCALL_TIMES },
  noise: { Board: NoiseScreen, times: NOISE_TIMES },
  background: { Board: PairEffectsScreen, times: EFFECTS_TIMES },
  reconnect: { Board: ReconnectScreen, times: RECONNECT_TIMES },
  history: { Board: HistoryScreen, times: HISTORY_TIMES },
};

/** A voice or video capability shown in the Connect app itself. `still`: only its last picture. */
export function CallingBoard({ id, playing, still = false }: { id: DemoKey; playing: boolean; still?: boolean }) {
  const { Board, times } = BOARDS[id]!;
  const step = useStory(times, playing, still);
  return (
    <BoardFrame ground="#e8f5ee" glow="#c3e6d3">
      <Board step={step} />
    </BoardFrame>
  );
}
