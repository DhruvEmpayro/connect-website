"use client";

import { useEffect, useRef } from "react";
import { EDGE, Performer, type PerformerHandle } from "@/components/ui/Performer";
import { climb, pointAt, reachSaving, shrug } from "@/components/ui/jumperTurns";
import type { BillingCycle } from "@/config/pricing";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Room above the head for the jump at the saving. */
const HIGH = { ...EDGE, height: 175 };
/** The cards swing up first. */
const WAIT_MS = 1500;
/** The pointer has to stay this long on a plan, so that crossing the page does not send anyone running. */
const REST_MS = 130;
/** The jump for the saving is not cut short by a pointer on its way down to the plans. */
const JUMP_MS = 2600;
/** With nobody pointing at a plan, the person goes to the next one by themselves after this long. */
const STROLL_MS = 6500;

/** The small person on top of the plan cards. They point at the plan in use, and jump for the saving of yearly billing. */
export function PlanGuide({ cycle, popular }: { cycle: BillingCycle; popular: number }) {
  const box = useRef<HTMLDivElement>(null);
  const guide = useRef<PerformerHandle>(null);
  const shown = useRef(cycle);
  const busyUntil = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const list = box.current?.parentElement?.querySelector(":scope > ul");
    const cards = [...(list?.children ?? [])] as HTMLElement[];
    if (!cards.length) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = new AbortController();
    const { signal } = stop;
    let chosen = Math.max(0, popular);
    let touched = performance.now();
    // Only the cards of the first row can be stood on; for the others the person stays above their column.
    const middle = (card: HTMLElement) => {
      const area = card.getBoundingClientRect();
      return guide.current?.toUnits(area.left + area.width / 2) ?? 0;
    };
    const go = (card: HTMLElement) => {
      const x = guide.current?.x();
      if (x === null || x === undefined || performance.now() < busyUntil.current) return;
      chosen = cards.indexOf(card);
      touched = performance.now();
      guide.current?.play(pointAt(x, middle(card)));
    };
    // Cards below each other have nowhere to walk to.
    const stroll = setInterval(() => {
      const row = cards.filter((card) => card.offsetTop === cards[0].offsetTop);
      if (reduce || row.length < 2 || document.hidden || performance.now() - touched < STROLL_MS || cards.some((card) => card.matches(":hover, :focus-within"))) return;
      go(row[(chosen + 1) % row.length]);
    }, 1000);
    for (const card of cards) {
      card.addEventListener("pointerenter", () => {
        clearTimeout(timer);
        timer = setTimeout(go, REST_MS, card);
      }, { signal });
      card.addEventListener("pointerleave", () => clearTimeout(timer), { signal });
      card.addEventListener("focusin", (event) => (event.target as Element).matches(":focus-visible") && go(card), { signal });
    }
    // The cards move when the window changes, so the person goes back to the main one.
    let width = window.innerWidth;
    window.addEventListener("resize", () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      clearTimeout(timer);
      timer = setTimeout(go, 300, cards[popular] ?? cards[0]);
    }, { signal });
    return () => {
      clearInterval(stroll);
      clearTimeout(timer);
      stop.abort();
    };
  }, [popular, reduce]);

  useEffect(() => {
    if (shown.current === cycle) return;
    shown.current = cycle;
    const x = guide.current?.x();
    if (x === null || x === undefined || !box.current) return;
    if (cycle === "monthly") {
      busyUntil.current = 0;
      guide.current?.play(shrug(x));
      return;
    }
    const tag = document.querySelector("[data-saving]")?.getBoundingClientRect();
    const area = box.current.getBoundingClientRect();
    const place = tag ? Math.min(area.right - 40, Math.max(area.left + 40, tag.left + tag.width / 2)) : area.left + area.width / 2;
    busyUntil.current = performance.now() + JUMP_MS;
    guide.current?.play(reachSaving(x, guide.current.toUnits(place)));
  }, [cycle]);

  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10">
      <Performer ref={guide} first={arrive} view={HIGH} delay={WAIT_MS} className="inset-x-0 bottom-full -mb-0.5 h-28 w-full sm:h-35" />
    </div>
  );
}

/** Comes up on the plan most people take, or on the first one. */
const arrive = (stage: PerformerHandle) => {
  const card = document.querySelector("[data-popular]") ?? document.querySelector("[data-plan]");
  const area = card?.getBoundingClientRect();
  return climb(area ? stage.toUnits(area.left + area.width / 2) : 0);
};
