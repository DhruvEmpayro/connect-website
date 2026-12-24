"use client";

import { createElement, startTransition, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { Check, MonitorPlay } from "lucide-react";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Story } from "@/config/featureStories";
import { cn } from "@/lib/utils";
import { FittedDemo } from "./FittedDemo";
import { pointIcon } from "./storyPointIcons";

type Cap = Story["capabilities"][number];

/** How far to scroll for each capability, in svh. */
const STEP = 55;
/** Where the tabs stop under the menu, in px. */
const TOP = 82;
/** The tab's highlight and the screens change in this time. A demo starts playing after it, so nothing else runs meanwhile. */
const CHANGE_MS = 500;
/** Width to height of the screen. */
const ASPECT = 2;

/** Tabs over one live screen. Once they reach the menu they stay there, and scrolling opens the capabilities one after the other. */
export function CapabilityApp({ caps, accent }: { caps: Cap[]; accent: string }) {
  const screen = useRef<HTMLDivElement>(null);
  const near = useInView(screen, { margin: "150% 0px", once: true });
  const inView = useInView(screen, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(0);
  const cap = caps[active];

  const track = useRef<HTMLDivElement>(null);
  const way = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  // After a click the page glides to that tab; the ones it passes on the way stay closed.
  const goal = useRef<number | null>(null);
  useMotionValueEvent(scrollY, "change", () => {
    if (!track.current || !way.current) return;
    const gone = (TOP - track.current.getBoundingClientRect().top) / way.current.offsetHeight;
    const at = Math.max(0, Math.min(caps.length - 1, Math.floor(gone * caps.length)));
    if (goal.current !== null && goal.current !== at) return;
    goal.current = null;
    setActive(at);
  });
  useEffect(() => {
    // Scrolling by hand ends the glide.
    const release = () => {
      goal.current = null;
    };
    const events = ["wheel", "touchmove", "keydown"] as const;
    for (const event of events) window.addEventListener(event, release, { passive: true });
    return () => {
      for (const event of events) window.removeEventListener(event, release);
    };
  }, []);

  const pick = (i: number) => {
    if (!track.current || !way.current) return;
    goal.current = i;
    setActive(i);
    smoothScrollTo(track.current.getBoundingClientRect().top + window.scrollY - TOP + (way.current.offsetHeight * (i + 0.5)) / caps.length);
  };

  useEffect(() => {
    const id = setTimeout(() => startTransition(() => setPlaying(active)), CHANGE_MS);
    return () => clearTimeout(id);
  }, [active]);

  // Making a screen is slow, so they are made one by one before they are needed.
  const [made, setMade] = useState(0);
  useEffect(() => {
    if (!near || made >= caps.length) return;
    const id = setTimeout(() => startTransition(() => setMade(made + 1)), 200);
    return () => clearTimeout(id);
  }, [near, made, caps.length]);

  return (
    <section className="relative overflow-x-clip px-6 pt-14 pb-20">
      <div aria-hidden className="absolute inset-0" style={{ background: `radial-gradient(55% 45% at 50% 62%, ${accent}26, transparent 70%)` }} />
      <div className="relative text-center">
        <Eyebrow icon={MonitorPlay}>See it in action</Eyebrow>
        <h2 className="heading-display mt-3 text-5xl font-bold text-navy">Every capability, live.</h2>
      </div>

      <div ref={track} className="relative mt-6">
        <div className="sticky" style={{ top: TOP }}>
          <Tabs caps={caps} accent={accent} active={active} pick={pick} />

          <motion.div key={cap.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: CHANGE_MS / 1000, ease: "easeOut" }} className="mt-4 text-center">
            <p className="text-base text-pretty text-muted">{cap.text}</p>
            <ul className="mt-2.5 flex flex-wrap justify-center gap-2">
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

          {/* As wide as it can be while the tabs, the text and the whole screen still fit under the menu. */}
          <div
            ref={screen}
            className={cn(
              "relative mx-auto mt-5 w-[min(100%,86rem,max(44rem,calc((100svh-18.5rem)*2)))] overflow-hidden rounded-3xl border border-line-2 bg-[#fff] shadow-[0_50px_100px_-45px_rgba(31,29,26,0.55)]",
              // Up to seven tabs are one row there, which leaves more height.
              caps.length <= 7 && "2xl:w-[min(100%,86rem,max(44rem,calc((100svh-15.5rem)*2)))]",
            )}
            style={{ aspectRatio: ASPECT }}
          >
            {/* Only see-through, not hidden: the browser then has every screen painted before it is opened. */}
            {caps.map((item, i) => (
              <div
                key={item.title}
                inert={i !== active}
                className={cn("absolute inset-0 bg-[#fff] will-change-[opacity]", i === active ? "z-10 opacity-100" : "opacity-0")}
                // The new screen fades in over the old one, which only goes once it is covered.
                style={{ transition: i === active ? `opacity ${CHANGE_MS}ms ease-out` : `opacity 0s ${CHANGE_MS}ms` }}
              >
                {i < made || (near && i === active) ? <FittedDemo id={item.demo} still={!inView || i !== playing} aspect={ASPECT} /> : null}
              </div>
            ))}
          </div>
        </div>
        {/* The scroll the tabs are held for. */}
        <div ref={way} aria-hidden style={{ height: `${caps.length * STEP}svh` }} />
      </div>
    </section>
  );
}

const TAB = "flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold";
const LIST = "flex flex-wrap justify-center gap-2";

/**
 * The tabs are drawn twice: plain, and in colour on top. Only the active one of the coloured copy is
 * let through, and that window glides to the next tab, so its text changes colour exactly where it passes.
 *
 * The window is two boxes, one inside the other: the outer one cuts off at the left, the inner one at the
 * right. That way only transforms change, and the glide stays smooth while a screen is being drawn.
 */
function Tabs({ caps, accent, active, pick }: { caps: Cap[]; accent: string; active: number; pick: (i: number) => void }) {
  const list = useRef<HTMLUListElement>(null);
  const { width, tabs } = usePlaces(list);
  const at = tabs[active];
  const glide = (x: number, y: number) => ({ transform: `translate3d(${x}px, ${y}px, 0)`, transition: `transform ${CHANGE_MS}ms cubic-bezier(0.65, 0, 0.35, 1)` });
  const label = (cap: Cap) => (
    <>
      {createElement(pointIcon(cap.bullets[0])[0], { className: "h-4 w-4", "aria-hidden": true })}
      {cap.title}
    </>
  );
  return (
    <div className="relative mx-auto max-w-6xl 2xl:max-w-[92rem]">
      <ul ref={list} aria-label="Capabilities" className={LIST}>
        {caps.map((cap, i) => (
          <li key={cap.title}>
            <button type="button" aria-pressed={i === active} onClick={() => pick(i)} className={cn(TAB, "focus-ring cursor-pointer border-line-2 bg-[#fff] text-navy transition-colors hover:border-ink")}>
              {label(cap)}
            </button>
          </li>
        ))}
      </ul>
      {at ? (
        <div aria-hidden className="pointer-events-none absolute top-0 left-0 overflow-hidden rounded-full" style={{ width, height: at.height, ...glide(at.left, at.top) }}>
          <div className="h-full w-full overflow-hidden rounded-full" style={glide(at.right - width - at.left, 0)}>
            <div className={LIST} style={{ width, background: accent, ...glide(width - at.right, -at.top) }}>
              {caps.map((cap) => (
                <span key={cap.title} className={cn(TAB, "border-transparent text-[#fff]")}>
                  {label(cap)}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

type Place = { left: number; right: number; top: number; height: number };

/** Where each tab is in the list, also after the list has wrapped differently. */
function usePlaces(list: RefObject<HTMLUListElement | null>) {
  const [places, setPlaces] = useState<{ width: number; tabs: Place[] }>({ width: 0, tabs: [] });
  useLayoutEffect(() => {
    const el = list.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const tabs = Array.from(el.children, (child) => {
        const tab = child.getBoundingClientRect();
        return { left: tab.left - box.left, right: tab.right - box.left, top: tab.top - box.top, height: tab.height };
      });
      setPlaces({ width: box.width, tabs });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    for (const child of el.children) observer.observe(child);
    return () => observer.disconnect();
  }, [list]);
  return places;
}
