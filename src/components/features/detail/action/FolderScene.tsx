"use client";

import { createElement } from "react";
import { motion, useTransform } from "framer-motion";
import { FileArchive, FileSpreadsheet, FileText, Film, Image as ImageIcon, type LucideIcon } from "lucide-react";
import { between } from "@/components/features/overview/tourTimeline";
import { cn } from "@/lib/utils";
import { CapIcon, Copy, FRAME, SHADOW, useCome, useShow, type SceneProps } from "./ActionStage";
import { FilesBoard, fileTone } from "./files/FilesBoard";

const ASPECT = 2;

/** The files around the folder: where each one floats, from the folder's middle, in % of the folder. */
const LOOSE: { type: string; name: string; colour: string; icon: LucideIcon; x: number; y: number; tilt: number }[] = [
  { type: "PDF", name: "Q4-launch", colour: "#d8433b", icon: FileText, x: -57, y: -26, tilt: -10 },
  { type: "PNG", name: "hero-banner", colour: "#8a4fd3", icon: ImageIcon, x: -60, y: 8, tilt: 7 },
  { type: "ZIP", name: "design-assets", colour: "#d08a00", icon: FileArchive, x: -56, y: 38, tilt: -6 },
  { type: "XLSX", name: "budget", colour: "#1c8a4e", icon: FileSpreadsheet, x: 57, y: -30, tilt: 9 },
  { type: "MP4", name: "walkthrough", colour: "#26324a", icon: Film, x: 60, y: 5, tilt: -8 },
  { type: "DOCX", name: "onboarding", colour: "#2563c9", icon: FileText, x: 56, y: 37, tilt: 6 },
];

/** Files: a folder with loose files floating around it. It opens, pulls everything in, and hands out the next sheet. */
export function FolderScene(props: SceneProps) {
  const { caps, front, pos, goTo } = props;
  // The whole folder takes the colour of its open divider.
  const tones = caps.map((cap) => fileTone(cap.demo));
  const colour = tones[front];
  // The pocket leans towards you while sheets change.
  const lean = useTransform(pos, (v) => `perspective(1400px) rotateX(${(-34 * Math.sin(Math.PI * (v % 1))).toFixed(2)}deg)`);
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 [--pocket:10.75rem] [--w:min(calc(100vw-17rem),calc((100svh-11rem-var(--pocket))*2),76rem)] [@media(max-height:760px)]:[--pocket:8rem]">
      <div className="relative w-[calc(var(--w)+4rem)]">
        {LOOSE.map((file, i) => (
          <Loose key={file.type} file={file} index={i} pos={pos} />
        ))}
        <div className="relative flex gap-1.5 px-6">
          {/* There are too many dividers to name them all, so only the open one is wide enough for its title. */}
          {caps.map((cap, i) => (
            <button
              key={cap.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={cap.title}
              title={cap.title}
              aria-current={i === front ? "step" : undefined}
              className={cn("focus-ring flex h-12 min-w-0 basis-0 cursor-pointer items-start justify-center gap-2 rounded-t-2xl px-3 pt-2 text-sm leading-5 font-semibold text-[#fff] transition-[transform,flex-grow] duration-500 ease-(--ease-out)", i === front ? "grow-[4]" : "grow translate-y-3 hover:translate-y-1.5")}
              style={{ background: tones[i] }}
            >
              <CapIcon cap={cap} className="mt-0.5 h-4 w-4 shrink-0" />
              {i === front ? <span className="truncate">{cap.title}</span> : null}
            </button>
          ))}
        </div>
        <div className="relative px-8 pt-5">
          <div aria-hidden className={cn("absolute inset-0 rounded-3xl", SHADOW)}>
            <Coats tones={tones} front={front} paint={(tab) => `linear-gradient(170deg, color-mix(in srgb, ${tab} 82%, #fff), ${tab} 55%)`} />
          </div>
          <div className="relative w-(--w)" style={{ aspectRatio: ASPECT }} />
          {/* The sheets are cut off at the folder's lower edge, so they really go into it. */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute top-5 left-8 w-(--w)" style={{ aspectRatio: ASPECT }}>
              {caps.map((cap, i) => (
                <Sheet key={cap.title} {...props} index={i} />
              ))}
            </div>
          </div>
          <motion.div className="relative z-20 -mx-8 -mt-4 h-(--pocket) origin-bottom rounded-3xl px-8 pt-5 [@media(max-height:760px)]:pt-3 shadow-[0_-18px_36px_-14px_rgba(31,29,26,0.45)] will-change-transform" style={{ transform: lean }}>
            <Coats tones={tones} front={front} paint={(tab) => `linear-gradient(175deg, color-mix(in srgb, ${tab} 10%, #fff), color-mix(in srgb, ${tab} 34%, #fff))`} />
            <Copy caps={caps} accent={colour} front={front} row className="relative mx-auto max-w-4xl [&_p]:text-ink-2 [@media(max-height:760px)]:[&_div]:mt-2 [@media(max-height:760px)]:[&_h3]:text-xl [@media(max-height:760px)]:[&_p]:mt-0.5 [@media(max-height:760px)]:[&_p]:text-sm" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/** The folder in every tab's colour, one on top of the other. Only how clear they are changes, so nothing is painted again while scrolling. */
function Coats({ tones, front, paint }: { tones: string[]; front: number; paint: (tab: string) => string }) {
  return tones.map((tab, i) => <span key={tab} aria-hidden className="absolute inset-0 rounded-3xl transition-opacity duration-500 will-change-[opacity]" style={{ background: paint(tab), opacity: i <= front ? 1 : 0 }} />);
}

function Loose({ file, index, pos }: { file: (typeof LOOSE)[number]; index: number; pos: SceneProps["pos"] }) {
  // Out at rest; behind the folder, as if swallowed by it, half way to the next capability.
  const transform = useTransform(pos, (v) => {
    const pulled = Math.sin(Math.PI * between(v % 1, 0, 1)) ** 0.8;
    return `translate(${(file.x * (1 - pulled * 0.7)).toFixed(3)}%, ${(file.y * (1 - pulled * 0.7)).toFixed(3)}%) rotate(${(file.tilt * (1 + pulled * 5)).toFixed(2)}deg) scale(${(1 - pulled * 0.5).toFixed(3)})`;
  });
  return (
    <motion.div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center" style={{ transform }}>
      <div className="w-[7.5rem] animate-float-y rounded-2xl border border-line bg-[#fff] p-2.5 shadow-[var(--shadow-lift)]" style={{ animationDelay: `${index * -1.1}s` }}>
        <span className="grid h-16 place-items-center rounded-xl text-[#fff]" style={{ background: file.colour }}>
          {createElement(file.icon, { className: "h-8 w-8" })}
        </span>
        <span className="mt-2 block truncate text-xs font-semibold text-navy">{file.name}</span>
        <span className="block text-[10px] font-bold" style={{ color: file.colour }}>
          {file.type}
        </span>
      </div>
    </motion.div>
  );
}

function Sheet({ caps, index, pos, front, playing }: SceneProps & { index: number }) {
  const come = useCome(pos, index);
  const show = useShow(pos, index);
  const transform = useTransform(come, (v) => {
    const down = v < 1 ? 1 - between(v, 0.1, 0.95) : between(v, 1.05, 1.9);
    return down === 0 ? "none" : `translateY(${(down * 104).toFixed(3)}%) rotate(${(down * (v < 1 ? 5 : -5)).toFixed(3)}deg)`;
  });
  return (
    <motion.div inert={index !== front} className={cn(FRAME, SHADOW, "rounded-2xl border-[6px] border-[#fff]")} style={{ transform, ...show, zIndex: index }}>
      <FilesBoard id={caps[index].demo} playing={playing === index} />
    </motion.div>
  );
}
