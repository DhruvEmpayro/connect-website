"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, MonitorPlay } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { FittedDemo } from "./FittedDemo";

type Cap = Story["capabilities"][number];

/** Width to height of each screen. */
const ASPECT = 2;

/** The capabilities one after another, each with its own live screen. Text and screen rise in once as they are reached. */
export function CapabilityList({ caps, accent }: { caps: Cap[]; accent: string }) {
  return (
    <section className="relative overflow-hidden px-6 pt-16 pb-24">
      <div className="text-center">
        <Eyebrow icon={MonitorPlay}>See it in action</Eyebrow>
        <h2 className="heading-display mt-3 text-5xl font-bold text-navy">Every capability, live.</h2>
      </div>
      <div className="mt-14 space-y-28">
        {caps.map((cap) => (
          <Capability key={cap.title} cap={cap} accent={accent} />
        ))}
      </div>
    </section>
  );
}

const rise = (delay: number, y: number) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, delay, ease: EASE },
});

function Capability({ cap, accent }: { cap: Cap; accent: string }) {
  const screen = useRef<HTMLDivElement>(null);
  // Made a little before it is reached, and playing only while it is seen.
  const near = useInView(screen, { margin: "75% 0px", once: true });
  const seen = useInView(screen, { amount: 0.35 });
  return (
    <article>
      <motion.div {...rise(0, 24)} className="mx-auto max-w-4xl text-center">
        <h3 className="heading-display text-3xl font-bold text-navy">{cap.title}</h3>
        <p className="mt-2 text-lg text-pretty text-muted">{cap.text}</p>
        <ul className="mt-3.5 flex flex-wrap justify-center gap-2">
          {cap.bullets.map((bullet) => (
            <li key={bullet} className="flex items-center gap-1.5 rounded-full py-1 pr-3 pl-1 text-[13px] font-semibold text-navy" style={{ background: `${accent}1c` }}>
              <span className="grid h-5 w-5 place-items-center rounded-full text-[#fff]" style={{ background: accent }}>
                <Check aria-hidden className="h-3 w-3" strokeWidth={3} />
              </span>
              {bullet}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* As wide as it can be while the text and the whole screen still fit under the menu together. */}
      <div ref={screen} className="relative mx-auto mt-7 w-[min(100%,80rem,max(44rem,calc((100svh-18rem)*2)))]" style={{ aspectRatio: ASPECT }}>
        <motion.div {...rise(0.12, 48)} className="absolute inset-0 overflow-hidden rounded-3xl border border-line-2 bg-[#fff] shadow-[0_40px_80px_-40px_rgba(31,29,26,0.5)]">
          {near ? <FittedDemo id={cap.demo} still={!seen} aspect={ASPECT} /> : null}
        </motion.div>
      </div>
    </article>
  );
}
