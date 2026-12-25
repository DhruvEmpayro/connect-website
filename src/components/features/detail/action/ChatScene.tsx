"use client";

import { motion, useTransform } from "framer-motion";
import { between } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { FRAME, Points, SHADOW, useCome, useShow, type SceneProps } from "./ActionStage";
import { Buddy, type Look } from "./Buddy";
import { DoubleTick } from "./DoubleTick";
import { MessagingBoard } from "./messaging/MessagingBoard";

const ASPECT = 1.6;

/** The two people talking. The first sits on the left, the second on the right, and they take turns. */
const TALKERS: Look[] = [
  { skin: "#d99a6c", hair: "#2b211c", top: "#f3b63f", style: "short" },
  { skin: "#f0c09a", hair: "#5a2f1d", top: "#ef7d57", style: "long" },
];
/** How the other one reacts to each message. */
const REACTIONS = ["👋 😄", "🎙️ 😍", "✍️ 👌", "🧵 👍", "📌 🔥", "⏰ 🙌", "🙌 🎉", "👑 💪", "📣 ❤️", "✨ 😍", "🔎 😮", "🧹 😌", "🔔 👏"];

/** Messaging: two teammates talk. One types, the message grows into the live screen, then the answer comes from the other side. */
export function ChatScene(props: SceneProps) {
  const { caps, front, accent, goTo } = props;
  return (
    <div className="absolute inset-0 flex items-center justify-center px-8 pt-[5.5rem] pb-6 [--side:19rem] [--w:min(calc(100vw-26rem),calc((100svh-11rem)*1.6),70rem)]">
      <div className="relative h-[clamp(31rem,calc(100svh-10rem),42rem)] w-[calc(var(--w)+var(--side)+2.5rem)]">
        {TALKERS.map((look, side) => (
          <Talker key={side} {...props} look={look} side={side} />
        ))}
        {caps.map((cap, i) => (
          <Message key={cap.title} cap={cap} side={i % 2} live={i === front} accent={accent} />
        ))}
        {caps.map((cap, i) => (
          <Screen key={cap.title} {...props} index={i} />
        ))}
      </div>
      {/* With this many, people can also go straight to one. */}
      <ul aria-label="Capabilities" className="absolute bottom-2 left-1/2 z-30 flex -translate-x-1/2 items-center rounded-full bg-[#fff]/90 px-2 shadow-[var(--shadow-soft)]">
        {caps.map((cap, i) => (
          <li key={cap.title} className="flex">
            <button type="button" onClick={() => goTo(i)} title={cap.title} aria-label={`Show ${cap.title}`} aria-current={i === front ? "step" : undefined} className="focus-ring grid h-7 cursor-pointer place-items-center rounded-full px-1.5">
              <span className={cn("block h-2.5 rounded-full transition-[width,opacity] duration-300", i === front ? "w-7" : "w-2.5 opacity-30 hover:opacity-60")} style={{ background: accent }} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Someone at their window. They come up just before they speak, and go down once the other one answers. */
function Talker({ look, side, front, accent, pos }: SceneProps & { look: Look; side: number }) {
  const up = useTransform(pos, (v) => 1 - between(Math.abs(((v - side + 1) % 2 + 2) % 2 - 1), 0.8, 1));
  const transform = useTransform(up, (v) => `translateY(${((1 - v) * 104).toFixed(2)}%)`);
  return (
    <motion.div aria-hidden className={cn("absolute bottom-0 h-[clamp(8.5rem,25svh,13rem)] w-[clamp(8.5rem,25svh,13rem)] overflow-hidden rounded-t-full rounded-b-3xl", side ? "right-6" : "left-6")} style={{ opacity: up, background: `${accent}2b` }}>
      <motion.div className="absolute inset-x-[4%] bottom-0" style={{ transform }}>
        <Buddy look={look} talking={front % 2 === side} className="block h-full w-full" />
      </motion.div>
    </motion.div>
  );
}

/** What they say: the capability as a sent message, then what it does. */
function Message({ cap, side, live, accent }: { cap: SceneProps["caps"][number]; side: number; live: boolean; accent: string }) {
  const pop = (n: number) => ({
    initial: false,
    animate: live ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.7, y: 26 },
    transition: live ? { delay: 0.1 + n * 0.14, type: "spring" as const, stiffness: 260, damping: 22 } : { duration: 0.16 },
  });
  const origin = side ? "origin-bottom-right" : "origin-bottom-left";
  return (
    <div inert={!live} className={cn("absolute bottom-[calc(clamp(8.5rem,25svh,13rem)+1rem)] flex w-(--side) flex-col gap-2.5", side ? "right-0 items-end" : "left-0 items-start")}>
      <motion.div {...pop(0)} className={cn("rounded-3xl px-5 py-3 text-[#fff]", origin, side ? "rounded-br-md" : "rounded-bl-md")} style={{ background: accent }}>
        <h3 className="heading-display text-xl leading-snug font-bold text-balance">{cap.title}</h3>
        <DoubleTick className="mt-0.5 ml-auto h-4 w-[1.35rem] opacity-90" />
      </motion.div>
      <motion.p {...pop(1)} className={cn("rounded-3xl bg-[#fff] px-5 py-3.5 text-[15px] leading-relaxed text-navy shadow-[var(--shadow-soft)]", origin, side ? "rounded-br-md" : "rounded-bl-md")}>
        {cap.text}
      </motion.p>
      <motion.div {...pop(2)} className={cn(origin, side ? "[&_ul]:items-end" : "")}>
        <Points bullets={cap.bullets} accent={accent} live={live} />
      </motion.div>
    </div>
  );
}

/** The message itself: three dots while it is typed, then a speech bubble that grows into the live screen. */
function Screen({ caps, index, pos, front, accent, playing }: SceneProps & { index: number }) {
  const right = index % 2 === 1;
  const come = useCome(pos, index);
  const show = useShow(pos, index);
  // The answer only comes as the last message goes back to the one who sent it.
  const transform = useTransform(come, (v) => {
    const size = v <= 1 ? between(v, 0.36, 1) : 1 - between(v, 1, 1.5);
    // While waiting it lies there in full, see-through, so it is painted already.
    return size === 1 || v === 0 ? "none" : `scale(${size.toFixed(4)}) rotate(${((1 - size) * (right ? 10 : -10)).toFixed(2)}deg)`;
  });
  const cover = useTransform(come, (v) => (v <= 1 ? 1 - between(v, 0.5, 0.88) : between(v, 1.08, 1.4)));
  const typing = useTransform(come, (v) => `scale(${(between(v, 0.1, 0.24) * (1 - between(v, 0.37, 0.47))).toFixed(3)})`);
  const live = index === front;
  const edge = right ? "right-[calc(var(--side)+2.5rem)]" : "left-[calc(var(--side)+2.5rem)]";
  return (
    <motion.div inert={!live} className={cn("absolute top-1/2 w-(--w) -translate-y-1/2", edge)} style={{ aspectRatio: ASPECT, ...show, zIndex: index + 1 }}>
      <motion.div className="absolute inset-0 will-change-transform" style={{ transform, transformOrigin: right ? "calc(100% + 1.5rem) 84%" : "-1.5rem 84%" }}>
        <span aria-hidden className={cn("absolute top-[84%] h-9 w-9 -translate-y-1/2 rotate-45 rounded-md", right ? "-right-3" : "-left-3")} style={{ background: accent }} />
        <div className={cn("absolute inset-0 rounded-[2rem] p-2.5", SHADOW)} style={{ background: accent }}>
          <div className="relative h-full overflow-hidden rounded-3xl bg-[#fff]">
            <div className={cn(FRAME, "rounded-3xl")}>
              <MessagingBoard id={caps[index].demo} playing={playing === index} />
            </div>
            <motion.span aria-hidden className="pointer-events-none absolute inset-0" style={{ opacity: cover, background: accent }} />
          </div>
        </div>
        <motion.span
          aria-hidden
          initial={false}
          animate={live ? { scale: 1, rotate: 0 } : { scale: 0, rotate: right ? 40 : -40 }}
          transition={live ? { delay: 0.75, type: "spring", stiffness: 320, damping: 13 } : { duration: 0.15 }}
          className={cn("absolute -top-7 rounded-full border border-line bg-[#fff] px-4 py-1.5 text-2xl shadow-[var(--shadow-lift)]", right ? "left-8" : "right-8")}
        >
          {REACTIONS[index % REACTIONS.length]}
        </motion.span>
      </motion.div>
      <motion.span aria-hidden className={cn("absolute top-[84%] -mt-7 flex h-14 items-center gap-2 rounded-full px-6", right ? "right-0 origin-right rounded-br-md" : "left-0 origin-left rounded-bl-md")} style={{ transform: typing, background: accent }}>
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="h-2.5 w-2.5 animate-bounce rounded-full bg-[#fff]" style={{ animationDelay: `${dot * 120}ms` }} />
        ))}
      </motion.span>
    </motion.div>
  );
}
