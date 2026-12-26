"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, motionValue, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Building2, Check } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { connectLogoUrl } from "@/config/brandLogos";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import type { PlanView } from "@/lib/planData";
import { cn } from "@/lib/utils";
import { BlueprintDrawing } from "./BlueprintDrawing";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Props = { plan: PlanView; price: string; showPricing: boolean };

/** Blueprint paper: a fine grid and a bolder one. */
const PAPER =
  "bg-[#17506a] bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px,100px_100px,20px_20px,20px_20px] text-[#fff]";
const FACE = "absolute inset-0 backface-hidden";
/** Everything open and drawn. */
const DONE = motionValue(1);

/** The Enterprise plan is a folded blueprint. It opens, and then an office draws itself on the paper. */
export function EnterpriseFold(props: Props) {
  const wide = useIsDesktop(1100);
  const reduce = useReducedMotion();
  return wide && !reduce ? <Fold {...props} /> : <Flat {...props} />;
}

const halves = (plan: PlanView) => {
  const items = plan.featureGroups.flatMap((g) => g.items);
  const middle = Math.ceil(items.length / 2);
  return [items.slice(0, middle), items.slice(middle)];
};

function Fold(props: Props) {
  const ref = useRef<HTMLElement>(null);
  const p = usePinnedProgress(ref);
  const [first, second] = halves(props.plan);
  const table = useTransform(p, (v) => {
    const t = 1 - between(v, 0.08, 0.5);
    return t === 0 ? "none" : `perspective(2200px) translateY(${(t * 6).toFixed(2)}%) rotateX(${(t * 52).toFixed(2)}deg) rotateZ(${(t * -20).toFixed(2)}deg) scale(${(1 - t * 0.12).toFixed(4)})`;
  });
  return (
    <section ref={ref} className="relative h-[340svh] bg-zinc-950">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden px-6 pt-20">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_55%,rgba(63,140,181,0.4),transparent)]" />
        <motion.div className="relative grid h-[min(74svh,42rem)] w-full max-w-7xl grid-cols-3 transform-3d" style={{ transform: table }}>
          <Flap p={p} from={0.26} to={0.5} side={1}>
            <Points items={first} p={p} from={0.52} />
          </Flap>
          <div className={cn("flex justify-center px-8 pt-[2%] shadow-[0_70px_120px_-30px_rgba(0,0,0,0.85)]", PAPER)}>
            <Main {...props} />
          </div>
          <Flap p={p} from={0.1} to={0.34} side={-1} cover={props.plan.name}>
            <Points items={second} p={p} from={0.62} />
          </Flap>
          <BlueprintDrawing p={p} from={0.5} to={0.92} />
        </motion.div>
      </div>
    </section>
  );
}

/** A side of the paper. Closed, it lies on the middle with its back up. `side` is 1 on the left, -1 on the right. */
function Flap({ p, from, to, side, cover, children }: { p: MotionValue<number>; from: number; to: number; side: 1 | -1; cover?: string; children: ReactNode }) {
  const transform = useTransform(p, (v) => {
    const closed = 1 - between(v, from, to);
    // The flap with the cover lies on top of the other one, lifted a little so the two never cut through each other.
    return closed === 0 ? "none" : `translateZ(${cover ? (closed * 16).toFixed(1) : 0}px) rotateY(${(side * closed * (cover ? 177 : 179)).toFixed(2)}deg)`;
  });
  // The paper is darker while it stands up, away from the light.
  const shade = useTransform(p, (v) => 0.55 * Math.sin(Math.PI * between(v, from, to)));
  return (
    <motion.div className={cn("relative transform-3d", side === 1 ? "origin-right" : "origin-left")} style={{ transform }}>
      <div className={cn(FACE, "flex justify-center pt-[16%]", PAPER, side === 1 ? "border-r border-dashed border-[#fff]/40" : "border-l border-dashed border-[#fff]/40")}>
        {children}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[#04121a]" style={{ opacity: shade }} />
      </div>
      <div aria-hidden className={cn(FACE, "rotate-y-180 overflow-hidden bg-[#17607f]")}>
        {cover ? <Cover name={cover} /> : null}
      </div>
    </motion.div>
  );
}

/** The front of the folded paper: the Connect logo and the plan. */
const Cover = ({ name }: { name: string }) => (
  <div className="flex h-full flex-col bg-[#fff]">
    <div className="grid min-h-0 flex-1 place-items-center px-9">
      <Image src={connectLogoUrl} alt="" width={900} height={234} className="h-auto w-full" />
    </div>
    <div className="bg-[#17607f] px-9 py-8 text-[#fff]">
      <p className="heading-display flex items-center justify-between text-5xl font-extrabold">
        {name} <Building2 className="h-11 w-11 text-[#8fcbe8]" strokeWidth={1.6} />
      </p>
    </div>
  </div>
);

function Main({ plan, price, showPricing }: Props) {
  return (
    <div className="text-center">
      <Building2 className="mx-auto h-11 w-11 text-[#8fcbe8]" strokeWidth={1.6} aria-hidden />
      <h2 className="heading-display mt-3 text-4xl font-bold sm:text-5xl">{plan.name}</h2>
      {plan.description ? <p className="mx-auto mt-3 max-w-md leading-relaxed text-balance text-[#fff]/85">{plan.description}</p> : null}
      <p className="mt-5">
        {showPricing ? <span className="block text-sm text-[#fff]/75">Starting from</span> : null}
        <span className="heading-display text-5xl font-extrabold">{price}</span>
        {showPricing ? <span className="ml-2 text-[#fff]/80">per user / month</span> : null}
      </p>
      {plan.empdes ? <p className="mt-1 text-sm text-[#fff]/75">{plan.empdes}</p> : null}
      <Link href="/contact" className="focus-ring group mt-6 inline-flex items-center gap-2 rounded-full bg-[#fff] px-8 py-3.5 font-semibold text-[#12222c] transition-colors hover:bg-[#d3e9f5]">
        Contact Sales <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
      </Link>
      {plan.note ? <p className="mx-auto mt-4 max-w-sm text-sm text-balance text-[#fff]/75">{plan.note}</p> : null}
    </div>
  );
}

const Points = ({ items, p = DONE, from = 0 }: { items: string[]; p?: MotionValue<number>; from?: number }) => (
  <ul className="space-y-6 px-6">
    {items.map((item, i) => (
      <Point key={item} item={item} p={p} from={from + i * 0.05} />
    ))}
  </ul>
);

/** The tick is stamped on, and the words follow. */
function Point({ item, p, from }: { item: string; p: MotionValue<number>; from: number }) {
  const opacity = useTransform(p, (v) => between(v, from, from + 0.05));
  const stamp = useTransform(p, (v) => 1 + (1 - between(v, from, from + 0.06)) * 1.6);
  const x = useTransform(p, (v) => (1 - between(v, from, from + 0.1)) * 40);
  return (
    <motion.li className="flex items-center gap-4 text-lg font-semibold" style={{ opacity }}>
      <motion.span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#8fcbe8] text-[#12222c]" style={{ scale: stamp }}>
        <Check className="h-5 w-5" strokeWidth={3} aria-hidden />
      </motion.span>
      <motion.span style={{ x }}>{item}</motion.span>
    </motion.li>
  );
}

const Flat = (props: Props) => (
  <section className="section-shell bg-zinc-950 px-4">
    <div className={cn("mx-auto max-w-3xl rounded-[2rem] px-4 py-12", PAPER)}>
      <Main {...props} />
      <div className="mx-auto mt-10 grid w-fit gap-6 border-t border-dashed border-[#fff]/40 pt-10 sm:grid-cols-2">
        {halves(props.plan).map((items, i) => (
          <Points key={i} items={items} />
        ))}
      </div>
    </div>
  </section>
);
