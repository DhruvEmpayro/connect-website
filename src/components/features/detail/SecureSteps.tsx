"use client";

import { useRef, type ReactNode } from "react";
import Link from "next/link";
import { useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Lock } from "lucide-react";
import { StageScaler } from "@/components/connect-ui/ConnectStoryScenes";
import { between } from "@/components/features/overview/tourTimeline";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";
import { LAPTOP_H, LAPTOP_W, LaptopDevice, Packet, PHONE_H, PHONE_W, PhoneDevice, Rack, RACK_H, RACK_W } from "./SecureDevices";
import { SECURE_COPY, SECURE_STEPS } from "./secureStory";

/** `pinned`: a small phone has no room for the text above the picture; the steps at the bottom say the same. */
export function SecureHeading({ pinned = false }: { pinned?: boolean }) {
  return (
    <div className="relative text-center">
      <Eyebrow icon={Lock}>{SECURE_COPY.eyebrow}</Eyebrow>
      <h2 className="heading-display mt-2.5 text-3xl font-bold text-navy sm:text-4xl xl:text-5xl lg:[@media(max-height:800px)]:text-4xl">{SECURE_COPY.title}</h2>
      <p className="mx-auto mt-2 max-w-4xl text-[15px] leading-relaxed text-balance text-muted">
        <span className={cn(pinned && "max-sm:[@media(max-height:800px)]:hidden")}>{SECURE_COPY.text} </span>
        <Link href="/security" className="focus-ring inline-flex items-center gap-1 font-semibold text-orange-600 underline-offset-4 hover:underline">
          Explore security <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </p>
    </div>
  );
}

function Badge({ index }: { index: number }) {
  return <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-600 text-sm font-bold text-[#fff]">{index + 1}</span>;
}

/** Reduced motion, and browsers without WebGL: the four steps under each other, each with its own picture. */
export function SecureSteps({ still }: { still: boolean }) {
  const pictures = [
    { w: PHONE_W + 12, h: PHONE_H + 8, draw: (t: MotionValue<number>) => <PhoneStep t={t} /> },
    { w: 380, h: 96, draw: (t: MotionValue<number>) => <PacketStep t={t} /> },
    { w: RACK_W, h: RACK_H + 8, draw: (t: MotionValue<number>) => <RackStep t={t} /> },
    { w: LAPTOP_W, h: LAPTOP_H, draw: (t: MotionValue<number>) => <LaptopStep t={t} /> },
  ];
  return (
    <section className="section-shell border-t border-line">
      <Container>
        <SecureHeading />
        <ol className="mx-auto mt-10 grid max-w-xl gap-12">
          {SECURE_STEPS.map(({ title, text }, i) => (
            <li key={title}>
              <div className="flex gap-3">
                <Badge index={i} />
                <div>
                  <p className="text-lg font-semibold text-navy">{title}</p>
                  <p className="text-sm text-muted">{text}</p>
                </div>
              </div>
              <Picture {...pictures[i]} still={still} />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Plays its picture from 0 to 1 while it scrolls into view. Without motion it shows the end. */
function Picture({ w, h, draw, still }: { w: number; h: number; draw: (t: MotionValue<number>) => ReactNode; still: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 85%"] });
  const t = useTransform(scrollYProgress, (v) => (still ? 1 : v));
  return (
    <div ref={ref} aria-hidden className="mt-6">
      <StageScaler w={w} h={h} aspect>
        <div className="grid h-full place-items-center">{draw(t)}</div>
      </StageScaler>
    </div>
  );
}

const PhoneStep = ({ t }: { t: MotionValue<number> }) => <PhoneDevice p={useTransform(t, (v) => 0.1 + v * 0.2)} />;
const PacketStep = ({ t }: { t: MotionValue<number> }) => <Packet code={t} />;
const LaptopStep = ({ t }: { t: MotionValue<number> }) => <LaptopDevice p={useTransform(t, (v) => 0.32 + v * 0.46)} />;
function RackStep({ t }: { t: MotionValue<number> }) {
  const open = useTransform(t, (v) => 1 - between(v, 0.5, 0.8));
  const locked = useTransform(t, (v) => between(v, 0.8, 1));
  return <Rack open={open} locked={locked} />;
}
