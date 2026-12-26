"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { CircleCheckBig, Eye, FileText, MessageCircle, Phone, Target, Video, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { MISSION, VISION } from "@/config/about";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Mark = { icon: LucideIcon; colour: string; label: string };
/** The mission: four things in one place. */
const PLACE: Mark[] = [
  { icon: MessageCircle, colour: "#e5400d", label: "Chat" },
  { icon: Phone, colour: "#d99a00", label: "Calls" },
  { icon: Video, colour: "#12984a", label: "Meetings" },
  { icon: FileText, colour: "#0d6be0", label: "Files" },
];
/** The vision: one thread from start to end. */
const THREAD: Mark[] = [
  { icon: MessageCircle, colour: "#e5400d", label: "Message" },
  { icon: Video, colour: "#12984a", label: "Meeting" },
  { icon: CircleCheckBig, colour: "#0d6be0", label: "Decision" },
];

/** Mission and vision side by side, each with a small picture of what it says. */
export function MissionVision() {
  return (
    <section className="relative border-t border-line py-12 sm:py-16">
      <Container className="grid max-w-6xl gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-ink/12">
        <Statement icon={Target} title="Our mission" text={MISSION} className="md:pr-10 lg:pr-14">
          <Marks marks={PLACE} />
        </Statement>
        <Statement icon={Eye} title="Our vision" text={VISION} delay={0.12} className="md:pl-10 lg:pl-14">
          <Marks marks={THREAD} joined />
        </Statement>
      </Container>
    </section>
  );
}

function Statement({ icon: Icon, title, text, delay = 0, className, children }: { icon: LucideIcon; title: string; text: string; delay?: number; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <Reveal delay={delay} className="flex h-full flex-col">
        <h2 className="flex items-center gap-2.5 text-base font-bold text-[#17607f]">
          <Icon className="h-5 w-5" aria-hidden /> {title}
        </h2>
        <p className="heading-display mt-3 mb-7 text-lg leading-snug font-bold text-pretty text-navy lg:text-2xl">{text}</p>
        <div className="mt-auto">{children}</div>
      </Reveal>
    </div>
  );
}

/** The icons pop in one after the other. `joined` ones have a line that is drawn between them. */
function Marks({ marks, joined = false }: { marks: Mark[]; joined?: boolean }) {
  const reduce = !!useReducedMotion();
  return (
    <div aria-hidden className="relative flex max-w-sm justify-between">
      {joined ? (
        <motion.span
          className="absolute inset-x-6 top-[1.375rem] h-0.5 origin-left rounded-full"
          style={{ background: `linear-gradient(90deg, ${marks.map(({ colour }) => colour).join(", ")})` }}
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, delay: 0.45, ease: EASE }}
        />
      ) : null}
      {marks.map(({ icon: Icon, colour, label }, i) => (
        <span key={label} className="relative flex w-14 flex-col items-center gap-2">
          <motion.span
            className="grid h-11 w-11 place-items-center rounded-full text-[#fff]"
            style={{ background: colour }}
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 + i * (joined ? 0.28 : 0.1), ease: EASE }}
          >
            <Icon className="h-5 w-5" />
          </motion.span>
          <span className="text-sm font-semibold text-navy">{label}</span>
        </span>
      ))}
    </div>
  );
}
