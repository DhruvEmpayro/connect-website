"use client";

import { motion, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { CapIcon, Copy, FRAME, SHADOW, useCome, useShow, type SceneProps } from "./ActionStage";
import { CallingBoard } from "./calling/CallingBoard";

const ASPECT = 1.6;
/** The dial's radius in rem; its middle is off the page, so only its right side is seen. */
const R = 21;
/** From one capability to the next on the dial, in degrees. */
const TURN = 21;

/** Voice and video: a big dial turns to the next capability, it rings, and the call opens from it in a circle. */
export function DialScene(props: SceneProps) {
  const { caps, front, accent, pos, goTo } = props;
  const rotate = useTransform(pos, (v) => `rotate(${(-v * TURN).toFixed(3)}deg)`);
  return (
    <div className="absolute inset-0 [--w:min(calc(100vw-32rem),calc((100svh-9rem)*1.6),76rem)]">
      <div className="absolute top-[calc(50%+2rem)] rounded-full" style={{ left: `${6 - 2 * R}rem`, width: `${2 * R}rem`, height: `${2 * R}rem`, marginTop: `${-R}rem` }}>
        <span aria-hidden className="absolute inset-0 rounded-full border-2" style={{ borderColor: `${accent}55`, background: `radial-gradient(circle, transparent 62%, ${accent}1c)` }} />
        {/* The call ringing, around the capability that is on. */}
        <span aria-hidden className="absolute top-1/2 -right-8 -mt-8 h-16 w-16">
          {[0, 1].map((ring) => (
            <span key={ring} className="absolute inset-0 animate-ping rounded-full border-2 [animation-duration:2.4s]" style={{ borderColor: accent, animationDelay: `${ring * 1.2}s` }} />
          ))}
        </span>
        <motion.ul aria-label="Capabilities" className="absolute inset-0 will-change-transform" style={{ transform: rotate }}>
          {caps.map((cap, i) => (
            <li key={cap.title} className="absolute inset-0 pointer-events-none" style={{ transform: `rotate(${i * TURN}deg)` }}>
              <Hole cap={cap} index={i} on={i === front} accent={accent} pos={pos} go={() => goTo(i)} />
            </li>
          ))}
        </motion.ul>
      </div>

      <div className="absolute inset-0 flex items-center gap-8 pt-[4rem] pr-8 pl-[9.5rem]">
        <Copy caps={caps} accent={accent} front={front} className="w-[18.5rem] shrink-0" />
        <div className={cn("relative mx-auto w-(--w) shrink-0 rounded-[2rem]", SHADOW)} style={{ aspectRatio: ASPECT }}>
          {caps.map((cap, i) => (
            <Screen key={cap.title} {...props} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Hole({ cap, index, on, accent, pos, go }: { cap: SceneProps["caps"][number]; index: number; on: boolean; accent: string; pos: SceneProps["pos"]; go: () => void }) {
  // Turned back by as much as the dial has turned, so the icon stays upright.
  const upright = useTransform(pos, (v) => `rotate(${((v - index) * TURN).toFixed(3)}deg) scale(${(1.25 - Math.min(1, Math.abs(v - index)) * 0.45).toFixed(3)})`);
  return (
    <motion.button
      type="button"
      onClick={go}
      aria-label={`Show ${cap.title}`}
      aria-current={on ? "step" : undefined}
      className="focus-ring pointer-events-auto absolute top-1/2 -right-7 -mt-7 grid h-14 w-14 cursor-pointer place-items-center rounded-full border-2 transition-colors duration-500"
      style={{ transform: upright, borderColor: accent, background: on ? accent : "#fff", color: on ? "#fff" : accent }}
    >
      <CapIcon cap={cap} className="h-6 w-6" />
    </motion.button>
  );
}

function Screen({ caps, index, pos, front, accent, playing }: SceneProps & { index: number }) {
  const come = useCome(pos, index);
  const show = useShow(pos, index);
  // 128% from the middle of the left side reaches the far corners.
  const clipPath = useTransform(come, (v) => (v >= 1 || v === 0 ? "none" : `circle(${(v * 128).toFixed(2)}% at 0% 50%)`));
  const transform = useTransform(come, (v) => (v === 1 ? "none" : v < 1 ? `scale(${(1.08 - v * 0.08).toFixed(4)})` : `scale(${(1 - (v - 1) * 0.06).toFixed(4)})`));
  return (
    <motion.div inert={index !== front} className={cn(FRAME, "origin-left rounded-[2rem] p-2.5")} style={{ background: accent, clipPath, transform, ...show, zIndex: index }}>
      <div className="relative h-full overflow-hidden rounded-3xl">
        <CallingBoard id={caps[index].demo} playing={playing === index} />
      </div>
    </motion.div>
  );
}
