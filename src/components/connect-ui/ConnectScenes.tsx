"use client";

import { useContext, useEffect, useRef } from "react";
import { animate, useInView, useMotionValue } from "framer-motion";
import { Desktop, DESK_H, StageScaler } from "./ConnectStoryScenes";
import { ScheduledVisual } from "./ScheduledDraftsVisual";
import { DemoStill } from "@/components/features/demos/primitives";
import { pic, ScreenWidth } from "./ConnectWindowPicture";
import { FilesPageVisual } from "./FilesPageVisual";
import { MeetingFlowVisual } from "./MeetingFlowVisual";
import { DirectScreenShareVisual } from "./ScreenShareVisual";
import { RemindersVisual } from "./RemindersVisual";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * The real Empayro Connect desktop app (same replica as empayro.com/chat), held on one "moment"
 * of its story and played through it on a loop: 0 direct message · 1 group & poll ·
 * 2 announcement, pin & thread · 3 meeting · 4 files & links · 5 reminders.
 */
export function DesktopMoment({
  moment,
  playing = true,
  zoom = 1,
  titleBar = true,
  className = "",
}: {
  moment: number;
  playing?: boolean;
  /** Design-canvas multiplier: the box keeps its size, the app UI inside is drawn smaller. */
  zoom?: number;
  titleBar?: boolean;
  className?: string;
}) {
  const width = useContext(ScreenWidth);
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
      <StageScaler w={width * zoom} h={DESK_H * zoom} aspect max={2 / zoom}>
        <Desktop p={p} titleBar={titleBar} />
      </StageScaler>
    </div>
  );
}

/** A real-UI picture (calls, to-dos…) inside a Connect window frame. */
export function BentoPicture({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`connect-ui flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_44px_80px_-44px_rgba(15,42,92,0.55),0_2px_6px_-2px_rgba(15,23,42,0.08)] ${className}`}>
      <div className="hf-bento-visual flex min-h-0 flex-1 flex-col justify-center overflow-hidden p-5">{children}</div>
    </div>
  );
}

const FilesPicture = pic("Files", FilesPageVisual, 1, true);
const MeetingFlowPicture = pic("Schedule meeting", MeetingFlowVisual, 1, true);
const DirectCallPicture = pic("Direct call", DirectScreenShareVisual, 0.86);
const RemindersPicture = pic("Reminders", RemindersVisual, 1, true);

/** Feature-spotlight picture for each tab of the home page spotlight. */
export function SpotlightScene({ id, active = true }: { id: string; active?: boolean }) {
  const width = useContext(ScreenWidth);
  switch (id) {
    case "chat":
      return <DesktopMoment moment={0} playing={active} titleBar={false} />;
    case "groups":
      return <DesktopMoment moment={1} playing={active} titleBar={false} />;
    case "meetings":
      return <MeetingFlowPicture />;
    case "files":
      return (
        <DemoStill.Provider value={!active}>
          <FilesPicture />
        </DemoStill.Provider>
      );
    case "reminders":
      return <RemindersPicture />;
    case "vc":
      return <DirectCallPicture />;
    case "todos":
      return (
        <StageScaler w={width} h={DESK_H} aspect max={2}>
          <BentoPicture className="h-full">
            <ScheduledVisual />
          </BentoPicture>
        </StageScaler>
      );
    default:
      return <DesktopMoment moment={0} playing={active} titleBar={false} />;
  }
}
