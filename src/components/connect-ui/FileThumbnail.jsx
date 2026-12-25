"use client";

import { Icon } from "@iconify/react";
import { KINDS } from "./filesPageData";

/** Sky, far hill and near hill of each picture, all in the site's blues and teals. */
const SCENES = [
  ["#bfe3f7", "#5fb0da", "#17607f"],
  ["#c7d9fb", "#6d8fe8", "#2f4fa8"],
  ["#bfeee6", "#45b8a8", "#0f766e"],
  ["#d3e6f5", "#4f8fc0", "#0f4c81"],
];
const WAVE = [30, 55, 80, 45, 95, 60, 35, 75, 100, 50, 70, 40, 85, 55, 30, 65, 45];
const BARS = [45, 70, 55, 90, 75];

function Scene({ scene }) {
  const [sky, far, near] = SCENES[scene % SCENES.length];
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden>
      <rect width="160" height="90" fill={sky} />
      <circle cx="124" cy="39" r="10" fill="#fff" opacity="0.9" />
      <path d="M0 90V66L38 38l30 28 26-20 66 42Z" fill={far} opacity="0.8" />
      <path d="M0 90V78l46-15 40 16 42-20 32 16v15Z" fill={near} />
    </svg>
  );
}

/** The first page of a document, peeking up from the bottom of the card. */
function Page({ kind }) {
  return (
    <div className="absolute inset-x-[25%] top-[18%] bottom-0 overflow-hidden rounded-t-lg bg-white px-[7%] pt-[6%] shadow-[0_4px_16px_rgba(15,76,129,0.16)] transition-transform duration-300 group-hover:-translate-y-1.5">
      {kind === "sheet" ? (
        <>
          <span className="block h-[5px] w-2/5 rounded-full bg-emerald-500" />
          <div className="mt-[8%] flex h-[46%] items-end gap-[6%] border-b-2 border-slate-200">
            {BARS.map((h, i) => (
              <span key={i} className={`flex-1 rounded-t-[3px] ${i === 3 ? "bg-emerald-500" : "bg-emerald-200"}`} style={{ height: `${h}%` }} />
            ))}
          </div>
        </>
      ) : (
        <>
          <span className={`block h-[5px] w-1/2 rounded-full ${kind === "pdf" ? "bg-rose-500" : "bg-blue-500"}`} />
          {kind === "pdf" ? <span className="mt-[7%] block h-[24%] rounded bg-sky-100" /> : null}
          <div className="mt-[7%] space-y-[5px]">
            {["w-full", "w-11/12", "w-full", "w-3/5"].map((w, i) => (
              <span key={i} className={`block h-[4px] rounded-full bg-slate-200 ${w}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/** A look inside the file. It fills its box, on a card and in the preview alike. */
export function FileThumbnail({ file, large = false }) {
  const { kind, scene, length } = file;
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#eaf4fb]">
      {kind === "image" || kind === "video" ? <Scene scene={scene} /> : null}
      {kind === "video" ? (
        <span className="absolute inset-0 grid place-items-center bg-[#0b2a3f]/25">
          <span className={`grid place-items-center rounded-full bg-white/95 text-[#0f4c81] shadow-lg transition-transform duration-300 group-hover:scale-110 ${large ? "h-16 w-16 text-[36px]" : "h-10 w-10 text-[24px]"}`}>
            <Icon icon="mdi:play" aria-hidden />
          </span>
        </span>
      ) : null}
      {kind === "audio" ? (
        <span className="absolute inset-x-[16%] inset-y-[24%] flex items-center gap-[2.5%]">
          {WAVE.map((h, i) => (
            <span key={i} className={`flex-1 rounded-full ${i < 7 ? "bg-[#0078d4]" : "bg-[#9fcbea]"}`} style={{ height: `${h}%` }} />
          ))}
        </span>
      ) : null}
      {kind === "archive" ? (
        <span className="absolute inset-0 grid place-items-center">
          <Icon icon="mdi:folder-zip" className={`text-amber-400 transition-transform duration-300 group-hover:scale-110 ${large ? "text-[110px]" : "text-[56px]"}`} aria-hidden />
        </span>
      ) : null}
      {kind === "pdf" || kind === "sheet" || kind === "doc" ? <Page kind={kind} /> : null}
      {length ? <span className="absolute right-2 bottom-2 rounded-md bg-[#0b2a3f]/80 px-1.5 py-0.5 text-[10.5px] font-semibold text-white">{length}</span> : null}
      {large ? null : (
        <span className="absolute top-2 left-2 grid h-7 w-7 place-items-center rounded-lg bg-white shadow-sm">
          <Icon icon={KINDS[kind].icon} className={`text-[18px] ${KINDS[kind].box.split(" ")[1]}`} aria-hidden />
        </span>
      )}
    </div>
  );
}
