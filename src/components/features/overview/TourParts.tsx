"use client";

import { memo, type ReactNode } from "react";
import Link from "next/link";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { ConnectShell } from "@/components/features/demos/shell";
import type { TourPage } from "@/components/features/overview/tourPages";
import { between, closeAt, isLeaving, isOnStage, openAt, shownAt } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";

type PartProps = { page: TourPage; index: number; u: MotionValue<number> };

/** From one dock icon to the next, in rem. */
export const DOCK_STEP = 8.25;
/** A feature's logo colour with a little light falling on it from above, as on an app icon. */
const tileOf = (colour: string) => `linear-gradient(160deg, rgba(255,255,255,0.2), rgba(255,255,255,0) 60%), ${colour}`;

/** Where screen i sits: 1 is off to the right, 0 in the middle, -1 off to the left. */
const offsetOf = (v: number, index: number) => 1 - between(openAt(v, index), 0, 1) - between(closeAt(v, index), 0, 1);

/** The screens pass by one after another: each slides in from the right, rests, and leaves to the left. */
export const LaunchedScreen = memo(function LaunchedScreen({ page, index, u, ready, open }: PartProps & { ready: boolean; open: boolean }) {
  const { spec, View } = page;

  const transform = useTransform(u, (v) => {
    // Out of sight and outside the section, so its demo is paused.
    if (!isOnStage(v, index)) return "translateY(300svh)";
    const offset = offsetOf(v, index);
    if (offset === 0) return "none";
    return `translateX(calc(${offset.toFixed(4)} * (50vw + var(--w) / 2 + 3rem))) scale(${(1 - Math.abs(offset) * 0.14).toFixed(4)})`;
  });
  const opacity = useTransform(u, (v) => 1 - Math.abs(offsetOf(v, index)) * 0.6);

  return (
    <motion.div inert={!open} className="absolute inset-0" style={{ transform, opacity }}>
      {ready ? (
        <ConnectShell spec={spec} w={960} max={2}>
          <View />
        </ConnectShell>
      ) : null}
    </motion.div>
  );
});

/** The feature's name, promise and description above its screen; it follows its screen in from the right and out to the left. */
export function LaunchedText({ page, index, u }: PartProps) {
  const opacity = useTransform(u, (v) => shownAt(v, index, 0.16));
  const transform = useTransform(u, (v) => {
    const away = 1 - shownAt(v, index, 0.16);
    return away === 0 ? "none" : `translateX(${(isLeaving(v, index) ? -away : away) * 6}rem)`;
  });
  return (
    <motion.div className="pointer-events-none text-center [grid-area:1/1]" style={{ opacity, transform }}>
      <p className="text-xs font-bold tracking-[0.16em] uppercase" style={{ color: page.deep }}>
        {String(index + 1).padStart(2, "0")} · {page.title}
      </p>
      <h3 className="heading-display mt-1.5 text-4xl leading-[1.1] font-bold text-navy xl:text-5xl [@media(max-height:800px)]:text-4xl">{page.story.headline.join(" ")}</h3>
      <p className="mt-2.5 hidden text-base text-muted [@media(min-width:1536px)_and_(min-height:1000px)]:block">{page.story.lead}</p>
    </motion.div>
  );
}

/** Two points on each side, at different heights and depths, and the way into the feature's own page. */
const SPOTS = [
  "right-full bottom-[62%] mr-4",
  "left-full bottom-[70%] ml-4",
  "right-full bottom-[26%] mr-8",
  "left-full bottom-[42%] ml-8",
];

export function LaunchedPoints({ page, index, u, open }: PartProps & { open: boolean }) {
  const { slug, title, story, deep } = page;
  return (
    <div className={cn("pointer-events-none absolute inset-0", !open && "invisible")}>
      <ul>
        {story.capabilities.slice(0, 4).map((capability, j) => (
          <Pop key={capability.title} as="li" index={index} u={u} order={j} className={cn("flex w-max max-w-[min(15rem,calc(50vw-var(--w)/2-3rem))] items-center gap-3 rounded-2xl bg-[#fff] px-4 py-3.5 text-sm font-semibold text-navy shadow-[0_24px_50px_-26px_rgba(31,29,26,0.55)] ring-1 ring-border xl:text-base", SPOTS[j])}>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[#fff]" style={{ background: deep }}>
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            {capability.title}
          </Pop>
        ))}
      </ul>
      <Pop index={index} u={u} order={4} className="bottom-[10%] left-full ml-4">
        <Link href={`/features/${slug}`} className="group focus-ring pointer-events-auto inline-flex h-12 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold whitespace-nowrap text-[#fff] shadow-[0_24px_50px_-26px_rgba(31,29,26,0.6)] transition-transform hover:-translate-y-0.5" aria-label={`Explore ${title}`}>
          Explore <span className="hidden min-[1700px]:inline">{title}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </Pop>
    </div>
  );
}

/** Slides out from behind the screen's edge. */
function Pop({ as = "div", index, u, order, className, children }: { as?: "div" | "li"; index: number; u: MotionValue<number>; order: number; className: string; children: ReactNode }) {
  const from = 0.36 + order * 0.04;
  const side = order % 2 === 0 && order < 4 ? 1 : -1;
  const opacity = useTransform(u, (v) => Math.min(1, shownAt(v, index, from) * 2));
  const transform = useTransform(u, (v) => {
    const shown = shownAt(v, index, from);
    const away = 1 - shown;
    return away === 0 ? "none" : `translateX(${side * away * 6}rem) scale(${0.92 + shown * 0.08})`;
  });
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <Tag className={cn("absolute", className)} style={{ opacity, transform }}>
      {children}
    </Tag>
  );
}

/** One feature in the dock. In the opening row the icons tumble up into line one after another. */
export function DockIcon({ page, index, current, arrive, onClick }: { page: TourPage; index: number; current: number; arrive: MotionValue<number>; onClick: () => void }) {
  const { icon: Icon, title, tile } = page;
  const on = index === current;
  const transform = useTransform(arrive, (v) => {
    const away = 1 - between(v, 0.3 + index * 0.05, 0.7 + index * 0.05);
    return away === 0 ? "none" : `translateY(${away * 45}svh) rotate(${away * (index % 2 ? 220 : -220)}deg) scale(${1 - away * 0.5})`;
  });
  return (
    <motion.button type="button" onClick={onClick} aria-current={on ? "step" : undefined} className="group focus-ring relative w-[7.75rem] cursor-pointer rounded-2xl py-1.5 text-center" style={{ transform }}>
      <span
        className={cn("mx-auto grid h-9 w-9 place-items-center rounded-[11px] text-[#fff] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition duration-300 group-hover:-translate-y-1 group-hover:scale-110", on && "scale-110")}
        style={{ background: tileOf(tile) }}
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className={cn("mt-1.5 block text-xs leading-none font-semibold whitespace-nowrap text-navy transition-opacity duration-300", current >= 0 && !on && "opacity-75")}>{title}</span>
    </motion.button>
  );
}
