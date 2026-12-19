"use client";

import type { ComponentType, ReactNode } from "react";
import { DESK_H, DESK_W, StageScaler } from "./ConnectStoryScenes";

/** App UI is drawn on a canvas this much larger than the design size, so it reads smaller in the same box. */
export const ZOOM = 1.4;

/** A real-UI picture in a plain Connect window (no title bar). */
function ConnectWindow({ title, flush, children }: { title: string; flush: boolean; children: ReactNode }) {
  return (
    <div
      role="group"
      aria-label={title}
      className={`connect-ui hf-bento-visual flex h-full flex-col justify-center overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-[0_40px_80px_-40px_rgba(15,42,92,0.45),0_2px_6px_-2px_rgba(15,23,42,0.06)] ${flush ? "" : "p-5"}`}
    >
      {children}
    </div>
  );
}

/** `flush` drops the window padding for pictures that draw their own edge-to-edge tab strip. */
export const pic = (title: string, V: ComponentType, heightScale = 1, flush = false) =>
  function RealPicture() {
    return (
      <StageScaler w={DESK_W * ZOOM} h={DESK_H * ZOOM * heightScale} aspect max={2 / ZOOM}>
        <ConnectWindow title={title} flush={flush}>
          <V />
        </ConnectWindow>
      </StageScaler>
    );
  };
