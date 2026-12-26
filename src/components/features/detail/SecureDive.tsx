"use client";

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";
import { Lock } from "lucide-react";
import { clamp } from "@/components/features/overview/tourTimeline";
import { getLenis } from "@/components/motion/ScrollChrome";
import { EASE } from "@/components/motion/tokens";
import { usePinnedProgress } from "@/hooks/usePinnedProgress";
import { cn } from "@/lib/utils";
import { LAPTOP_H, LAPTOP_W, LaptopDevice, Packet, PHONE_H, PhoneDevice } from "./SecureDevices";
import { createGlyphs, lockScale, MIDDLE, OTHERS, under } from "./secureGlyphs";
import { SecureHeading } from "./SecureSteps";
import { SECURE_MESSAGE, SECURE_STEPS } from "./secureStory";
import * as T from "./secureTimeline";

type Size = { w: number; h: number };
const PACKET_W = 360;
const PACKET_FONT = 18;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

/** Sizes and places in pixels for this screen. */
function layoutFor({ w, h }: Size, top: number) {
  const foot = 168;
  const phone = Math.min(1.15, Math.max(0.5, (h - top - foot) / (PHONE_H + 12)));
  const laptop = Math.min((w * 0.94) / LAPTOP_W, (h - 100 - foot) / LAPTOP_H);
  const packet = Math.min((w * 0.86) / PACKET_W, 2.3);
  return { phone, phoneY: (top + h - foot) / 2, laptop, laptopY: (100 + h - foot) / 2, packet, middle: h * MIDDLE };
}
type Layout = ReturnType<typeof layoutFor>;

/** Pinned: the camera follows one message out of Priya's phone, through the wire, into the lock, and up to Rahul's laptop. */
export function SecureDive({ onUnsupported }: { onUnsupported: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const p = usePinnedProgress(ref);
  const [box, setBox] = useState<(Size & { top: number }) | null>(null);
  const [step, setStep] = useState(0);
  const [dark, setDark] = useState(false);

  useMotionValueEvent(p, "change", (v) => {
    // The spring can dip a little below 0
    setStep(Math.max(0, T.STARTS.filter((start) => v >= start).length - 1));
    setDark(T.nightAt(v) > 0.5);
  });

  useLayoutEffect(() => {
    const el = stage.current;
    const head = heading.current;
    if (!el || !head) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight, top: head.offsetTop + head.offsetHeight + 20 });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(head);
    return () => ro.disconnect();
  }, []);

  const jump = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY + (el.offsetHeight - window.innerHeight) * T.LANDINGS[i];
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(top);
    else window.scrollTo({ top, behavior: "smooth" });
  };

  const night = useTransform(p, T.nightAt);
  const headOpacity = useTransform(p, (v) => 1 - clamp((v - 0.08) / 0.05));
  const headTransform = useTransform(p, (v) => `translateY(${(-60 * clamp((v - 0.08) / 0.05)).toFixed(1)}px)`);
  const headVisible = useTransform(headOpacity, (v) => (v > 0 ? "visible" : "hidden"));
  const caption = useTransform(p, T.captionAt);
  const layout = useMemo(() => box && layoutFor(box, box.top), [box]);

  return (
    <section ref={ref} className="relative h-[640svh] border-t border-line">
      <div ref={stage} className="sticky top-0 h-svh overflow-hidden">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_50%_at_50%_60%,rgba(0,120,212,0.16),transparent)]" />
        <motion.div aria-hidden className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_46%,#0e4257,#07222e_48%,#030f16)]" style={{ opacity: night }} />

        <motion.div ref={heading} className="absolute inset-x-0 top-[6.25rem] z-10 px-5" style={{ opacity: headOpacity, transform: headTransform, visibility: headVisible }}>
          <SecureHeading pinned />
        </motion.div>

        <div aria-hidden className="absolute inset-0">
          <GlyphCanvas p={p} box={box} section={ref} onUnsupported={onUnsupported} />
          {box && layout ? (
            <>
              <LockLabels p={p} box={box} middle={layout.middle} />
              <Devices p={p} layout={layout} />
              <Bubble p={p} layout={layout} />
            </>
          ) : null}
        </div>

        <ol className="sr-only">
          {SECURE_STEPS.map(({ title, text }) => (
            <li key={title}>
              {title}. {text}
            </li>
          ))}
        </ol>
        <div className="absolute inset-x-0 bottom-5 z-20 px-5">
          <motion.div aria-hidden className={cn("relative mx-auto h-[92px] max-w-2xl text-center transition-colors duration-500", dark ? "text-[#fff]" : "text-navy")} style={{ opacity: caption }}>
            <AnimatePresence initial={false}>
              <motion.div
                key={step}
                className="absolute inset-0 flex flex-col justify-end"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -26 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="heading-display text-2xl font-bold sm:text-3xl">{SECURE_STEPS[step].title}</p>
                <p className={cn("mt-1 text-[15px] leading-snug", dark ? "text-[#fff]/75" : "text-muted")}>{SECURE_STEPS[step].text}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="mx-auto mt-2 flex max-w-[12rem] gap-2 sm:max-w-xs">
            {SECURE_STEPS.map(({ title }, i) => (
              <button key={title} type="button" onClick={() => jump(i)} aria-label={`Go to: ${title}`} aria-current={i === step ? "step" : undefined} className="focus-ring flex h-8 flex-1 cursor-pointer items-center rounded-full">
                <Track p={p} index={i} dark={dark} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Track({ p, index, dark }: { p: MotionValue<number>; index: number; dark: boolean }) {
  const scaleX = useTransform(p, (v) => clamp((v - T.STARTS[index]) / ((T.STARTS[index + 1] ?? 1) - T.STARTS[index])));
  return (
    <span className={cn("block h-1.5 w-full overflow-hidden rounded-full transition-colors duration-500", dark ? "bg-[#fff]/20" : "bg-ink/15")}>
      <motion.span className="block h-full origin-left rounded-full bg-emerald-500" style={{ scaleX }} />
    </span>
  );
}

/** The code characters. They are set up shortly before the section arrives, and only move while it is on screen. */
function GlyphCanvas({ p, box, section, onUnsupported }: { p: MotionValue<number>; box: Size | null; section: RefObject<HTMLElement | null>; onUnsupported: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const glyphs = useRef<ReturnType<typeof createGlyphs>>(null);
  const size = useRef(box);
  const w = box?.w;
  const h = box?.h;

  const fit = () => {
    const canvas = ref.current;
    if (!canvas || !size.current) return;
    const { w, h } = size.current;
    const font = getComputedStyle(canvas).fontFamily;
    // On a narrow screen the letters would be too small on one line.
    const text = w < 768 ? { lines: ["Can we lock", "the launch date?"], font, size: w * 0.105 } : { lines: [SECURE_MESSAGE], font, size: layoutFor(size.current, 0).packet * PACKET_FONT };
    glyphs.current?.resize(w, h, text);
  };

  useEffect(() => {
    size.current = w && h ? { w, h } : null;
    fit();
  }, [w, h]);

  useEffect(() => {
    const canvas = ref.current;
    const target = section.current;
    if (!canvas || !target) return;
    let frame = 0;
    const lean = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      goal.x = (e.clientX / window.innerWidth) * 2 - 1;
      goal.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const loop = (ms: number) => {
      lean.x += (goal.x - lean.x) * 0.06;
      lean.y += (goal.y - lean.y) * 0.06;
      glyphs.current?.draw(p.get(), ms / 1000, lean);
      frame = requestAnimationFrame(loop);
    };
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        glyphs.current = createGlyphs(canvas, window.innerWidth < 768 ? 6000 : 11000);
        if (glyphs.current) fit();
        else onUnsupported();
      },
      { rootMargin: "120% 0px" },
    );
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    near.observe(target);
    seen.observe(target);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      near.disconnect();
      seen.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      glyphs.current?.dispose();
      glyphs.current = null;
    };
  }, [p, section, onUnsupported]);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" />;
}

/** Names under the padlocks, and the ring of light when yours shuts. */
function LockLabels({ p, box, middle }: { p: MotionValue<number>; box: Size; middle: number }) {
  const others = useTransform(p, T.othersAt);
  const locked = useTransform(p, T.lockedAt);
  const ring = useTransform(p, (v) => `translate(-50%, -50%) scale(${(0.3 + (1 - (1 - T.shockAt(v)) ** 3) * 2.6).toFixed(3)})`);
  const ringOpacity = useTransform(p, (v) => (T.shockAt(v) > 0 ? (1 - T.shockAt(v)) * 0.9 : 0));
  const half = box.h / 2;
  const aspect = box.w / box.h;
  const mine = under({ x: 0, y: 0, z: 0, scale: lockScale(aspect) });
  return (
    <div className="absolute left-1/2" style={{ top: middle }}>
      <motion.div className="absolute rounded-full border-[3px] border-emerald-300 shadow-[0_0_60px_rgba(52,211,153,0.8),inset_0_0_60px_rgba(52,211,153,0.5)]" style={{ width: half, height: half, transform: ring, opacity: ringOpacity }} />
      <motion.div style={{ opacity: others }}>
        {(aspect > 1 ? OTHERS.wide : OTHERS.narrow).map((other) => {
          const { x, y } = under(other);
          return (
            <span key={`${other.x}`} className="absolute -translate-x-1/2 text-[13px] font-medium whitespace-nowrap text-[#fff]/60" style={{ left: x * half, top: y * half + 8 }}>
              Another company
            </span>
          );
        })}
      </motion.div>
      <motion.div className="absolute flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-400/60 bg-[#06251a] px-4 py-1.5 text-sm font-semibold whitespace-nowrap text-[#fff]" style={{ top: mine.y * half + 24, opacity: locked }}>
        <Lock className="h-4 w-4 text-emerald-300" /> Your company <span className="font-normal text-emerald-300">Locked with AES-256</span>
      </motion.div>
    </div>
  );
}

/** Kept out of the re-render when the step changes: the two app screens are large. */
const Devices = memo(function Devices({ p, layout }: { p: MotionValue<number>; layout: Layout }) {
  const story = useTransform(p, T.storyAt);
  const phone = useTransform(p, (v) => {
    const dive = T.diveAt(v);
    const tilt = 1 - clamp(v / 0.09);
    return `translate(-50%, -50%) perspective(1400px) rotateX(${(tilt * 14).toFixed(2)}deg) rotateY(${(tilt * -24).toFixed(2)}deg) scale(${(layout.phone * (1 + dive * dive * 3.2)).toFixed(3)})`;
  });
  const phoneOpacity = useTransform(p, (v) => 1 - clamp((T.diveAt(v) - 0.45) / 0.5));
  const phoneVisible = useTransform(phoneOpacity, (v) => (v > 0 ? "visible" : "hidden"));
  const laptop = useTransform(p, (v) => {
    const down = 1 - T.riseAt(v);
    return `translate(-50%, -50%) translateY(${(down * 75).toFixed(2)}svh) perspective(1600px) rotateX(${(down * 50).toFixed(2)}deg) scale(${(layout.laptop * (1 - down * 0.25)).toFixed(3)})`;
  });
  const laptopVisible = useTransform(p, (v) => (T.riseAt(v) > 0 ? "visible" : "hidden"));
  return (
    <>
      <motion.div className="absolute left-1/2" style={{ top: layout.phoneY, transform: phone, opacity: phoneOpacity, visibility: phoneVisible }}>
        <PhoneDevice p={story} />
      </motion.div>
      <motion.div className="absolute left-1/2" style={{ top: layout.laptopY, transform: laptop, visibility: laptopVisible }}>
        <LaptopDevice p={story} />
      </motion.div>
    </>
  );
});

/** The message itself: out of the phone, scrambled in the tunnel, into the lock; later from the letters into Rahul's chat. */
function Bubble({ p, layout }: { p: MotionValue<number>; layout: Layout }) {
  const code = useTransform(p, T.codeAt);
  const opacity = useTransform(p, T.bubbleAt);
  const visibility = useTransform(opacity, (v) => (v > 0 ? "visible" : "hidden"));
  const transform = useTransform(p, (v) => {
    const { phone, phoneY, laptop, laptopY, packet, middle } = layout;
    let x = 0;
    let y = 0;
    let scale = packet;
    if (v < 0.7) {
      // Where Priya's sent message sits on her phone
      const lift = T.liftAt(v);
      const store = T.storeAt(v);
      const float = T.codeAt(v) * (1 - store);
      x = mix(17 * phone, 0, lift) + Math.sin(v * 70) * 14 * float;
      y = mix(phoneY - middle + 68 * phone, 0, lift) + Math.cos(v * 55) * 12 * float;
      scale = mix(0.42 * phone, packet, lift) * mix(1, 0.62, T.codeAt(v)) * mix(1, 0.12, store);
    } else {
      // Where it arrives in Rahul's chat
      const land = T.landAt(v);
      x = mix(0, 5 * laptop, land);
      y = mix(0, laptopY - middle + 31 * laptop, land);
      scale = mix(packet, 0.43 * laptop, land);
    }
    return `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
  });
  return (
    <motion.div className="absolute left-1/2 z-10" style={{ top: layout.middle, transform, opacity, visibility }}>
      <Packet code={code} />
    </motion.div>
  );
}
