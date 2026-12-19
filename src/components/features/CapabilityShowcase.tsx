"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useInView, useReducedMotion, useTransform } from "framer-motion";
import { Sparkles } from "lucide-react";
import { DesktopCapabilityMenu, MobileCapabilityTabs } from "@/components/features/CapabilityMenu";
import { CapabilityStage } from "@/components/features/CapabilityStage";
import { useCapabilityPin } from "@/components/features/useCapabilityPin";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import type { Story } from "@/config/featureStories";
import { cn } from "@/lib/utils";

const AUTO_MS = 6500;

/**
 * "Every capability, live." — one framed showcase: a capability menu on the left and a
 * live-preview stage on the right. On desktop the frame pins under the navbar and the page
 * scroll plays through the capabilities; on small screens (or when the frame does not fit the
 * viewport) it falls back to autoplaying tabs.
 */
export function CapabilityShowcase({ story }: { story: Story }) {
  const caps = story.capabilities;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const inViewRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const inView = useInView(inViewRef, { amount: 0.3 });
  const reduce = useReducedMotion();
  const isDesktop = useIsDesktop();
  const baseId = useId();

  const { wrapRef, frameRef, layout, pinned, p, entry, scrollToIndex } = useCapabilityPin(caps.length, isDesktop && !reduce, setActive);
  const running = inView && !hovered && !userPaused && !reduce && !pinned;

  // The frame rises and settles as it scrolls in (scrubbed, so it reverses on the way back up).
  const lift = useTransform(entry, [0, 1], [56, 0]);
  const scale = useTransform(entry, [0, 1], [0.93, 1]);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % caps.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [active, running, caps.length]);

  const go = useCallback(
    (i: number, focus = false) => {
      const next = (i + caps.length) % caps.length;
      if (pinned) scrollToIndex(next);
      else setActive(next);
      if (focus) {
        pillRefs.current[next]?.focus({ preventScroll: true });
        tabRefs.current[next]?.focus({ preventScroll: true });
      }
    },
    [caps.length, pinned, scrollToIndex],
  );

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") go(active + 1, true);
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") go(active - 1, true);
    else if (e.key === "Home") go(0, true);
    else if (e.key === "End") go(caps.length - 1, true);
    else return;
    e.preventDefault();
  };

  const menuProps = { caps, active, baseId, onSelect: go, onKeyDown: onKey };

  return (
    <section className="section-shell relative overflow-x-clip !pb-6 sm:!pb-8">
      <div aria-hidden className="pointer-events-none absolute top-1/3 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-orange-300/15 blur-3xl" />
      <Container className="relative">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            <Sparkles className="h-3.5 w-3.5" /> See it in action
          </span>
          <h2 className="heading-display mt-5 text-3xl font-bold text-navy sm:text-5xl">Every capability, live.</h2>
          <p className="mt-4 text-muted">Pick a capability to watch it work — exactly the way your team will use it.</p>
        </motion.div>

        <div ref={wrapRef} className="mt-12" style={layout ? { height: layout.frameH + layout.travel } : undefined}>
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8, ease: EASE }}
            className={cn(pinned && "sticky")}
            style={layout ? { top: layout.top } : undefined}
          >
            <motion.div
              ref={(el) => {
                frameRef.current = el;
                inViewRef.current = el;
              }}
              style={pinned ? { y: lift, scale } : undefined}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="overflow-hidden rounded-[2.25rem] border border-border bg-white/80 shadow-[0_50px_100px_-60px_rgba(24,24,27,0.45)] backdrop-blur lg:grid lg:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]"
            >
              <MobileCapabilityTabs {...menuProps} refs={pillRefs} />
              <DesktopCapabilityMenu {...menuProps} refs={tabRefs} scrub={pinned ? p : null} autoplayMs={AUTO_MS} running={running} />
              <CapabilityStage
                caps={caps}
                active={active}
                baseId={baseId}
                running={running}
                reduce={reduce}
                pinned={pinned}
                p={p}
                userPaused={userPaused}
                onTogglePause={() => setUserPaused((v) => !v)}
                onStep={(d) => go(active + d)}
              />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
