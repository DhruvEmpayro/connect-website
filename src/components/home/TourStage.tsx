"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { cameraTransform, clamp, deckAt, shotAt, STOPS, TOTAL, zoomAt, type Rect, type Stage } from "@/components/home/tourCamera";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";

/**
 * Pinned scroll story: a tilted 3D deck of tiles fans out into a wall, the camera flies from tile to
 * tile, then pulls back to show the whole wall. The wall has a fixed design size: wide like the screen, or two columns on phones.
 */
/**
 * On larger screens tiles are laid out at 1.5× with CSS zoom, the biggest the camera ever shows them.
 * The camera then only ever scales down, so text is never stretched and stays crisp.
 */
const TILE_ZOOM = 1.5;

export function TourStage({ heading, tiles }: { heading: ReactNode; tiles: { title: string; wideClass: string; node: ReactNode }[] }) {
  const ref = useRef<HTMLElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const wide = useIsDesktop(768);
  const zoom = wide ? TILE_ZOOM : 1;
  const [stage, setStage] = useState<Stage | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const u = useTransform(eased, (v) => v * TOTAL);

  // Layout sizes ignore transforms, so this stays correct wherever the camera is.
  useLayoutEffect(() => {
    const view = viewRef.current;
    const wall = wallRef.current;
    if (!view || !wall) return;
    const measure = () =>
      setStage({
        vw: view.clientWidth,
        vh: view.clientHeight,
        wall: { w: wall.offsetWidth, h: wall.offsetHeight },
        tiles: Array.from(wall.children, (el) => {
          const t = el as HTMLElement;
          return { x: t.offsetLeft, y: t.offsetTop, w: t.offsetWidth, h: t.offsetHeight };
        }),
      });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(view);
    ro.observe(wall);
    return () => ro.disconnect();
  }, [wide]);

  const [stop, setStop] = useState(0);
  useMotionValueEvent(u, "change", (v) => setStop(Math.round(shotAt(v))));
  const touring = stop > 0 && stop <= STOPS;

  const camera = useTransform(u, (v) => (stage ? cameraTransform(v, stage) : "none"));
  // Its own layer in flight; redrawn sharp at the new size whenever the camera stops.
  const willChange = useTransform(u, (v) => (deckAt(v) === 0 && Number.isInteger(shotAt(v)) ? "auto" : "transform"));
  const transformStyle = useTransform(u, (v) => (deckAt(v) === 0 ? "flat" : "preserve-3d"));
  const headingOpacity = useTransform(u, (v) => 1 - clamp(zoomAt(shotAt(v)) * 2.5));
  const headingY = useTransform(u, (v) => zoomAt(shotAt(v)) * -120);

  return (
    <section ref={ref} className="relative" style={{ height: `${100 + TOTAL * 68}svh` }}>
      <div ref={viewRef} className="sticky top-0 h-svh overflow-hidden [perspective:1800px]">
        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[5.75rem] z-10 px-4 text-center sm:top-[7rem]"
          style={{ opacity: headingOpacity, y: headingY }}
        >
          {heading}
        </motion.div>

        <motion.div
          ref={wallRef}
          className={cn(
            "connect-ui lw-grid absolute top-0 left-0 grid origin-top-left",
            wide ? "w-[3000px] grid-cols-[960px_repeat(6,minmax(0,1fr))] gap-[30px]" : "w-[704px] grid-cols-2 gap-5",
          )}
          style={{ transform: camera, willChange, transformStyle, visibility: stage ? "visible" : "hidden" }}
        >
          {tiles.map((t, i) => (
            <WallTile key={t.title} index={i} u={u} rect={stage?.tiles[i]} wall={stage?.wall} zoom={zoom} className={wide ? t.wideClass : undefined}>
              {t.node}
            </WallTile>
          ))}
        </motion.div>

        <div
          aria-hidden
          className={cn(
            "absolute inset-x-0 bottom-6 z-10 mx-auto flex w-52 gap-1.5 transition-opacity duration-300 sm:w-72",
            !touring && "opacity-0",
          )}
        >
          {tiles.map((t, i) => (
            <span key={t.title} className={cn("h-1.5 flex-1 rounded-full transition-colors duration-500", i < stop ? "bg-orange-500" : "bg-zinc-300")} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WallTile({
  index,
  u,
  rect,
  wall,
  zoom,
  className,
  children,
}: {
  index: number;
  u: MotionValue<number>;
  rect?: Rect;
  wall?: Stage["wall"];
  zoom: number;
  className?: string;
  children: ReactNode;
}) {
  // In the deck every tile sits at the wall's centre, stacked towards the viewer.
  const transform = useTransform(u, (v) => {
    const deck = deckAt(v);
    if (!rect || !wall || deck === 0) return "none";
    const dx = (wall.w / 2 - rect.x - rect.w / 2) * deck;
    const dy = (wall.h / 2 - rect.y - rect.h / 2) * deck;
    return `translate3d(${dx}px, ${dy}px, ${((STOPS - 1) / 2 - index) * 120 * zoom * deck}px) rotateZ(${(index - 2.5) * 5 * deck}deg)`;
  });
  // The tile in focus stays bright while the others step back.
  const opacity = useTransform(u, (v) => {
    const shot = shotAt(v);
    return 1 - 0.75 * clamp(zoomAt(shot) - clamp(1 - Math.abs(shot - index - 1)));
  });

  return (
    <motion.div className={cn("grid", className)} style={{ transform, opacity }}>
      <div className="grid" style={{ zoom }}>
        {children}
      </div>
    </motion.div>
  );
}
