"use client";

import { useCallback, useEffect, useRef } from "react";
import { useAnimationFrame, useInView } from "framer-motion";
import type { StageAct } from "@/components/ui/jumperKit";
import { bodyOf, type Piece, type Pose } from "@/components/ui/jumperBody";
import { moved, sized } from "@/components/ui/jumperProps";
import { createFigureRenderer, VIEW, type FigureRenderer } from "@/components/ui/jumperRenderer";
import { blend, cheerStory, danceStory, idle, jumpStory, sadStory, type Script, type Spot } from "@/components/ui/jumperStory";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Act = {
  kind: "stage" | "jump" | "dance" | "sad" | "cheer";
  script: Script;
  tapAt?: number;
  /** The pose before this act, to start from smoothly. */
  from: Pose | null;
  /** The things around the person, and the middle of their stage in px. */
  scene?: StageAct["scene"];
  middle?: number;
};

/** Seconds in which one act flows into the next. */
const FLOW = 0.3;
/** Seconds of doing nothing much before they try the buttons once more. */
const AGAIN = 9;
/** With a scene the picture is wider, for the things around the person. Whoever walks in or out meets no hard edge. */
const STAGE = { ...VIEW, width: 400 };
const SOFT_EDGE = "linear-gradient(to right, transparent 5%, #000 16%, #000 84%, transparent 95%)";

/**
 * A small 3D person who walks along the bottom edge of its parent box and jumps for the buttons inside `[data-jump]`.
 * Pointing at a button makes them dance under it. Leaving without a click makes them sad, and then they try again.
 * With `stage` they first play a short scene. It is only a picture: it never presses the real link.
 */
export function ButtonJumper({ stage }: { stage?: () => StageAct }) {
  const view = stage ? STAGE : VIEW;
  const floor = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLCanvasElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const renderer = useRef<FigureRenderer | null>(null);
  const spot = useRef<Spot | null>(null);
  const act = useRef<Act | null>(null);
  const pose = useRef<Pose | null>(null);
  /** What stood on the stage when the scene was cut short. It shrinks away. */
  const left = useRef<{ pieces: Piece[]; middle: number } | null>(null);
  const clock = useRef({ time: 0, running: false });
  const ready = useInView(floor, { amount: 0.9 });
  const visible = useInView(floor);
  const reduce = useReducedMotion();

  const draw = useCallback(() => {
    const canvas = figure.current;
    const now = act.current;
    if (!canvas || !shadow.current || !renderer.current || !now || !spot.current) return;
    const { time } = clock.current;
    const over = reduce ? 0 : time - now.script.total;
    const next = over > 0 ? idle(now.script.poseAt(time), over) : now.script.poseAt(time);
    pose.current = now.from ? blend(now.from, next, time / FLOW) : next;
    const { x, lift, hips } = pose.current;
    const { scale } = spot.current;
    // In a scene the picture stands still and the person moves inside it. Otherwise it goes along with them.
    const middle = now.middle ?? x;
    const pieces = now.scene ? [...moved(bodyOf(pose.current), [(x - middle) / scale, lift, 0]), ...now.scene(time)] : bodyOf(pose.current);
    if (left.current && time < FLOW) {
      const away = (left.current.middle - middle) / scale;
      for (const piece of moved(left.current.pieces, [away, 0, 0])) pieces.push(...sized([piece], piece.at, 1 - time / FLOW));
    }
    renderer.current.draw(pieces);
    // Only the walk in from the left fades in; a scene has its soft edge for that.
    const shown = now.from || now.scene ? 1 : Math.min(1, Math.max(0, (time - 0.4) / 0.3));
    canvas.style.opacity = String(shown);
    canvas.style.transform = `translate(${middle.toFixed(1)}px, ${(now.scene ? 0 : -lift * scale).toFixed(1)}px)`;
    const near = 1 - Math.min(0.6, lift / 90);
    // Outside the soft edge there is nobody to throw a shadow.
    shadow.current.style.opacity = String(shown * near * (now.scene ? Math.min(1, Math.max(0, (158 - Math.abs(x - middle) / scale) / 30)) : 1));
    shadow.current.style.transform = `translateX(${(x + hips[0] * 0.5).toFixed(1)}px) scale(${near.toFixed(3)})`;
  }, [reduce]);

  const play = useCallback(
    (kind: Act["kind"], script: Script & { tapAt?: number }) => {
      const old = act.current;
      left.current = old?.scene && old.middle !== undefined ? { pieces: old.scene(clock.current.time), middle: old.middle } : null;
      act.current = { kind, script, tapAt: script.tapAt, from: pose.current };
      clock.current = { time: 0, running: true };
      draw();
    },
    [draw],
  );

  /** Back to the start, waiting for the box to come into view. */
  const reset = useCallback(() => {
    if (!spot.current) return;
    left.current = null;
    const { demo, sales, scale } = spot.current;
    if (stage && !reduce) {
      const { total, poseAt, scene } = stage();
      const middle = sales === null ? demo : (demo + sales) / 2;
      const placed = (time: number) => {
        const now = poseAt(time);
        return { ...now, x: middle + now.x * scale };
      };
      act.current = { kind: "stage", script: { total, poseAt: placed }, from: null, scene, middle };
    } else {
      const script = jumpStory(spot.current);
      act.current = { kind: "jump", script, tapAt: script.tapAt, from: null };
    }
    clock.current = { time: 0, running: false };
    draw();
  }, [draw, reduce, stage]);

  useEffect(() => {
    const box = floor.current?.parentElement;
    const canvas = figure.current;
    const ground = shadow.current;
    if (!box || !canvas || !ground) return;
    const engine = (renderer.current = createFigureRenderer(canvas, view));
    if (!engine) return;
    const measure = () => {
      const area = box.getBoundingClientRect();
      const [demo, sales] = [...box.querySelectorAll("[data-jump] a")].map((link) => link.getBoundingClientRect());
      const stacked = !!demo && !!sales && Math.abs(demo.top - sales.top) > 8;
      if (!demo || stacked) {
        spot.current = act.current = null;
        canvas.style.opacity = ground.style.opacity = "0";
        return;
      }
      const middle = (rect: DOMRect) => rect.left + rect.width / 2 - area.left;
      const room = area.bottom - demo.bottom;
      const scale = Math.min(1.1, Math.max(0.6, room / 160));
      const [wide, high] = [view.width * scale, view.height * scale];
      canvas.style.width = `${wide}px`;
      canvas.style.height = `${high}px`;
      canvas.style.left = `${-wide / 2}px`;
      canvas.style.bottom = `${(3 - view.floor) * scale}px`;
      // Twice the size at least, for smooth edges on every screen.
      const dots = Math.max(2, Math.min(3, window.devicePixelRatio));
      canvas.width = Math.round(wide * dots);
      canvas.height = Math.round(high * dots);
      ground.style.width = `${50 * scale}px`;
      ground.style.left = `${-25 * scale}px`;
      spot.current = { demo: middle(demo), sales: sales ? middle(sales) : null, gap: room / scale, scale };
      reset();
      if (reduce && act.current) {
        clock.current.time = act.current.script.total;
        draw();
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => {
      observer.disconnect();
      engine.dispose();
      renderer.current = null;
    };
  }, [draw, reduce, reset, view]);

  useEffect(() => {
    const links = [...(floor.current?.parentElement?.querySelectorAll<HTMLElement>("[data-jump] a") ?? [])];
    if (reduce || !links.length) return;
    let clicked = false;
    let leaving: ReturnType<typeof setTimeout> | undefined;
    const stop = new AbortController();
    const { signal } = stop;
    links.forEach((link, index) => {
      link.addEventListener("pointerenter", (event) => {
        // A finger does not point first: a tap goes straight to the page.
        if (event.pointerType === "touch" || !spot.current || !pose.current) return;
        clearTimeout(leaving);
        clicked = false;
        const { demo, sales, scale } = spot.current;
        play("dance", danceStory(pose.current.x, index && sales !== null ? sales : demo, scale));
      }, { signal });
      link.addEventListener("click", () => (clicked = true), { signal });
      link.addEventListener("pointerleave", () => {
        clearTimeout(leaving);
        // A short wait, so that moving from one button to the other is not a goodbye.
        leaving = setTimeout(() => {
          if (act.current?.kind !== "dance" || !pose.current) return;
          const { x } = pose.current;
          if (clicked) play("cheer", cheerStory(x));
          else play("sad", sadStory(x));
        }, 140);
      }, { signal });
    });
    return () => {
      clearTimeout(leaving);
      stop.abort();
    };
  }, [play, reduce]);

  useAnimationFrame((_, delta) => {
    const now = clock.current;
    if (reduce || !act.current || !spot.current) return;
    if (!visible) {
      if (now.running) reset();
      return;
    }
    if (ready) now.running = true;
    const { kind, script, tapAt } = act.current;
    if (!now.running) return;
    const before = now.time;
    now.time += Math.min(delta, 50) / 1000;
    if (tapAt !== undefined && before < tapAt && now.time >= tapAt) {
      const link = floor.current?.parentElement?.querySelector("[data-jump] a");
      link?.animate([{ scale: 1 }, { scale: 0.92, offset: 0.3 }, { scale: 1.04, offset: 0.65 }, { scale: 1 }], { duration: 420, easing: "ease-out" });
    }
    draw();
    const waited = now.time - script.total;
    if ((kind === "sad" || kind === "stage" ? waited >= 0 : waited >= AGAIN) && pose.current) play("jump", jumpStory(spot.current, pose.current.x));
  });

  return (
    <div ref={floor} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-24">
      <div ref={shadow} className="absolute -bottom-1 left-0 h-3 rounded-[50%] bg-[radial-gradient(closest-side,rgba(18,48,61,0.45),transparent)]" style={{ opacity: 0 }} />
      <canvas ref={figure} className="absolute left-0 max-w-none" style={{ opacity: 0, maskImage: stage && SOFT_EDGE }} />
    </div>
  );
}
