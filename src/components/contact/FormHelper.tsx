"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, type Ref } from "react";
import { useAnimationFrame, useInView } from "framer-motion";
import { aim, bodyOf, type Pose, type Vec } from "@/components/ui/jumperBody";
import { createFigureRenderer, VIEW, type FigureRenderer } from "@/components/ui/jumperRenderer";
import { blend, cheer, idle, mixVec, MOVES, ramp, REST, script, type Script } from "@/components/ui/jumperStory";
import { climb } from "@/components/ui/jumperTurns";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** `read`: someone is filling in a field, `at` from -1 (left) to 1 (right). `error`: a field needs another look. `sent`: the form is on its way. */
export type HelperCue = { kind: "read"; at: number; /** A letter was typed. */ typed?: boolean } | { kind: "error" } | { kind: "sent" };
export type HelperHandle = { cue: (cue: HelperCue) => void };

const HANG = REST.hands[0];
/** The card's edge lies at the bottom of the picture, so whoever is below it is hidden behind the card. */
const EDGE = { ...VIEW, floor: 3 };
/** The envelope opens first. */
const WAIT_MS = 2300;
const FLOW = 0.25;

/** Bends over the edge to look at the field in use. */
const reading = (at: number, nod = 0): Partial<Pose> & { x: number } => ({
  x: 0,
  yaw: 0.3 * at,
  hips: [0, -3, -5],
  chest: [0.42 + 0.03 * nod, 0.2 * at, 0],
  head: [0.62 + 0.09 * nod, 0.5 * at, 0.05 * at],
  hands: [[1, -27, 14], [1, -27, 14]],
  mood: 0.4,
  lids: 0.3,
});
const read = (at: number, typed: boolean): Script => script([{ time: 0.28, pose: (k) => reading(at, typed ? Math.sin(Math.PI * k) : 0) }], reading(at));

/** Scratches the head, then looks at the field again. */
const puzzled = (at: number): Script => {
  const body = { yaw: 0.25, hips: [0, 0, 0] as Vec, chest: [0.04, 0, 0] as Vec };
  return script(
    [{
      time: 2.3,
      pose: (k) => {
        const e = ramp(k, 0, 0.14) - ramp(k, 0.88, 1);
        const rub = Math.sin(k * 46) * 2.4;
        return { x: 0, ...body, head: [0.12, -0.15, 0.2 * e], hands: [mixVec(HANG, [-5, -9, 15], e), mixVec(HANG, aim(body, 1, [19 + rub * 0.4, 94 + rub, 3]), e)], mood: -0.45 };
      },
    }],
    reading(at),
  );
};

const BEATS = 8;
const party = (): Script =>
  script([cheer(0), { time: BEATS / 2.2, pose: (k) => ({ x: 0, yaw: 0, mood: 1, ...MOVES[0](k * BEATS) }) }, cheer(0)], { x: 0, yaw: -0.15, mood: 0.8 });

/**
 * The small 3D person on top of the contact form. They look at the field in use, scratch their head at an error,
 * and cheer when the form is sent. Only a picture: the form itself says all of this in words.
 */
export function FormHelper({ ref }: { ref: Ref<HelperHandle> }) {
  const figure = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<FigureRenderer | null>(null);
  const now = useRef<{ kind: "climb" | HelperCue["kind"]; script: Script; from: Pose | null; time: number } | null>(null);
  const pose = useRef<Pose | null>(null);
  const next = useRef<HelperCue | null>(null);
  const at = useRef(0);
  const visible = useInView(figure);
  const reduce = useReducedMotion();

  const draw = useCallback(() => {
    if (!now.current || !renderer.current) return;
    const { kind, script: act, from, time } = now.current;
    const over = reduce ? 0 : time - act.total;
    // Small gestures only while nobody is filling in the form.
    const next = over > 0 ? idle(act.poseAt(time), over, kind === "climb" || kind === "sent") : act.poseAt(time);
    pose.current = from ? blend(from, next, time / FLOW) : next;
    renderer.current.draw(bodyOf(pose.current).map((piece) => ({ ...piece, at: [piece.at[0], piece.at[1] + pose.current!.lift, piece.at[2]] as Vec })));
  }, [reduce]);

  const play = useCallback(
    (kind: "climb" | HelperCue["kind"], act: Script) => {
      // With less motion only the last picture of each act is shown.
      now.current = { kind, script: act, from: pose.current, time: reduce ? act.total : 0 };
      draw();
    },
    [draw, reduce],
  );

  const follow = useCallback(
    (cue: HelperCue) => {
      if (cue.kind === "read") play("read", read(cue.at, !!cue.typed));
      else if (cue.kind === "error") play("error", puzzled(at.current));
      else play("sent", party());
    },
    [play],
  );

  useImperativeHandle(ref, () => ({
    cue(cue) {
      if (cue.kind === "read") at.current = cue.at;
      const current = now.current;
      const busy = !!current && current.time < current.script.total;
      if (!current || (current.kind === "climb" && busy)) {
        // First up on the card, then to work.
        next.current = cue;
        if (!current && renderer.current) play("climb", climb());
        return;
      }
      // Typing goes on during a nod, a scratch or a cheer; only something more important cuts in.
      if (cue.kind === "read" && busy && (current.kind !== "read" || cue.typed)) return;
      follow(cue);
    },
  }), [follow, play]);

  useEffect(() => {
    const canvas = figure.current;
    if (!canvas) return;
    const engine = (renderer.current = createFigureRenderer(canvas, EDGE));
    if (!engine) return;
    const size = () => {
      canvas.width = canvas.height = Math.round(canvas.clientWidth * Math.max(2, Math.min(3, window.devicePixelRatio)));
      draw();
    };
    const observer = new ResizeObserver(size);
    observer.observe(canvas);
    const wait = setTimeout(() => now.current || play("climb", climb()), reduce ? 0 : WAIT_MS);
    return () => {
      clearTimeout(wait);
      observer.disconnect();
      engine.dispose();
      renderer.current = null;
    };
  }, [draw, play, reduce]);

  useAnimationFrame((_, delta) => {
    const current = now.current;
    if (!current || !visible || reduce) return;
    current.time += Math.min(delta, 50) / 1000;
    draw();
    if (current.kind === "climb" && next.current && current.time > 0.9) {
      follow(next.current);
      next.current = null;
    }
  });

  return <canvas ref={figure} aria-hidden className="pointer-events-none absolute right-[4%] bottom-full -mb-0.5 aspect-square w-[5.5rem] sm:right-[7%] sm:w-28" />;
}
