"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { useAnimationFrame, useInView } from "framer-motion";
import { bodyOf, type Pose } from "@/components/ui/jumperBody";
import { moved } from "@/components/ui/jumperProps";
import { createFigureRenderer, VIEW, type FigureRenderer, type View } from "@/components/ui/jumperRenderer";
import { blend, idle } from "@/components/ui/jumperStory";
import type { Turn } from "@/components/ui/jumperTurns";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export type PerformerHandle = {
  play: (turn: Turn) => void;
  /** Where the person is, in figure units from the middle; null before they came. */
  x: () => number | null;
  /** From a place on the screen, in px, to figure units from the middle. */
  toUnits: (px: number) => number;
};

/** The feet stand on the lower edge of the picture, so whoever is lower is hidden behind it. */
export const EDGE: View = { ...VIEW, floor: 3 };
const FLOW = 0.25;

/**
 * The small 3D person, standing on something. The picture is as large as `className` makes it; its height shows `view.height`.
 * `first` is played after `delay` ms. A turn waits while nobody can see it, and with less motion only its last picture is shown.
 */
export function Performer({ ref, first, view = EDGE, delay = 0, className }: { ref?: Ref<PerformerHandle>; first?: (stage: PerformerHandle) => Turn; view?: View; delay?: number; className?: string }) {
  const figure = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<FigureRenderer | null>(null);
  const now = useRef<{ turn: Turn; from: Pose | null; time: number } | null>(null);
  const pose = useRef<Pose | null>(null);
  /** Asked for before the person was there. */
  const early = useRef<Turn | null>(null);
  const visible = useInView(figure);
  const reduce = useReducedMotion();

  const draw = useCallback(() => {
    if (!now.current || !renderer.current) return;
    const { turn, from, time } = now.current;
    const over = reduce ? 0 : time - turn.total;
    const next = over > 0 ? idle(turn.poseAt(time), over) : turn.poseAt(time);
    pose.current = from ? blend(from, next, time / FLOW) : next;
    renderer.current.draw([...moved(bodyOf(pose.current), [pose.current.x, pose.current.lift, 0]), ...(turn.scene?.(time) ?? [])]);
  }, [reduce]);

  const play = useCallback(
    (turn: Turn) => {
      if (!renderer.current) {
        early.current = turn;
        return;
      }
      now.current = { turn, from: pose.current, time: reduce ? turn.total : 0 };
      draw();
    },
    [draw, reduce],
  );

  const handle = useCallback(
    (): PerformerHandle => ({
      play,
      x: () => pose.current?.x ?? null,
      toUnits(px) {
        const area = figure.current?.getBoundingClientRect();
        return area?.height ? ((px - area.left - area.width / 2) / area.height) * view.height : 0;
      },
    }),
    [play, view],
  );
  useImperativeHandle(ref, handle, [handle]);

  useEffect(() => {
    const canvas = figure.current;
    if (!canvas) return;
    let observer: ResizeObserver | undefined;
    const come = setTimeout(() => {
      // Hidden on this screen: nothing to draw.
      if (!canvas.clientHeight) return;
      const room = { ...view };
      renderer.current = createFigureRenderer(canvas, room);
      if (!renderer.current) return;
      const size = () => {
        const dots = Math.max(2, Math.min(3, window.devicePixelRatio));
        canvas.width = Math.round(canvas.clientWidth * dots);
        canvas.height = Math.round(canvas.clientHeight * dots);
        room.width = (view.height * canvas.clientWidth) / Math.max(1, canvas.clientHeight);
        draw();
      };
      observer = new ResizeObserver(size);
      observer.observe(canvas);
      size();
      const turn = early.current ?? first?.(handle());
      early.current = null;
      if (turn) play(turn);
    }, delay);
    return () => {
      clearTimeout(come);
      observer?.disconnect();
      renderer.current?.dispose();
      renderer.current = null;
      // A browser keeps only a few of these pictures alive, and this one can come and go often.
      if (!canvas.isConnected) canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [delay, draw, first, handle, play, view]);

  useAnimationFrame((_, delta) => {
    const current = now.current;
    if (!current || !visible || reduce) return;
    current.time += Math.min(delta, 50) / 1000;
    draw();
  });

  return <canvas ref={figure} aria-hidden className={cn("pointer-events-none absolute", className)} />;
}
