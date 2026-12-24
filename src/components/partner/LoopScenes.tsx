"use client";

import type { ReactNode } from "react";
import { motion, type TargetAndTransition, type Transition } from "framer-motion";
import { BadgeIndianRupee, Check, CheckCheck, Headphones, Landmark, Link2, Presentation, Rocket, Store } from "lucide-react";
import { PRODUCTS } from "@/config/about";
import { cn } from "@/lib/utils";
import { ProductTile } from "./ProductTile";

type SceneProps = { on: boolean };

const Frame = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={cn("relative h-[22.5rem] w-full max-w-[37.5rem] overflow-hidden rounded-[1.75rem] border border-[#17607f]/15 bg-[#fffdf8] text-left text-[#12222c] shadow-[0_40px_70px_-40px_rgba(18,34,44,0.7)]", className)}>
    {children}
  </div>
);

/** Waits in `from` until its scene is on, then plays once; it goes back when the scene is left backwards. */
function Play({ on, from, delay = 0, to, transition, className, children }: SceneProps & { from: TargetAndTransition; delay?: number; to?: TargetAndTransition; transition?: Transition; className?: string; children?: ReactNode }) {
  return (
    <motion.div className={className} initial={from} animate={on ? { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, ...to } : from} transition={on ? { type: "spring", stiffness: 240, damping: 20, delay, ...transition } : { duration: 0.2 }}>
      {children}
    </motion.div>
  );
}

const FIELDS = [
  ["Full name", "Asha Mehta"],
  ["Company", "Mehta Consulting"],
  ["Email", "asha@example.com"],
  ["Phone", "+91 90000 00000"],
];

/** The form types itself, then sends. */
export const ApplyScene = ({ on }: SceneProps) => (
  <Frame className="flex flex-col p-6 sm:p-8">
    <p className="text-2xl font-bold">Partner application</p>
    <div className="mt-5 grid flex-1 content-start gap-x-5 gap-y-4 grid-cols-2">
      {FIELDS.map(([label, value], i) => (
        <div key={label} className="min-w-0">
          <p className="text-sm font-semibold text-[#4d5b63]">{label}</p>
          <div className="mt-1.5 flex h-12 items-center rounded-xl border border-[#17607f]/20 bg-[#fff] px-2.5 text-xs font-semibold whitespace-nowrap sm:px-3 sm:text-lg">
            <motion.span className="overflow-hidden border-r-2 border-[#17607f]" initial={{ width: 0 }} animate={{ width: on ? "auto" : 0 }} transition={{ duration: on ? 0.45 : 0.1, delay: on ? 0.3 + i * 0.4 : 0, ease: "linear" }}>
              {value}
            </motion.span>
          </div>
        </div>
      ))}
    </div>
    <div className="relative h-13 overflow-hidden rounded-full bg-[#17607f] text-lg font-bold text-[#fff]">
      <span className="absolute inset-0 grid place-items-center">Submit application</span>
      <Play on={on} from={{ x: "-101%" }} delay={2.1} transition={{ type: "tween", duration: 0.45 }} className="absolute inset-0 flex items-center justify-center gap-2 bg-[#04795a]">
        <Check className="h-6 w-6" strokeWidth={3} /> Application sent
      </Play>
    </div>
  </Frame>
);

/** The stamp comes down, and the link comes out. */
export const ApprovedScene = ({ on }: SceneProps) => (
  <Frame className="p-6 sm:p-8">
    <div className="flex items-center gap-4">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-[#17607f] text-2xl font-bold text-[#fff]">A</span>
      <p className="text-xl leading-tight font-bold sm:text-2xl">
        Asha Mehta
        <span className="block text-base font-medium text-[#4d5b63]">Mehta Consulting</span>
      </p>
    </div>
    <Play on={on} from={{ opacity: 0, scale: 3.4, rotate: 18 }} to={{ rotate: -9 }} delay={0.35} transition={{ type: "tween", duration: 0.28, ease: "easeIn" }} className="mx-auto mt-6 w-fit rounded-xl border-[5px] border-[#04795a] px-4 py-1.5 text-3xl font-black tracking-wider min-[23rem]:px-6 min-[23rem]:text-4xl text-[#04795a] sm:text-5xl">
      APPROVED
    </Play>
    <Play on={on} from={{ opacity: 0, y: 110 }} delay={0.95} className="absolute inset-x-5 bottom-6 flex items-center gap-3 rounded-2xl bg-[#e3f0f7] p-3.5 sm:inset-x-8">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#17607f] text-[#fff]">
        <Link2 className="h-6 w-6" />
      </span>
      <span className="flex-1 leading-tight font-bold sm:text-lg">Your referral link</span>
      <span className="relative overflow-hidden rounded-full bg-[#12222c] px-5 py-2 font-bold text-[#fff]">
        Copied
        <Play on={on} from={{ y: 0 }} to={{ y: "-101%" }} delay={1.8} transition={{ type: "tween", duration: 0.25 }} className="absolute inset-0 grid place-items-center bg-[#17607f]">
          Copy
        </Play>
      </span>
    </Play>
  </Frame>
);

/** You send the link to a business you know, and it answers. */
export const IntroduceScene = ({ on }: SceneProps) => (
  <Frame className="flex flex-col">
    <div className="flex items-center gap-3 border-b border-[#17607f]/15 px-6 py-3.5">
      <span className="grid h-11 w-11 place-items-center rounded-full bg-[#b4532f] text-[#fff]">
        <Store className="h-5 w-5" />
      </span>
      <p className="text-lg font-bold">A business you know</p>
    </div>
    <div className="flex flex-1 flex-col gap-3 bg-[#e3f0f7] px-5 py-4 sm:px-6 sm:text-lg">
      <Play on={on} from={{ opacity: 0, x: 90, scale: 0.7 }} delay={0.3} className="ml-auto origin-right rounded-2xl rounded-br-md bg-[#17607f] px-4 py-2 font-semibold text-[#fff]">
        You should look at EMPAYRO.
      </Play>
      <Play on={on} from={{ opacity: 0, x: 120, rotate: 12 }} delay={0.8} className="ml-auto flex items-center gap-3 rounded-2xl rounded-br-md bg-[#fff] p-3 pr-5 shadow-[0_14px_26px_-18px_rgba(18,34,44,0.7)]">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#17607f] text-[#fff]">
          <Link2 className="h-6 w-6" />
        </span>
        <span className="font-bold">My referral link</span>
        <CheckCheck className="h-5 w-5 text-[#1487c9]" />
      </Play>
      <Play on={on} from={{ opacity: 0, x: -90, scale: 0.7 }} delay={1.6} className="mt-auto mr-auto origin-left rounded-2xl rounded-bl-md bg-[#fff] px-4 py-2 font-semibold">
        Looks useful. Can we see a demo?
      </Play>
    </div>
  </Frame>
);

const JOBS = [
  { icon: Presentation, label: "Demo" },
  { icon: Rocket, label: "Onboarding" },
  { icon: Headphones, label: "Support" },
];

/** The products fly in from all sides and take their places, while the team ticks off its three jobs. */
export const SetupScene = ({ on }: SceneProps) => (
  <Frame className="flex flex-col p-5 sm:p-7">
    <div className="grid flex-1 grid-cols-3 gap-x-4 gap-y-3">
      {PRODUCTS.map((product, i) => (
        <Play key={product.name} on={on} from={{ opacity: 0, x: ((i % 3) - 1) * 260, y: i < 3 ? -220 : 220, scale: 2, rotate: i % 2 ? 120 : -120 }} delay={0.25 + i * 0.13} transition={{ stiffness: 130, damping: 15 }} className="flex flex-col items-center justify-center gap-1.5 text-sm font-bold sm:text-base">
          <ProductTile product={product} className="h-16 w-16 rounded-2xl" />
          {product.name}
        </Play>
      ))}
    </div>
    <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
      {JOBS.map(({ icon: Icon, label }, i) => (
        <div key={label} className="relative overflow-hidden rounded-xl bg-[#e3f0f7] py-3 text-center text-xs font-bold sm:text-base">
          <span className="flex items-center justify-center gap-1.5">
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" /> {label}
          </span>
          <Play on={on} from={{ y: "101%" }} delay={1.3 + i * 0.35} transition={{ type: "tween", duration: 0.3 }} className="absolute inset-0 flex items-center justify-center gap-1.5 bg-[#04795a] text-[#fff]">
            <Check className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={3} /> {label}
          </Play>
        </div>
      ))}
    </div>
  </Frame>
);

const EDGE = Array.from({ length: 9 }, (_, i) => i - 4);

/** A thick coin spins down, and the bank says the money is there. */
export const EarnScene = ({ on }: SceneProps) => (
  <Frame className="bg-[#12222c]! [perspective:900px]">
    <Play on={on} from={{ opacity: 0, y: -260 }} delay={0.2} transition={{ stiffness: 110, damping: 13 }} className="mx-auto mt-7 h-40 w-40 [transform-style:preserve-3d]">
      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" initial={{ rotateY: 0 }} animate={{ rotateY: on ? 1058 : 0 }} transition={{ duration: on ? 2.4 : 0, delay: on ? 0.2 : 0, ease: [0.16, 1, 0.3, 1] }}>
        {EDGE.map((z) => (
          <span key={z} className="absolute inset-0 rounded-full bg-[#b98d00]" style={{ transform: `translateZ(${z * 2.2}px)` }} />
        ))}
        {[0, 180].map((turn) => (
          <span key={turn} className="absolute inset-0 grid place-items-center rounded-full border-8 border-[#ffe27a] bg-[#f2c81f] text-[#171512] [backface-visibility:hidden]" style={{ transform: `rotateY(${turn}deg) translateZ(10px)` }}>
            <BadgeIndianRupee className="h-20 w-20" strokeWidth={1.8} />
          </span>
        ))}
      </motion.div>
    </Play>
    <Play on={on} from={{ opacity: 0, y: 130 }} delay={1} className="absolute inset-x-5 bottom-6 flex items-center gap-4 rounded-2xl bg-[#fffdf8] p-4 sm:inset-x-16">
      <span className="grid h-13 w-13 shrink-0 place-items-center rounded-xl bg-[#04795a] text-[#fff]">
        <Landmark className="h-7 w-7" />
      </span>
      <span className="text-lg leading-tight font-bold sm:text-xl">
        Commission received
        <span className="block text-base font-medium text-[#4d5b63]">By bank transfer</span>
      </span>
    </Play>
  </Frame>
);
