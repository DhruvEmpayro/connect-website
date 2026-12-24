"use client";

import { createContext, useContext, useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { DESK_H, DESK_W, StageScaler } from "./ConnectStoryScenes";

/** App UI is drawn on a canvas this much larger than the design size, so it reads smaller in the same box. */
export const ZOOM = 1.4;

/**
 * Turn on to let pictures fill their window (used by the capability story, where a short screen
 * would otherwise leave the window half empty). Off everywhere else, so other placements keep the
 * smaller ZOOM look.
 */
export const FillPictures = createContext(false);

/** Design width of the app screens. A larger one draws a wider window with more room inside, at the same height. */
export const ScreenWidth = createContext<number>(DESK_W);

/**
 * Fills the window with the picture: a picture shorter than the window is enlarged (never past its
 * design size, i.e. at most ZOOM). The picture gets the window's exact height at that scale, so
 * screens that stretch to fill (h-full) still fill it, and shorter ones are centred.
 */
function FitToWindow({ children }: { children: ReactNode }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);
  const [s, setS] = useState<number | null>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useLayoutEffect(() => {
    const el = boxRef.current;
    const probe = probeRef.current;
    if (!el || !probe) return;
    const measure = () => {
      const bw = el.clientWidth;
      const bh = el.clientHeight;
      if (!bw || !bh) return;
      // Natural height of the picture at the window's width (measured on a hidden copy).
      probe.style.width = `${bw}px`;
      const h0 = probe.offsetHeight;
      const next = h0 ? Math.max(1, Math.min(ZOOM, bh / h0)) : 1;
      setS((cur) => (cur != null && Math.abs(cur - next) < 0.005 ? cur : next));
      setBox((cur) => (cur && cur.w === bw && cur.h === bh ? cur : { w: bw, h: bh }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={boxRef} className="relative min-h-0 flex-1 overflow-hidden">
      <div ref={probeRef} aria-hidden inert className="invisible absolute top-0 left-0">
        {children}
      </div>
      {s != null && box ? (
        <div
          className="absolute top-0 left-0 flex origin-top-left flex-col justify-center"
          style={{ width: box.w / s, height: box.h / s, transform: `scale(${s})` }}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}

/** A real-UI picture in a plain Connect window (no title bar). */
function ConnectWindow({ title, flush, children }: { title: string; flush: boolean; children: ReactNode }) {
  const fill = useContext(FillPictures);
  return (
    <div
      role="group"
      aria-label={title}
      className={`connect-ui hf-bento-visual flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white shadow-[0_40px_80px_-40px_rgba(15,42,92,0.45),0_2px_6px_-2px_rgba(15,23,42,0.06)] ${flush ? "" : "p-5"} ${fill ? "" : "justify-center"}`}
    >
      {fill && !flush ? <FitToWindow>{children}</FitToWindow> : children}
    </div>
  );
}

/** `flush` drops the window padding for pictures that draw their own edge-to-edge tab strip. */
export const pic = (title: string, V: ComponentType, heightScale = 1, flush = false) =>
  function RealPicture() {
    const width = useContext(ScreenWidth);
    // On a wide stage every picture has the stage's shape, however tall its own canvas is.
    const wideStage = useContext(FillPictures) && width > DESK_W;
    return (
      <StageScaler w={width * ZOOM * (wideStage ? heightScale : 1)} h={DESK_H * ZOOM * heightScale} aspect max={2 / ZOOM}>
        <ConnectWindow title={title} flush={flush}>
          <V />
        </ConnectWindow>
      </StageScaler>
    );
  };
