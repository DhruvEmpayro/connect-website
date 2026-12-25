import { useContext, useEffect, useRef } from "react";
import { AnimatePresence, animate, motion, useInView, useMotionValue } from "framer-motion";
import { DemoStill } from "@/components/features/demos/primitives";
import { useLoopClock } from "./CallPreJoinVisual";
import { useShown } from "./ConnectBento";
import { Toast } from "./MeetingHostDialogs";
import { ActionButton, PillTabs, SectionHeader } from "./SecurityParts";
import { HF_EASE } from "./tokens";

/* The Settings page around one section (pill tabs, section title, save button), drawn after Connect-Frontend's ChatSettingsWorkspace. */

/** The page's looping clock in ms. Frozen at `still` for sizer copies and reduced motion. */
export function useSettingsClock(cycle, still) {
  const frozen = useContext(DemoStill);
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const stop = Boolean(reduce || frozen);
  const ms = useLoopClock(show && onScreen && !stop);
  return [ref, stop ? still : ms % cycle, stop];
}

/** The header's save button at time t, from the scene's { dirty, press, busy, saved } times. */
export function SaveButton({ t, at, label = "Save Changes" }) {
  const busy = t >= at.busy && t < at.saved;
  return (
    <ActionButton disabled={t < at.dirty || t >= at.saved} hotNow={t >= at.press && t < at.busy} busy={busy}>
      {busy ? "Saving…" : label}
    </ActionButton>
  );
}

/** Cards longer than the page. It scrolls itself to card number `stage`, the one being worked on. */
export function ScrollingCards({ stage, reduce, children }) {
  const viewRef = useRef(null);
  const pageRef = useRef(null);
  const y = useMotionValue(0);
  useEffect(() => {
    const view = viewRef.current;
    const page = pageRef.current;
    const target = page?.children[stage];
    if (!view || !target) return undefined;
    const lowest = Math.max(0, page.offsetHeight - view.clientHeight);
    const to = -Math.min(lowest, stage ? target.offsetTop - page.offsetTop : 0);
    const run = animate(y, to, { duration: reduce ? 0 : 0.9, ease: HF_EASE });
    return () => run.stop();
  }, [stage, reduce, y]);
  return (
    <div ref={viewRef} className="relative min-h-0 flex-1 overflow-hidden">
      <motion.div ref={pageRef} style={{ y }} className="space-y-5 px-5 py-4">
        {children}
      </motion.div>
    </div>
  );
}

/** `side`: a card to the left of the section. */
export function SettingsPage({ pageRef, tab, title, subtitle, menu = false, action = null, toast = null, side = null, children }) {
  return (
    <div ref={pageRef} className="relative flex h-full min-h-0 flex-col gap-3 overflow-hidden bg-white p-4">
      <PillTabs active={tab} />
      <div className="flex min-h-0 flex-1 gap-3">
        {side}
        <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <SectionHeader title={title} subtitle={subtitle} menu={menu} action={action} />
          {children}
        </section>
      </div>
      <AnimatePresence>{toast ? <Toast key={toast} text={toast} /> : null}</AnimatePresence>
    </div>
  );
}
