"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { Pause, Play, Globe } from "lucide-react";
import { StoreBadges } from "@/components/home/StoreBadges";
import { Starfield } from "@/components/home/Starfield";
import { TeamGlobe } from "@/components/home/TeamGlobe";
import { Container } from "@/components/ui/Container";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useStillLayout } from "@/hooks/useStillLayout";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** How far v has got from a to b, eased, 0 → 1. */
const ease = (v: number, a: number, b: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function ConnectPlatformVideo() {
  return useStillLayout() ? <StillVideo /> : <GlobeStory />;
}

/** Pinned scroll story: a globe of teammates, a dive into it, and the product film opening out of its centre. */
function GlobeStory() {
  const ref = useRef<HTMLElement>(null);
  const wide = useIsDesktop(768);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  const [open, setOpen] = useState(false);
  useMotionValueEvent(p, "change", (v) => setOpen(v > 0.42));

  const dive = useTransform(p, [0.28, 0.82], [0, 1]);
  // On phones the film is short, so the heading comes back above it once the globe has gone.
  const headingOpacity = useTransform(p, (v) => 1 - ease(v, 0.27, 0.36) + (wide ? 0 : ease(v, 0.76, 0.86)));
  const headingY = useTransform(p, (v) => (wide ? ease(v, 0.27, 0.42) * -140 : 0));

  // The film opens as a small circle and grows into a full screen, tipping upright as it comes.
  const transform = useTransform(p, (v) => {
    const k = ease(v, 0.42, 0.8);
    return k === 1 ? "none" : `perspective(1400px) rotateX(${(1 - k) * 50}deg) scale(${0.06 + k * 0.94})`;
  });
  const opacity = useTransform(p, [0.42, 0.48], [0, 1]);
  const clipPath = useTransform(p, (v) => {
    const k = 1 - ease(v, 0.5, 0.76);
    return `inset(${k * 1.5}% ${k * 22.7}% round ${2 + k * 48}% / ${3.5 + k * 46.5}%)`;
  });

  return (
    <section ref={ref} className="relative h-[340svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Starfield />
        <TeamGlobe progress={p} dive={dive} />

        <motion.div
          className="pointer-events-none absolute inset-x-0 top-[5.75rem] z-10 px-4 sm:top-[7rem]"
          style={{ opacity: headingOpacity, y: headingY }}
        >
          <Heading night />
        </motion.div>

        <div className="absolute inset-x-0 top-[13rem] bottom-[8.5rem] flex items-center justify-center px-4 md:top-[6.75rem] md:bottom-[6.5rem]">
          <motion.div
            className="aspect-[4/3] w-full bg-zinc-950 p-1 md:aspect-video md:w-[min(100%,calc((100svh-13.25rem)*16/9))] md:p-1.5"
            style={{ transform, opacity, clipPath }}
          >
            <Film active={open} />
          </motion.div>
        </div>

        <div className="absolute inset-x-0 bottom-6 z-10 px-4">
          <StoreBadges />
        </div>
      </div>
    </section>
  );
}

/** The product film. It starts from the beginning each time it opens, and stops when it closes. */
function Film({ active }: { active: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active) {
      if (el.currentTime) el.currentTime = 0;
      void el.play().catch(() => {}); // autoplay can be blocked; the Play button still works
    } else {
      el.pause();
    }
  }, [active]);

  const toggle = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) void el.play();
    else el.pause();
  };

  const Icon = paused ? Play : Pause;
  return (
    <div className="relative h-full overflow-hidden rounded-[1.25rem]">
      <video
        ref={videoRef}
        src="/videos/Connect.mp4"
        poster="/videos/Connect-poster.jpg"
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        className="h-full w-full object-cover"
        aria-label="Empayro Connect platform demo on mobile and desktop"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={paused ? "Play demo video" : "Pause demo video"}
        className="focus-ring absolute right-3 bottom-3 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-zinc-950/85 px-4 text-sm font-semibold text-white"
      >
        <Icon className="h-4 w-4" /> {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}

/** `night` is for the heading in front of the stars. */
function Heading({ night = false }) {
  return (
    <div className={cn("mx-auto max-w-4xl text-center", night && "bg-[radial-gradient(closest-side,#03050a_55%,transparent)]")}>
      <Eyebrow icon={Globe} dark={night} className="flex justify-center">Everywhere you work</Eyebrow>
      <h2 className={cn("heading-display mt-2 text-3xl leading-[1.08] font-bold text-balance sm:text-5xl", night ? "text-[#fff]" : "text-navy")}>
        Stay connected with your team, <span className={cn("sm:block", night ? "text-[#7cc8f5]" : "text-orange-500")}>wherever you are</span>
      </h2>
      <p className={cn("mx-auto mt-3 hidden max-w-2xl text-base md:block lg:text-lg [@media(max-height:740px)]:hidden", night ? "text-[#c9d6e2]" : "text-muted")}>
        Chat, call, share screens, and join meetings on mobile, desktop, and web. Start on your phone and finish on your
        desktop. Messages, calls, and drafts stay in sync, and you can switch companies in one click.
      </p>
    </div>
  );
}

/** Reduced motion: heading, stores and the film, which waits for the visitor to press Play. */
function StillVideo() {
  return (
    <section className="section-shell">
      <Container>
        <Heading />
        <div className="mt-8">
          <StoreBadges />
        </div>
        <div className="mx-auto mt-10 aspect-video max-w-6xl rounded-3xl bg-zinc-950 p-1.5">
          <Film active={false} />
        </div>
      </Container>
    </section>
  );
}
