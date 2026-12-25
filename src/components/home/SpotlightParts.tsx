"use client";

import { memo } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { Check } from "lucide-react";
import { SpotlightScene } from "@/components/connect-ui/ConnectScenes";
import { clamp, dwellAt, rushAt, turnAt } from "@/components/home/spotlightTimeline";
import type { SpotlightFeature } from "@/config/featureSpotlight";
import { cn } from "@/lib/utils";

/** Degrees between neighbouring screens on the spiral. */
const STEP_DEG = 54;

type PartProps = { feature: SpotlightFeature; index: number; u: MotionValue<number>; accent: string };
/** settled: 1 normally, 0 while the spiral rides to a chosen feature. */
type RideProps = PartProps & { settled: MotionValue<number> };

/** Screens a visitor can use; the others only play. */
export const USABLE: SpotlightFeature["id"][] = ["files"];

/** One app screen on the spiral. It is drawn flat (no transform) while it faces the viewer, so its text stays sharp. */
export const SpiralScreen = memo(function SpiralScreen({
  feature,
  index,
  u,
  ready,
  front,
}: Omit<PartProps, "accent"> & { ready: boolean; front: boolean }) {
  const transform = useTransform(u, (v) => {
    const d = index - turnAt(v);
    const rush = rushAt(v);
    if (Math.abs(d) < 0.001 && rush === 0) return "none";
    const a = (d * STEP_DEG * Math.PI) / 180;
    const len = (k: number, unit: "--w" | "--r") => `calc(var(${unit}) * ${k.toFixed(4)})`;
    return `translateY(${rush * 20}svh) scale(${1 - rush * 0.55}) perspective(1600px) translate3d(${len(Math.sin(a), "--r")}, ${len(d * 0.3, "--w")}, ${len(Math.cos(a) - 1, "--r")}) rotateY(${d * STEP_DEG}deg) rotateZ(${d * -5}deg)`;
  });
  const opacity = useTransform(u, (v) => {
    const away = Math.abs(index - turnAt(v));
    return clamp(1 - away * 0.4) * clamp((1.75 - away) * 3);
  });
  // Its own layer while it moves (no redrawing per frame); a normal, sharp element at rest.
  const willChange = useTransform(transform, (v) => (v === "none" ? "auto" : "transform, opacity"));
  const zIndex = useTransform(u, (v) => 10 - Math.round(Math.abs(index - turnAt(v)) * 2));

  return (
    <motion.div inert={!(front && USABLE.includes(feature.id))} className="pointer-events-auto relative aspect-[560/440] w-(--w) xl:aspect-[720/440] [grid-area:1/1]" style={{ transform, opacity, zIndex, willChange }}>
      {ready ? (
        <div className="absolute inset-0 flex items-center">
          <div className="relative w-full">
            <span aria-hidden className="pointer-events-none absolute inset-x-[6%] top-[12%] -bottom-4 rounded-[24px] bg-slate-900/30 blur-2xl" />
            <SpotlightScene id={feature.id} active={front} />
          </div>
        </div>
      ) : null}
    </motion.div>
  );
});

/** Title and description: tips up into place as its screen arrives, and tips away with it. */
export function FeatureCopy({ feature, index, u, accent }: PartProps) {
  const opacity = useTransform(u, (v) => clamp(1 - Math.abs(index - turnAt(v)) * 2.6) * clamp(1 - rushAt(v) * 4));
  const transform = useTransform(u, (v) => {
    const d = index - turnAt(v);
    return d === 0 ? "none" : `perspective(700px) translateY(${d * 90}px) rotateX(${d * -80}deg)`;
  });

  return (
    <motion.div className="pointer-events-none text-center [grid-area:1/1]" style={{ opacity, transform }}>
      <p className="text-xs font-bold tracking-[0.14em] uppercase" style={{ color: accent }}>
        {String(index + 1).padStart(2, "0")} · {feature.eyebrow}
      </p>
      <h3 className="heading-display mx-auto mt-1 max-w-[22rem] text-2xl leading-[1.12] font-bold text-balance text-navy sm:max-w-none sm:text-4xl">
        {feature.title}
      </h3>
      <p className="mx-auto mt-2 hidden max-w-5xl text-base text-muted lg:block [@media(max-height:800px)]:hidden">{feature.description}</p>
    </motion.div>
  );
}

/** The feature's points. Desktop: they shoot out from behind the screen to both sides. Phone: a short list under it. */
export function FeaturePoints(props: RideProps) {
  return (
    <ul className="pointer-events-none mx-auto grid w-max max-w-full content-center gap-1 [grid-area:1/1] lg:h-full lg:w-full lg:grid-cols-[1fr_var(--w)_1fr] lg:grid-rows-2 lg:gap-x-8 lg:gap-y-0">
      {props.feature.highlights.map((text, j) => (
        <Point key={text} {...props} text={text} j={j} />
      ))}
    </ul>
  );
}

function Point({ index, u, settled, accent, text, j }: RideProps & { text: string; j: number }) {
  const left = j % 2 === 0;
  const side = left ? 1 : -1;
  const shown = (v: number) => {
    const inn = clamp((dwellAt(v, index) - 0.04 - j * 0.17) / 0.2);
    return (1 - (1 - inn) ** 3) * clamp(1 - Math.max(0, turnAt(v) - index) * 4);
  };
  const opacity = useTransform(() => shown(u.get()) * settled.get());
  const transform = useTransform(u, (v) => {
    const away = 1 - shown(v);
    return `perspective(900px) translate3d(${side * away * 14}rem, 0, ${away * -500}px) rotateY(${side * (16 + away * 50)}deg)`;
  });

  return (
    <motion.li
      className={cn(
        "flex items-center gap-2 lg:w-full lg:max-w-60 lg:gap-3 lg:rounded-2xl lg:border lg:border-border lg:bg-white lg:p-4 lg:text-left lg:shadow-[var(--shadow-lift)]",
        left ? "lg:col-start-1 lg:justify-self-end" : "lg:col-start-3 lg:justify-self-start",
        j < 2 ? "lg:row-start-1 lg:mb-6 lg:self-end" : "lg:row-start-2 lg:mt-6 lg:self-start",
      )}
      style={{ opacity, transform }}
    >
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-[#fff] lg:h-7 lg:w-7" style={{ background: accent }}>
        <Check className="h-3 w-3 lg:h-4 lg:w-4" strokeWidth={3} />
      </span>
      <span className="text-[13px] leading-snug font-semibold text-navy lg:text-base">{text}</span>
    </motion.li>
  );
}

/** The feature's colour, glowing behind its screen. */
export function Wash({ index, u, accent }: Omit<PartProps, "feature">) {
  const opacity = useTransform(u, (v) => clamp(1 - Math.abs(index - Math.max(0, turnAt(v)))) * 0.25);
  return (
    <motion.div
      className="absolute inset-0 will-change-[opacity]"
      style={{ opacity, background: `radial-gradient(ellipse 60% 60% at 50% 55%, ${accent}, transparent 72%)` }}
    />
  );
}

/** The feature's name in giant letters, sweeping past behind the spiral. */
export function GiantWord({ feature, index, u, settled, accent }: RideProps) {
  const x = useTransform(() => `${(index - turnAt(u.get())) * 110 - dwellAt(u.get(), index) * 12 * settled.get()}vw`);
  const opacity = useTransform(u, (v) => clamp(1 - rushAt(v) * 2) * 0.13);
  return (
    <motion.span
      className="heading-display absolute inset-x-0 top-1/2 -mt-[0.6em] text-center text-[23vw] leading-[1.2] font-extrabold whitespace-nowrap will-change-transform"
      style={{ x, opacity, color: accent }}
    >
      {feature.label}
    </motion.span>
  );
}
