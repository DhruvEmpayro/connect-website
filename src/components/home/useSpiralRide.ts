"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { animate, useMotionValue, useMotionValueEvent, useScroll, useSpring, type AnimationPlaybackControls } from "framer-motion";
import { clamp, DWELL, INTRO, timeAt, TOTAL, turnAt } from "@/components/home/spotlightTimeline";
import { getLenis } from "@/components/motion/ScrollChrome";

/**
 * Drives the spiral. Scrolling moves it along its timeline; rideTo(i) flies it to a feature instead:
 * the camera pulls back, the spiral turns in one unbroken sweep past the screens in between (skipping
 * their pauses), lands, and then the points come out. The page scroll follows along, so scrolling can
 * take over at any moment.
 */
export function useSpiralRide(ref: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 170, damping: 34, mass: 0.35 });
  /** Position on the timeline. */
  const u = useMotionValue(0);
  /** Camera pull-back during a ride, 0 → 1 → 0. */
  const pull = useMotionValue(0);
  /** 1 normally; 0 while riding, which keeps the points tucked away. */
  const settled = useMotionValue(1);
  const ride = useRef<AnimationPlaybackControls | null>(null);

  const [riding, setRiding] = useState(false);

  useMotionValueEvent(eased, "change", (v) => {
    if (!ride.current) u.set(v * TOTAL);
  });

  const release = useCallback(() => {
    if (!ride.current) return;
    ride.current.stop();
    ride.current = null;
    setRiding(false);
    animate(pull, 0, { duration: 0.4 });
    animate(settled, 1, { duration: 0.4 });
  }, [pull, settled]);

  // The visitor's own scrolling always wins over a ride.
  useEffect(() => {
    const events = ["wheel", "touchmove", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, release, { passive: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, release));
      ride.current?.stop();
    };
  }, [release]);

  const rideTo = (target: number) => {
    const el = ref.current;
    if (!el) return;
    const start = el.getBoundingClientRect().top + window.scrollY;
    const length = el.offsetHeight - window.innerHeight;
    const lenis = getLenis();
    const go = (time: number) => {
      u.set(time);
      const top = start + (length * time) / TOTAL;
      if (lenis) lenis.scrollTo(top, { immediate: true });
      else window.scrollTo({ top, behavior: "instant" });
    };

    const from = Math.max(0, turnAt(u.get()));
    const distance = Math.abs(target - from);
    if (distance < 0.01) return;
    release();

    setRiding(true);
    ride.current = animate(0, 1, {
      duration: Math.min(3.4, 1.4 + distance * 0.4),
      ease: [0.6, 0, 0.25, 1],
      onUpdate: (k) => {
        go(timeAt(k === 1 ? target : from + (target - from) * k));
        pull.set(Math.sin(Math.PI * k));
        settled.set(Math.min(settled.get(), clamp(1 - k * 8)));
      },
      onComplete: () => {
        pull.set(0);
        settled.set(1);
        setRiding(false);
        // Landed: let the points fly out one by one.
        const landed = INTRO + target;
        ride.current = animate(landed, landed + DWELL * 0.9, {
          duration: 1.3,
          ease: "easeOut",
          onUpdate: go,
          onComplete: () => {
            ride.current = null;
          },
        });
      },
    });
  };

  return { u, pull, settled, riding, rideTo };
}
