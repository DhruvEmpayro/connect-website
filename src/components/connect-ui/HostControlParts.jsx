import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Av } from "./ConnectBento";

/* The host's dialogs and banner, drawn after HostInviteApprovalBanner, HostLeaveModal and the kick modal in Connect-Frontend. */

const hot = "ring-2 ring-[#8ab4f8]/70";

/** "Approve invites": a person someone asked to bring into the call; the host accepts or declines. */
export function InviteApprovalBanner({ name, by, acceptHot }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center px-3 pt-3"
      aria-hidden
    >
      <div
        className="w-full max-w-[440px] overflow-hidden rounded-xl border border-[#3c4043] shadow-[0_10px_32px_rgba(0,0,0,0.4)]"
        style={{ backgroundColor: "#303134", boxShadow: "0 10px 32px rgba(0,0,0,0.4)" }}
      >
        <div className="flex items-center gap-2 border-b border-[#3c4043] px-3 py-2">
          <Icon
            icon="mdi:account-plus"
            className="shrink-0 text-[16px] text-[#8ab4f8]"
          />
          <p className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-white">
            Approve invites
            <span className="ml-1.5 font-normal text-white/50">
              · 1 waiting
            </span>
          </p>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#8ab4f8] px-1 text-[10px] font-bold text-zinc-800">
            1
          </span>
          <Icon icon="mdi:close" className="text-[16px] text-white/45" />
        </div>
        <div className="flex items-center gap-2.5 px-2.5 py-2">
          <Av name={name} size="h-8 w-8 text-[12px]" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-[13px] font-medium text-white">
              {name}
            </p>
            <p className="truncate text-[11px] text-white/45">by {by}</p>
          </div>
          <span className="inline-flex h-7 items-center rounded-full px-2.5 text-[11.5px] font-medium text-white/70">
            Decline
          </span>
          <span
            className={`inline-flex h-7 items-center gap-1 rounded-full bg-[#8ab4f8] px-3 text-[11.5px] font-semibold text-zinc-800 transition-transform duration-200 ${
              acceptHot ? `scale-105 ${hot}` : ""
            }`}
          >
            <Icon icon="mdi:phone-outline" className="text-[14px]" />
            Accept
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/** The dim layer and dark dialog card every host dialog uses. */
export function HostDialog({ title, sub, children }) {
  return (
    <motion.div
      initial={{ backgroundColor: "rgba(0,0,0,0)" }}
      animate={{ backgroundColor: "rgba(0,0,0,0.8)" }}
      exit={{
        backgroundColor: "rgba(0,0,0,0)",
        transition: { duration: 0.15 },
      }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0 z-40 flex items-center justify-center p-4"
      aria-hidden
    >
      <motion.div
        initial={{ scale: 0.96, y: 10 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[400px] overflow-hidden rounded-3xl border border-white/[0.08] text-white ring-1 ring-white/10"
        style={{ maxWidth: 400, backgroundColor: "#252830", boxShadow: "0 32px 80px rgba(0,0,0,0.85)" }}
      >
        <div className="flex items-start justify-between gap-3 border-b border-white/[0.06] px-5 py-3.5">
          <div>
            <p className="text-[15px] font-semibold">{title}</p>
            <p className="mt-0.5 text-[11.5px] text-white/55">{sub}</p>
          </div>
          <Icon icon="mdi:close" className="mt-0.5 text-[20px] text-white/60" />
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function ChoiceRow({ icon, tone, title, sub, hotNow = false, red = false }) {
  return (
    <div
      className={`flex w-full items-center gap-3 rounded-xl border px-4 py-2.5 transition-colors duration-200 ${
        red
          ? "border-red-500/20 bg-red-500/10"
          : "border-sky-500/20 bg-sky-500/10"
      } ${hotNow ? (red ? "bg-red-500/20" : "bg-sky-500/20") : ""}`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-md ${tone}`}
      >
        <Icon icon={icon} className="text-[20px]" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-semibold">
          {title}
        </span>
        <span className="mt-0.5 block truncate text-[11.5px] text-white/55">
          {sub}
        </span>
      </span>
    </div>
  );
}

const StayRow = ({ children }) => (
  <p className="mt-1 py-2 text-center text-[13px] font-semibold text-white/55">
    {children}
  </p>
);

export function RemoveDialog({ name, confirmHot }) {
  return (
    <HostDialog
      title="Remove from Connect?"
      sub="They will be disconnected from this Connect immediately."
    >
      <div className="space-y-2 px-5 py-4">
        <ChoiceRow
          red
          hotNow={confirmHot}
          icon="mdi:phone-hangup"
          tone="bg-[#ea4335]"
          title={`Remove ${name}`}
          sub="Disconnect them from this Connect immediately"
        />
        <StayRow>Stay in Connect</StayRow>
      </div>
    </HostDialog>
  );
}

/** "You're the host" when leaving with others still in the call: end for everyone, or hand over host. */
export function LeaveDialog({
  step,
  candidates,
  selected,
  handHot,
  askHot,
  waitingFor,
}) {
  if (step === "waiting") {
    return (
      <HostDialog
        title="Waiting for acceptance"
        sub={`Waiting for ${waitingFor} to accept host…`}
      >
        <div className="space-y-4 px-5 py-5">
          <div className="flex justify-center">
            <Icon
              icon="mdi:loading"
              className="animate-spin text-[36px] text-sky-400 motion-reduce:animate-none"
            />
          </div>
          <p className="rounded-xl border border-white/10 py-2.5 text-center text-[13px] font-semibold text-white/80">
            Cancel request
          </p>
        </div>
      </HostDialog>
    );
  }
  if (step === "pick") {
    return (
      <HostDialog
        title="Hand over host"
        sub="Pick someone currently in this Connect. You’ll leave once they accept."
      >
        <div className="px-2 py-2">
          <div className="px-2">
            {candidates.map((p) => {
              const on = selected === p.name;
              return (
                <div
                  key={p.name}
                  className={`mb-1 flex items-center gap-3 rounded-xl border px-3 py-2 transition-colors duration-200 ${
                    on
                      ? "border-sky-500/30 bg-sky-500/10"
                      : "border-transparent"
                  }`}
                >
                  <Av name={p.name} size="h-8 w-8 text-[12px]" />
                  <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">
                    {p.name}
                  </span>
                  {on ? (
                    <Icon
                      icon="mdi:check-circle"
                      className="text-[20px] text-sky-400"
                    />
                  ) : (
                    <span className="h-5 w-5 rounded-full border border-white/20" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex gap-2 border-t border-white/[0.06] px-3 py-3">
            <span className="flex-1 rounded-xl border border-white/10 py-2 text-center text-[13px] font-semibold text-white/80">
              Back
            </span>
            <span
              className={`flex-1 rounded-xl bg-sky-600 py-2 text-center text-[13px] font-bold text-white shadow-sm transition-all duration-200 ${
                selected ? "" : "opacity-50"
              } ${askHot ? "scale-[1.03] bg-sky-500" : ""}`}
            >
              Ask to take host
            </span>
          </div>
        </div>
      </HostDialog>
    );
  }
  return (
    <HostDialog
      title="You’re the host"
      sub="Others are still in this Connect. End for everyone or hand host to someone else."
    >
      <div className="space-y-2 px-5 py-4">
        <ChoiceRow
          red
          icon="mdi:phone-hangup"
          tone="bg-[#ea4335]"
          title="End meeting for everyone"
          sub="All participants leave and the Connect closes"
        />
        <ChoiceRow
          hotNow={handHot}
          icon="mdi:account-arrow-right"
          tone="bg-sky-600"
          title="Hand over host"
          sub="Choose a person, then leave after they accept"
        />
        <StayRow>Stay in Connect</StayRow>
      </div>
    </HostDialog>
  );
}
