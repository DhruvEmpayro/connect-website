"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Person } from "../messaging/boardKit";
import { CallTile, Face, Ic, Mouse, Pop, Pressed } from "./appKit";

export type PreviewSpot = "camera" | "speaker" | "mic" | "headset" | "go";
type Props = {
  on: boolean;
  title: string;
  who: Person;
  camera?: boolean;
  talking?: boolean;
  /** The speaker is being tried. */
  playing?: boolean;
  /** The three device pickers. `list`: the microphones are listed. `headset`: the headset is picked. */
  devices?: { list: boolean; headset: boolean };
  go: string;
  busy?: boolean;
  spot?: PreviewSpot;
  down?: boolean;
};

/** The window that comes before every call: look at yourself, try your devices, and go. */
export function Preview({ on, title, who, camera = true, talking = false, playing = false, devices, go, busy = false, spot, down = false }: Props) {
  const buttons: { at?: PreviewSpot; icon: string; label: string; red?: boolean }[] = [
    { icon: "material-symbols:mic-rounded", label: "Mic on" },
    { at: "camera", icon: camera ? "material-symbols:videocam-rounded" : "material-symbols:videocam-off-rounded", label: camera ? "Cam on" : "Cam off", red: !camera },
    { at: "speaker", icon: playing ? "mdi:volume-high" : "mdi:volume-medium", label: playing ? "Playing…" : "Speaker" },
    { icon: "mdi:image-filter-center-focus", label: "Effects" },
  ];
  const mic = devices?.headset ? "Headset" : "Laptop microphone";
  const pickers = [
    ["mdi:microphone", "Microphone", mic],
    ["mdi:video", "Camera", "HD webcam"],
    ["mdi:volume-high", "Speaker", devices?.headset ? "Headset" : "Laptop speaker"],
  ];
  return (
    <motion.div initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.25 }} className="absolute inset-0 z-20 grid place-items-center bg-[#0f172a]/45">
      <motion.div initial={false} animate={{ scale: on ? 1 : 0.9, y: on ? 0 : 30 }} transition={{ type: "spring", stiffness: 260, damping: 22 }} className="w-[700px] rounded-3xl bg-[#fff] text-slate-800 shadow-2xl">
        <span className="flex items-start justify-between border-b border-slate-200 px-7 py-4">
          <span>
            <span className="block text-[21px] font-semibold text-[#0078d4]">{title}</span>
            <span className="block text-[15.5px] text-slate-500">Preview camera &amp; test audio before you join</span>
          </span>
          <Ic i="mdi:close" size={25} className="text-slate-500" />
        </span>
        <div className="px-7 py-5">
          <div className="flex flex-col items-center gap-4 rounded-2xl py-5 text-[#fff] [background:linear-gradient(135deg,#0078d4,#005a9e,#003d6b)]">
            <span className="relative block h-[212px] w-[384px]">
              <span className="absolute inset-0 grid place-items-center">
                {talking ? <span className="absolute h-[136px] w-[136px] animate-ping rounded-full bg-[#fff]/20 [animation-duration:1.6s]" /> : null}
                <Face who={who} size={136} />
              </span>
              <motion.span initial={false} animate={{ clipPath: camera ? "circle(75% at 50% 50%)" : "circle(0% at 50% 50%)" }} transition={{ duration: 0.55, ease: "easeInOut" }} className="absolute -inset-2 block p-2">
                <CallTile who={who} you talking={talking} room="home" className="h-full" />
              </motion.span>
            </span>
            <span className="flex gap-3">
              {buttons.map(({ at, icon, label, red }) => (
                <span key={label} className="flex w-[84px] flex-col items-center gap-1.5 text-[14px] font-medium">
                  <Pressed on={Boolean(at) && spot === at} down={down} className={cn("grid h-[50px] w-[50px] place-items-center rounded-full shadow-md transition-colors duration-200", red ? "bg-[#ea4335]" : "bg-[#fff] text-[#0078d4]")}>
                    <Ic i={icon} size={25} className={at === "speaker" && playing ? "animate-pulse" : undefined} />
                  </Pressed>
                  {label}
                </span>
              ))}
            </span>
          </div>
          {devices ? (
            <span className="mt-4 grid grid-cols-3 gap-3.5">
              {pickers.map(([icon, label, now], i) => (
                <span key={label} className="relative">
                  <span className="mb-1 block text-[14px] font-medium text-slate-500">{label}</span>
                  <span className={cn("flex h-[42px] items-center gap-2 rounded-xl border px-3 text-[15px]", !i && devices.list ? "border-[#0078d4] shadow-[0_0_0_3px_rgba(0,120,212,0.15)]" : "border-slate-200")}>
                    <Ic i={icon} size={19} className="text-[#0078d4]" />
                    <span className="min-w-0 flex-1 truncate">{now}</span>
                    <Ic i={!i && devices.list ? "mdi:chevron-up" : "mdi:chevron-down"} size={19} className="text-slate-500" />
                  </span>
                  {i ? null : (
                    <>
                      <Mouse on={spot === "mic"} down={down} className="!top-[75%]" />
                      <Pop on={devices.list} from="below" className="absolute inset-x-0 bottom-[50px] z-30 rounded-2xl border border-slate-200 bg-[#fff] py-1.5 text-[15px] shadow-2xl">
                        {["Laptop microphone", "Headset"].map((name) => (
                          <span key={name} className={cn("relative flex items-center gap-2 px-3 py-2.5", name === mic ? "bg-blue-50 font-semibold text-[#0078d4]" : "text-slate-700")}>
                            <Ic i={name === mic ? "mdi:check-bold" : "mdi:microphone"} size={18} className="text-sky-600" /> {name}
                            {name === "Headset" ? <Mouse on={spot === "headset"} down={down} /> : null}
                          </span>
                        ))}
                      </Pop>
                    </>
                  )}
                </span>
              ))}
            </span>
          ) : null}
        </div>
        <span className="grid grid-cols-2 border-t border-slate-200 text-[17px] font-semibold">
          <span className="flex flex-col items-center gap-0.5 py-3 text-red-600">
            <Ic i="mdi:close" size={24} /> Decline
          </span>
          <span className="relative flex flex-col items-center gap-0.5 rounded-br-3xl bg-[#0078d4] py-3 text-[#fff]">
            <Ic i={busy ? "mdi:loading" : "mdi:headphones"} size={24} className={busy ? "animate-spin" : undefined} /> {busy ? "Connecting…" : go}
            <Mouse on={spot === "go"} down={down} />
          </span>
        </span>
      </motion.div>
    </motion.div>
  );
}
