"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { Desktop, DESK_H, DESK_W, StageScaler } from "./ConnectStoryScenes";
import { CallsVisual, ScheduledVisual } from "./ConnectBento";

/**
 * The real Empayro Connect desktop app (same replica as empayro.com/chat), held on one "moment"
 * of its story and played through it on a loop: 0 direct message · 1 group & poll ·
 * 2 announcement, pin & thread · 3 meeting · 4 files & links · 5 reminders.
 */
export function DesktopMoment({
  moment,
  playing = true,
  className = "",
}: {
  moment: number;
  playing?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const from = moment;
  const to = moment + 0.985;
  const p = useMotionValue(to);

  useEffect(() => {
    if (reduce || !inView || !playing) {
      p.set(to);
      return;
    }
    p.set(from);
    const controls = animate(p, [from, to], {
      duration: 7,
      ease: "linear",
      repeat: Infinity,
      repeatDelay: 2.4,
    });
    return () => controls.stop();
  }, [reduce, inView, playing, from, to, p]);

  return (
    <div ref={ref} className={`connect-ui w-full ${className}`}>
      <StageScaler w={DESK_W} h={DESK_H} aspect max={2}>
        <Desktop p={p} />
      </StageScaler>
    </div>
  );
}

/** A real-UI picture (calls, to-dos…) inside the same Connect desktop window. */
export function BentoPicture({ children, title, className = "" }: { children: React.ReactNode; title?: string; className?: string }) {
  return (
    <div className={`connect-ui flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_44px_80px_-44px_rgba(15,42,92,0.55),0_2px_6px_-2px_rgba(15,23,42,0.08)] ${className}`}>
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-3.5">
        <span className="flex min-w-0 items-center gap-2 text-[12px] font-semibold text-slate-700">
          <img src="https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/1500x390.png" alt="Empayro Connect" className="h-[18px] w-auto shrink-0 select-none" draggable={false} />
          {title ? <span className="truncate font-normal text-slate-400">· {title}</span> : null}
        </span>
        <span className="flex shrink-0 items-center gap-3.5 text-[14px] text-slate-400" aria-hidden>
          <Icon icon="mdi:minus" />
          <Icon icon="mdi:checkbox-blank-outline" className="text-[12px]" />
          <Icon icon="mdi:close" />
        </span>
      </div>
      <div className="hf-bento-visual flex min-h-0 flex-1 flex-col justify-center overflow-hidden p-5">{children}</div>
    </div>
  );
}

/** Feature-spotlight picture for each tab of the home page spotlight. */
export function SpotlightScene({ id, active = true }: { id: string; active?: boolean }) {
  switch (id) {
    case "chat":
      return <DesktopMoment moment={0} playing={active} />;
    case "groups":
      return <DesktopMoment moment={1} playing={active} />;
    case "meetings":
      return <DesktopMoment moment={3} playing={active} />;
    case "files":
      return <DesktopMoment moment={4} playing={active} />;
    case "reminders":
      return <DesktopMoment moment={5} playing={active} />;
    case "vc":
      return (
        <StageScaler w={DESK_W} h={DESK_H} aspect max={2}>
          <BentoPicture title="Web platform call" className="h-full">
            <CallsVisual />
          </BentoPicture>
        </StageScaler>
      );
    case "todos":
      return (
        <StageScaler w={DESK_W} h={DESK_H} aspect max={2}>
          <BentoPicture title="Scheduled & Drafts" className="h-full">
            <ScheduledVisual />
          </BentoPicture>
        </StageScaler>
      );
    default:
      return <DesktopMoment moment={0} playing={active} />;
  }
}
