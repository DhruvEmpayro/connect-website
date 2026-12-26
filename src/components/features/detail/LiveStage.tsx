"use client";

import { useRef, type ComponentType } from "react";
import { motion, motionValue, useInView, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { Radio } from "lucide-react";
import type { DemoKey } from "@/components/features/demos";
import { CallingBoard } from "@/components/features/detail/action/calling/CallingBoard";
import { FilesBoard } from "@/components/features/detail/action/files/FilesBoard";
import { GroupBoard } from "@/components/features/detail/action/group/GroupBoard";
import { MeetingBoard } from "@/components/features/detail/action/meetings/MeetingBoard";
import { MessagingBoard } from "@/components/features/detail/action/messaging/MessagingBoard";
import { ProductivityBoard } from "@/components/features/detail/action/productivity/ProductivityBoard";
import { FittedDemo } from "@/components/features/detail/FittedDemo";
import { between } from "@/components/features/overview/tourTimeline";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { ButtonJumper } from "@/components/ui/ButtonJumper";
import { ACTS } from "@/components/ui/jumperActs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { FeatureDetailSlug } from "@/config/features";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type BoardProps = { id: DemoKey; playing: boolean; still?: boolean };
const SettingsBoard = ({ id, playing }: BoardProps) => <FittedDemo id={id} still={!playing} aspect={ASPECT} />;

const ASPECT = 1.6;
/** The file screens are wider than the others. */
const FILES_ASPECT = 2;
/** The app screens on each page's stage: the one in front, then the ones to its left and right. */
const SCREENS: Record<FeatureDetailSlug, { Board: ComponentType<BoardProps>; ids: [DemoKey, DemoKey, DemoKey] }> = {
  messaging: { Board: MessagingBoard, ids: ["chat", "thread", "poll"] },
  "voice-video": { Board: CallingBoard, ids: ["call", "prejoin", "history"] },
  "group-calls": { Board: GroupBoard, ids: ["groupcall", "host", "screenshare"] },
  meetings: { Board: MeetingBoard, ids: ["calendar", "wizard", "meetinglive"] },
  "file-sharing": { Board: FilesBoard, ids: ["filespage", "upload", "filepreview"] },
  productivity: { Board: ProductivityBoard, ids: ["todos", "reminders", "schedule"] },
  settings: { Board: SettingsBoard, ids: ["appearance", "status", "permissions"] },
};

/** The finished scene: what visitors who prefer reduced motion see. */
const DONE = motionValue(1);
const WORD = { type: "spring", stiffness: 170, damping: 20 } as const;

/** The end of a feature page: a stage that opens, with the real app rising on it. The small person stands on the app, plays a scene about the page, and jumps for the buttons. */
export function LiveStage({ slug, title, description }: { slug: FeatureDetailSlug; title: string; description: string }) {
  const ref = useRef<HTMLElement>(null);
  const near = useInView(ref, { once: true, margin: "80% 0px" });
  const seen = useInView(ref, { amount: 0.4 });
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const spring = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const p = still ? DONE : spring;
  // Opens with a clip, not a scale: the small person measures where the buttons are.
  const clipPath = useTransform(p, (v) => {
    const shut = 1 - between(v, 0.05, 0.6);
    return `inset(${(shut * 16).toFixed(2)}% ${(shut * 24).toFixed(2)}% 0% round ${(2.5 + shut * 5).toFixed(2)}rem)`;
  });
  const { Board, ids } = SCREENS[slug];
  const aspect = Board === FilesBoard ? FILES_ASPECT : ASPECT;
  return (
    <section ref={ref} className="px-3 py-12 sm:px-6 sm:py-10">
      <motion.div className="relative mx-auto flex max-w-[88rem] flex-col overflow-hidden bg-[radial-gradient(55%_38%_at_50%_64%,#7cc4e0,transparent),radial-gradient(75%_65%_at_50%_64%,#2b86aa,#17607f_62%,#0f445a)] text-[#fff] sm:h-[calc(100svh-11rem)] sm:max-h-[37rem] sm:min-h-[30rem]" style={{ clipPath }}>
        <Beams on={seen && !still} />

        <div className="relative z-10 w-full shrink-0 px-5 pt-14 pb-32 text-center sm:pt-[clamp(1.5rem,4svh,2.25rem)] sm:pb-32">
          <div className="[@media(max-height:760px)]:sm:hidden">
            <Eyebrow icon={Radio} dark>
              Live demo
            </Eyebrow>
          </div>
          <h2 className="heading-display mx-auto mt-4 max-w-4xl text-3xl leading-[1.1] font-bold text-balance sm:text-4xl [@media(max-height:760px)]:sm:mt-0 [@media(max-height:760px)]:sm:text-4xl">
            {title.split(" ").map((word, i) => (
              <span key={i}>
                <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
                  <motion.span className="inline-block" initial={still ? false : { y: "115%", rotate: 8 }} whileInView={{ y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ ...WORD, delay: 0.15 + i * 0.07 }}>
                    {word}
                  </motion.span>
                </span>{" "}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#fff]/85 sm:text-lg">{description}</p>
          <div data-jump className="mt-6 flex flex-wrap [@media(max-height:760px)]:sm:mt-5 justify-center gap-2.5 sm:gap-6">
            <MagneticButton href="/contact" variant="white" className="max-sm:h-11 max-sm:px-4 max-sm:text-sm sm:h-12">
              Book a demo
            </MagneticButton>
            <MagneticButton href="mailto:sales@empayro.com" variant="outline" className="max-sm:h-11 max-sm:px-4 max-sm:text-sm sm:h-12">
              Email sales
            </MagneticButton>
          </div>
          <ButtonJumper stage={ACTS[slug]} />
        </div>

        {/* Only the upper part of the app is on the stage. Its top edge is the floor for the small person, so it never moves. */}
        <div aria-hidden inert className="pointer-events-none relative mx-auto h-[11rem] w-[min(50rem,88%)] sm:h-auto sm:min-h-0 sm:flex-1" style={{ perspective: 1600 }}>
          {near ? (
            <>
              <Wing p={p} side={-1} aspect={aspect}>
                <Board id={ids[1]} playing={false} still />
              </Wing>
              <Wing p={p} side={1} aspect={aspect}>
                <Board id={ids[2]} playing={false} still />
              </Wing>
              <Front p={p} aspect={aspect}>
                <Board id={ids[0]} playing={seen} />
              </Front>
            </>
          ) : null}
        </div>
      </motion.div>
    </section>
  );
}

const SCREEN = "absolute inset-x-0 top-0 overflow-hidden rounded-[1.1rem] border-[5px] border-[#fff] bg-[#fff] sm:rounded-[1.75rem] sm:border-8";

/** The screen in front stands up from lying flat. */
function Front({ p, aspect, children }: { p: MotionValue<number>; aspect: number; children: React.ReactNode }) {
  const transform = useTransform(p, (v) => `rotateX(${((1 - between(v, 0.35, 0.95)) * -62).toFixed(2)}deg)`);
  return (
    <motion.div className={cn(SCREEN, "origin-top shadow-[0_-10px_60px_-10px_rgba(3,25,35,0.6)] will-change-transform")} style={{ transform, aspectRatio: aspect }}>
      {children}
    </motion.div>
  );
}

/** The screens at the sides come out from behind the front one. */
function Wing({ p, side, aspect, children }: { p: MotionValue<number>; side: 1 | -1; aspect: number; children: React.ReactNode }) {
  const transform = useTransform(p, (v) => {
    const out = between(v, 0.55, 1);
    return `translate3d(${(side * out * 62).toFixed(2)}%, ${(18 - out * 6).toFixed(2)}%, -160px) rotateY(${(side * out * -24).toFixed(2)}deg) rotateZ(${(side * out * 3).toFixed(2)}deg)`;
  });
  return (
    <motion.div className={cn(SCREEN, "opacity-90 shadow-[0_0_50px_-10px_rgba(3,25,35,0.6)] will-change-transform max-sm:hidden")} style={{ transform, aspectRatio: aspect }}>
      {children}
      <span className="absolute inset-0 bg-[#0f445a]/35" />
    </motion.div>
  );
}

/** Stage lights that sweep slowly over the scene. */
const BEAMS = [
  { left: "12%", from: -34, to: -8 },
  { left: "38%", from: 16, to: -14 },
  { left: "62%", from: -16, to: 14 },
  { left: "88%", from: 34, to: 8 },
];
const Beams = ({ on }: { on: boolean }) => (
  <div aria-hidden className="absolute inset-0">
    {BEAMS.map(({ left, from, to }, i) => (
      <motion.span key={left} className="absolute -top-16 h-[120%] w-64 origin-top bg-[linear-gradient(rgba(255,255,255,0.3),transparent_75%)] [clip-path:polygon(46%_0,54%_0,100%_100%,0_100%)]" style={{ left, marginLeft: "-8rem", rotate: from }} animate={on ? { rotate: [from, to, from] } : undefined} transition={{ duration: 9 + i * 1.5, repeat: Infinity, ease: "easeInOut" }} />
    ))}
  </div>
);
