import { AnimatePresence, motion, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { useLoopClock } from "./CallPreJoinVisual";
import { ModalShell, Toast } from "./MeetingHostDialogs";
import { PASSWORD_SCENE_MS, PasswordPanel } from "./SecurityPasswordPanel";
import {
  DEVICES_SCENE_MS,
  DEVICE_AT,
  DevicesPanel,
  PIN_SCENE_MS,
  PinPanel,
  SignOutDialogBody,
  TFA,
  TFA_SCENE_MS,
  TwoFactorPanel,
} from "./SecurityOtherPanels";
import { ActionButton, NavRail, PillTabs, SectionHeader } from "./SecurityParts";
import { HF_EASE } from "./tokens";

const SCENES = [
  { id: "password", len: PASSWORD_SCENE_MS, Panel: PasswordPanel },
  { id: "pin", len: PIN_SCENE_MS, Panel: PinPanel },
  { id: "devices", len: DEVICES_SCENE_MS, Panel: DevicesPanel },
  { id: "2fa", len: TFA_SCENE_MS, Panel: TwoFactorPanel },
];
const STARTS = SCENES.reduce((acc, s, i) => [...acc, i ? acc[i - 1] + SCENES[i - 1].len : 0], []);
const CYCLE = STARTS[STARTS.length - 1] + SCENES[SCENES.length - 1].len;
const STILL = 6900;
const NAV_LEAD = 700;

const between = (t, a, b) => t >= a && t < b;

/** Settings → Security in the Connect app: change the password, set a PIN, review devices and set the 2FA policy. */
export function SecuritySettingsVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;

  const index = Math.max(0, STARTS.findLastIndex((s) => t >= s));
  const scene = SCENES[index];
  const local = t - STARTS[index];
  const next = SCENES[(index + 1) % SCENES.length];
  const hotId = scene.len - local < NAV_LEAD ? next.id : null;
  const { Panel } = scene;

  const signOutOpen = scene.id === "devices" && between(local, DEVICE_AT.modal, DEVICE_AT.gone);
  const toast =
    scene.id === "devices" && between(local, DEVICE_AT.gone, DEVICE_AT.gone + 1800)
      ? "Signed out"
      : scene.id === "2fa" && between(local, TFA.saved, TFA.saved + 1800)
        ? "2FA policy updated"
        : null;

  return (
    <div ref={ref} className="relative flex h-full min-h-0 flex-col gap-3 overflow-hidden bg-white p-4">
      <PillTabs />
      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <SectionHeader />
        <div className="flex min-h-0 flex-1 gap-3 overflow-hidden py-4 pl-2 pr-3">
          <NavRail active={scene.id} hotId={hotId} />
          <motion.div key={scene.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: HF_EASE }} className="min-w-0 flex-1 overflow-hidden">
            <Panel t={local} />
          </motion.div>
        </div>
      </section>
      <AnimatePresence>
        {signOutOpen ? (
          <ModalShell
            key="signout"
            title="Sign out this device?"
            width={360}
            footer={
              <div className="flex w-full flex-col gap-2">
                <ActionButton tone="lightRed" wide hotNow={between(local, DEVICE_AT.confirm, DEVICE_AT.busy)} busy={local >= DEVICE_AT.busy}>
                  {local >= DEVICE_AT.busy ? "Signing out..." : "Sign out"}
                </ActionButton>
                <ActionButton tone="outline" wide>
                  Cancel
                </ActionButton>
              </div>
            }
          >
            <SignOutDialogBody />
          </ModalShell>
        ) : null}
        {toast ? <Toast key={toast} text={toast} /> : null}
      </AnimatePresence>
    </div>
  );
}
