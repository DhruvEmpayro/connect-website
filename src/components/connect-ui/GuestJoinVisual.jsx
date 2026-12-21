import Image from "next/image";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { connectLogoUrl } from "@/config/brandLogos";
import { useShown } from "./ConnectBento";
import { useLoopClock } from "./CallPreJoinVisual";
import { CameraCheck, GuestButton, GUEST, InviteHeader, InviteStep, OtpStep, WaitingLobby } from "./GuestJoinParts";
import { HF_EASE } from "./tokens";

const CODE = "482916";

const AT = {
  press: 1500,
  otp: 2400,
  typing: 3600,
  verifying: 5600,
  verified: 6400,
  camera: 7600,
  enter: 9200,
  lobby: 9500,
  live: 12600,
  join: 14000,
  end: 15200,
};
const CYCLE = 16000;
const STILL = AT.lobby + 1200;
const DIGIT_MS = 320;

const guestAt = (t) => ({
  step: t < AT.otp ? "invite" : t < AT.verified ? "otp" : "verified",
  pressed: (t >= AT.press && t < AT.otp) || (t >= AT.enter && t < AT.lobby) || (t >= AT.join && t < AT.end),
  typed: Math.max(0, Math.min(6, Math.floor((t - AT.typing) / DIGIT_MS) + 1)),
  verifying: t >= AT.verifying && t < AT.verified,
  cameraOn: t >= AT.camera,
  inLobby: t >= AT.lobby,
  live: t >= AT.live,
  joining: t >= AT.join,
  level: t >= AT.verified && t % 2600 < 1500 ? 0.3 + 0.5 * Math.abs(Math.sin(t / 120)) : 0,
});

const ENTER = { opacity: 0, y: 12 };
const EXIT = { opacity: 0, y: -8, transition: { duration: 0.15 } };

function VerifiedStep({ s }) {
  return (
    <div className="grid items-start gap-4" style={{ gridTemplateColumns: "1.1fr 1fr" }}>
      <CameraCheck cameraOn={s.cameraOn} level={s.level} />
      <div className="space-y-2.5">
        <InviteHeader status={s.live ? "active" : "scheduled"} compact />
        <p className="flex items-center gap-1.5 text-[10.5px] font-medium text-emerald-700">
          <Icon icon="mdi:check-decagram" className="shrink-0 text-[14px]" />
          <span>
            Email verified · joining as <span className="font-semibold">{GUEST.name}</span>
          </span>
        </p>
        {s.inLobby && !s.live ? (
          <WaitingLobby />
        ) : s.live ? (
          <GuestButton icon="mdi:video-outline" pressed={s.pressed} busy={s.joining}>
            {s.joining ? "Joining…" : "Join Meeting Now"}
          </GuestButton>
        ) : (
          <GuestButton icon="mdi:door-open" pressed={s.pressed}>
            Enter Waiting Room
          </GuestButton>
        )}
      </div>
    </div>
  );
}

/** The outside guest's page: invite → emailed code → camera check → waiting room → "Join Meeting Now". */
export function GuestJoinVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;
  const s = guestAt(t);
  const wide = s.step === "verified";

  return (
    <div
      ref={ref}
      className="flex h-full min-h-0 flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl border border-slate-200/80 bg-[#f7f9fc] px-4 py-3 shadow-[0_30px_60px_-36px_rgba(15,23,42,0.7)]"
    >
      <Image src={connectLogoUrl} alt="Connect" width={160} height={40} className="h-6 w-auto shrink-0 object-contain" draggable={false} />
      <motion.section
        initial={false}
        animate={{ width: wide ? 720 : 380 }}
        transition={{ duration: 0.4, ease: HF_EASE }}
        className="max-w-full shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={s.step} initial={reduce ? false : ENTER} animate={{ opacity: 1, y: 0 }} exit={EXIT} transition={{ duration: 0.3, ease: HF_EASE }}>
            {s.step === "invite" ? <InviteStep pressed={s.pressed} sending={t >= AT.press + 300} /> : null}
            {s.step === "otp" ? <OtpStep typed={s.typed} code={CODE} verifying={s.verifying} /> : null}
            {s.step === "verified" ? <VerifiedStep s={s} /> : null}
          </motion.div>
        </AnimatePresence>
      </motion.section>
    </div>
  );
}
