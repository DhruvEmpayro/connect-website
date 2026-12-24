import { useContext } from "react";
import { AnimatePresence, useInView } from "framer-motion";
import { DemoStill } from "@/components/features/demos/primitives";
import { useLoopClock } from "./CallPreJoinVisual";
import { useShown } from "./ConnectBento";
import { Toast } from "./MeetingHostDialogs";
import { ActionButton, PillTabs, SectionHeader } from "./SecurityParts";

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

export function SettingsPage({ pageRef, tab, title, subtitle, menu = false, action = null, toast = null, children }) {
  return (
    <div ref={pageRef} className="relative flex h-full min-h-0 flex-col gap-3 overflow-hidden bg-white p-4">
      <PillTabs active={tab} />
      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <SectionHeader title={title} subtitle={subtitle} menu={menu} action={action} />
        {children}
      </section>
      <AnimatePresence>{toast ? <Toast key={toast} text={toast} /> : null}</AnimatePresence>
    </div>
  );
}
