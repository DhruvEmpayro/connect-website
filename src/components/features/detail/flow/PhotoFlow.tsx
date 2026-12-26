"use client";

import type { ReactNode } from "react";
import { motion, useMotionTemplate, useTransform } from "framer-motion";
import { Check, Crop, FileSpreadsheet, FileText, Film, Image as ImageIcon, Music, Pencil, RotateCw, Search, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FlowHeading, STAGE, StepButtons, StepWords, type FlowProps } from "./FlowStage";

const [ATTACH, EDIT, SEND, OPEN, FIND] = [0, 1, 2, 3, 4];
const AT = [ATTACH, EDIT, SEND, OPEN, FIND];
/** The picture at each step, in cqh of the scene. It is one and the same picture all the way. */
const PHOTO_W = 48;
const PHOTO_H = 38;
const PLACES = { x: [0, 0, 0, 0, 0], y: [-3, -5, -2, 0, 7], scale: [0.86, 1.5, 0.8, 1.78, 0.54], rotate: [-7, 0, 0, 0, 0] };

const POP = { type: "spring", stiffness: 210, damping: 20 } as const;

/** Files: the journey of one picture. It drops into the message, is edited, flies off, opens large, and is found again among all the others. */
export function PhotoFlow({ title, steps, u, at, goTo }: FlowProps) {
  const x = useTransform(u, AT, PLACES.x);
  // A little hop on the way from one place to the next.
  const y = useTransform(u, (v) => {
    const i = Math.min(FIND - 1, Math.floor(v));
    return PLACES.y[i] + (PLACES.y[i + 1] - PLACES.y[i]) * (v - i) - Math.sin(Math.PI * (v - i)) * 9;
  });
  const scale = useTransform(u, AT, PLACES.scale);
  const rotate = useTransform(u, (v) => {
    const i = Math.min(FIND - 1, Math.floor(v));
    return PLACES.rotate[i] + (PLACES.rotate[i + 1] - PLACES.rotate[i]) * (v - i) + Math.sin(Math.PI * (v - i)) * (i % 2 ? -10 : 10);
  });
  const transform = useMotionTemplate`translate(${x}cqh, ${y}cqh) rotate(${rotate}deg) scale(${scale})`;

  return (
    <div className={STAGE}>
      <div className="absolute inset-0 flex items-center overflow-hidden rounded-[2.5rem] bg-[radial-gradient(48%_85%_at_69%_52%,#3d93b8,#17607f_62%,#0f4a63)]">
        <div className="relative z-20 flex w-[37cqw] shrink-0 flex-col pl-[3.5cqw]">
          <FlowHeading title={title} dark />
          <StepWords steps={steps} at={at} dark className="mt-[7cqh]" />
          <StepButtons steps={steps} at={at} goTo={goTo} dark className="mt-[5cqh]" />
        </div>

        <div aria-hidden className="relative flex h-full min-w-0 flex-1 items-center overflow-hidden [container-type:inline-size] [mask-image:linear-gradient(90deg,transparent,#000_3%)]">
          {/* Everything in here is measured in cqh of this box, so the scene keeps its shape on every screen. */}
          <div className="relative h-[min(100cqh,72cqw)] w-full [container-type:size]">
            <Shelf on={at === FIND} />
            <Neighbours on={at === OPEN} />
            <Flight on={at === SEND} />
            <Pile on={at === ATTACH} />

            <motion.div className="absolute top-1/2 left-1/2 z-10 will-change-transform" style={{ transform, width: `${PHOTO_W}cqh`, height: `${PHOTO_H}cqh`, marginLeft: `${-PHOTO_W / 2}cqh`, marginTop: `${-PHOTO_H / 2}cqh` }}>
              <Photo at={at} />
            </motion.div>

            <Box on={at === ATTACH} />
            <Tools on={at === EDIT} />
            <SearchBar on={at === FIND} />
          </div>
        </div>
      </div>
    </div>
  );
}

function Photo({ at }: { at: number }) {
  return (
    <div className="absolute inset-0 rounded-[2.2cqh] bg-[#fff] p-[1.2cqh] shadow-[0_4cqh_7cqh_-3cqh_rgba(2,25,35,0.85)]">
      <div className="relative h-full overflow-hidden rounded-[1.4cqh] bg-[linear-gradient(#a9dbf0,#eef8fc)]">
        <motion.svg viewBox="0 0 160 124" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" initial={false} animate={{ scale: at >= EDIT ? 1.16 : 1 }} transition={{ ...POP, delay: at === EDIT ? 0.5 : 0 }}>
          <circle cx="116" cy="34" r="12" fill="#fff" />
          <path d="M0 124V88l44-40 34 42 24-26 58 44v16Z" fill="#7cb9d3" />
          <path d="M0 124v-22l30-24 34 34 34-30 62 42Z" fill="#3d93c2" />
          <path d="M0 124v-10l40-12 44 12 40-10 36 12v8Z" fill="#17607f" />
          {/* A small house, so it is a place and not only hills. */}
          <path d="M62 106V92l11-9 11 9v14Z" fill="#fff" />
          <path d="m59 93 14-12 14 12" stroke="#0f445a" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M70 106v-8h6v8Z" fill="#0f445a" />
        </motion.svg>
        {/* The pencil goes round the house. */}
        <svg viewBox="0 0 160 124" className="absolute inset-0 h-full w-full" fill="none">
          <motion.path d="M52 100c-6-26 40-36 46-8s-40 32-46 8" stroke="#0f445a" strokeWidth={3} strokeLinecap="round" initial={false} animate={{ pathLength: at >= EDIT ? 1 : 0, opacity: at >= EDIT ? 1 : 0 }} transition={{ duration: 0.9, delay: at === EDIT ? 0.9 : 0 }} />
        </svg>
        <motion.div className="absolute inset-[7%] border border-dashed border-[#fff]" initial={false} animate={at === EDIT ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.12 }} transition={{ duration: 0.45, delay: at === EDIT ? 0.25 : 0 }}>
          {["-top-1 -left-1 border-t-4 border-l-4", "-top-1 -right-1 border-t-4 border-r-4", "-bottom-1 -left-1 border-b-4 border-l-4", "-right-1 -bottom-1 border-r-4 border-b-4"].map((corner) => (
            <span key={corner} className={cn("absolute h-[4cqh] w-[4cqh] border-[#fff]", corner)} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/** A sheet with the sign of its kind on it. */
const Sheet = ({ icon: Icon, className }: { icon: LucideIcon; className?: string }) => (
  <span className={cn("grid place-items-center rounded-[2.2cqh] bg-[#e9f4f8] text-[#17607f] shadow-[0_3cqh_5cqh_-3cqh_rgba(2,25,35,0.8)]", className)}>
    <Icon className="h-2/5 w-2/5" strokeWidth={1.6} />
  </span>
);

/** Step 1: four more files come down behind the picture… */
const PILE = [
  { icon: FileText, x: -37, y: 0, rotate: -16 },
  { icon: FileSpreadsheet, x: -17, y: -13, rotate: -4 },
  { icon: Film, x: 17, y: -14, rotate: 9 },
  { icon: Music, x: 37, y: -1, rotate: 18 },
];
function Pile({ on }: { on: boolean }) {
  return PILE.map(({ icon, x, y, rotate }, i) => (
    <motion.div key={x} className="absolute top-1/2 left-1/2 -mt-[17cqh] -ml-[14cqh] h-[34cqh] w-[28cqh]" initial={false} animate={on ? { x: `${x}cqh`, y: `${y}cqh`, rotate, opacity: 1 } : { x: `${x * 1.3}cqh`, y: "-70cqh", rotate: rotate * 3, opacity: 0 }} transition={{ ...POP, damping: 17, delay: on ? i * 0.09 : 0 }}>
      <Sheet icon={icon} className="h-full w-full" />
    </motion.div>
  ));
}
/** …and all of them land in this box. */
function Box({ on }: { on: boolean }) {
  return (
    <motion.div className="absolute bottom-[8cqh] left-1/2 z-10 -ml-[53cqh] h-[34cqh] w-[106cqh]" initial={false} animate={on ? { y: "0cqh", opacity: 1 } : { y: "50cqh", opacity: 0 }} transition={{ type: "spring", stiffness: 160, damping: 22 }}>
      <svg viewBox="0 0 106 34" className="absolute inset-0 h-full w-full drop-shadow-[0_2cqh_2cqh_rgba(2,25,35,0.4)]">
        <path d="M3 5.5Q2.4 2 6 2H34q2.4 0 3.6 2l1.6 2.6q1.2 2 3.6 2h20.4q2.4 0 3.6-2L68.4 4q1.2-2 3.6-2h28q3.6 0 3 3.5L98.5 29q-.7 4-4.7 4H12.2q-4 0-4.7-4Z" fill="#fff" />
      </svg>
      <span className="absolute inset-x-0 bottom-[8cqh] flex items-center justify-center gap-[1.6cqh] text-[4cqh] font-bold text-[#17607f]">
        <span className="grid h-[6.5cqh] w-[6.5cqh] place-items-center rounded-full bg-[#17607f] text-[#fff]">
          <Check className="h-3/5 w-3/5" strokeWidth={3} />
        </span>
        5 files added
      </span>
    </motion.div>
  );
}

/** Step 2: the tools take turns under the picture. */
function Tools({ on }: { on: boolean }) {
  return (
    <motion.div className="absolute bottom-[4cqh] left-1/2 z-20 flex -translate-x-1/2 gap-[1.2cqh] rounded-full bg-[#fff] p-[1.2cqh] shadow-[0_3cqh_5cqh_-2cqh_rgba(2,25,35,0.8)]" initial={false} animate={on ? { y: "0cqh", opacity: 1 } : { y: "24cqh", opacity: 0 }} transition={{ ...POP, delay: on ? 0.2 : 0 }}>
      {(
        [
          [Crop, "Crop"],
          [RotateCw, "Rotate"],
          [Pencil, "Draw"],
        ] as const
      ).map(([Icon, label], i) => (
        <span key={label} className="relative flex items-center gap-[1.2cqh] rounded-full px-[2.6cqh] py-[1.5cqh] text-[3cqh] font-semibold whitespace-nowrap text-[#17607f]">
          <motion.span className="absolute inset-0 rounded-full bg-[#17607f]/18" animate={on ? { opacity: [0, 1, 1, 0, 0] } : { opacity: 0 }} transition={on ? { duration: 3.6, times: [0, 0.05, 0.3, 0.36, 1], delay: i * 1.2, repeat: Infinity } : undefined} />
          <Icon className="relative h-[3.6cqh] w-[3.6cqh]" />
          <span className="relative">{label}</span>
        </span>
      ))}
    </motion.div>
  );
}

/** Step 3: the picture is on its way. A ring fills round it, and the chat goes on next to it. */
const STREAKS = [-52, -41, -30, 31, 43, 54];
function Flight({ on }: { on: boolean }) {
  return (
    <motion.div className="absolute inset-0" initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.35, delay: on ? 0.15 : 0 }}>
      {on
        ? STREAKS.map((x, i) => (
            <motion.span key={x} className="absolute top-0 left-1/2 w-[0.7cqh] rounded-full bg-[linear-gradient(#fff,transparent)]" style={{ marginLeft: `${x}cqh`, height: `${16 + (i % 3) * 7}cqh` }} initial={{ y: "-30cqh", opacity: 0.45 }} animate={{ y: "110cqh" }} transition={{ duration: 1.1 + (i % 3) * 0.3, delay: i * 0.17, repeat: Infinity, ease: "linear" }} />
          ))
        : null}
      <svg viewBox="0 0 100 100" className="absolute top-[48%] left-1/2 h-[74cqh] w-[74cqh] -translate-1/2 -rotate-90" fill="none">
        <circle cx="50" cy="50" r="46" fill="#fff" fillOpacity={0.1} stroke="#fff" strokeOpacity={0.25} strokeWidth={3.5} />
        {on ? <motion.circle cx="50" cy="50" r="46" stroke="#fff" strokeWidth={3.5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: [0, 0.3, 0.55, 1, 1] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} /> : null}
      </svg>
      <Say on={on} className="top-[12%] left-1/2 ml-[24cqh] rounded-bl-[0.8cqh] bg-[#fff] text-navy" delay={0.5}>
        Is the photo coming?
      </Say>
      <Say on={on} className="right-1/2 bottom-[10%] mr-[20cqh] rounded-br-[0.8cqh] bg-[#0c3646] text-[#fff]" delay={1.1}>
        Yes, uploading now
      </Say>
    </motion.div>
  );
}
const Say = ({ on, delay, className, children }: { on: boolean; delay: number; className: string; children: ReactNode }) => (
  <motion.span className={cn("absolute rounded-[3cqh] px-[3cqh] py-[2cqh] text-[3.1cqh] font-semibold whitespace-nowrap shadow-[0_2cqh_4cqh_-2cqh_rgba(2,25,35,0.8)]", className)} initial={false} animate={on ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }} transition={{ ...POP, delay: on ? delay : 0 }}>
    {children}
  </motion.span>
);

/** Step 4: the picture is open, and the files before and after it look in from the sides. */
function Neighbours({ on }: { on: boolean }) {
  return [FileText, FileSpreadsheet].map((icon, i) => {
    const side = i ? 1 : -1;
    return (
      <motion.div key={side} className="absolute top-1/2 left-1/2 -mt-[25cqh] -ml-[20cqh] h-[50cqh] w-[40cqh]" style={{ transformPerspective: 900 }} initial={false} animate={on ? { x: `${side * 45}cqh`, rotateY: side * -28, opacity: 0.85 } : { x: `${side * 95}cqh`, rotateY: side * -70, opacity: 0 }} transition={{ type: "spring", stiffness: 130, damping: 20, delay: on ? 0.15 : 0 }}>
        <Sheet icon={icon} className="h-full w-full" />
      </motion.div>
    );
  });
}

/** Step 5: everything ever shared. The place in the middle is left free for the picture. */
const KINDS = [FileText, ImageIcon, Film, FileSpreadsheet, Music];
const SHELF = Array.from({ length: 15 }, (_, i) => ({ col: (i % 5) - 2, row: Math.floor(i / 5) - 1 }));
function Shelf({ on }: { on: boolean }) {
  return SHELF.map(({ col, row }, i) =>
    col || row ? (
      <motion.div key={i} className="absolute top-1/2 left-1/2 -mt-[10.25cqh] -ml-[13cqh] h-[20.5cqh] w-[26cqh]" initial={false} animate={on ? { x: `${col * 28.5}cqh`, y: `${row * 23 + 7}cqh`, scale: 1, opacity: 0.42 } : { x: `${col * 50}cqh`, y: `${row * 46}cqh`, scale: 0.5, opacity: 0 }} transition={{ type: "spring", stiffness: 150, damping: 21, delay: on ? (Math.abs(col) + Math.abs(row)) * 0.06 : 0 }}>
        <Sheet icon={KINDS[(i * 2 + Math.floor(i / 5)) % KINDS.length]} className="h-full w-full" />
      </motion.div>
    ) : null,
  );
}

const QUERY = "site photo";
function SearchBar({ on }: { on: boolean }) {
  return (
    <>
      <motion.span className="absolute top-1/2 left-1/2 -mt-[4.5cqh] -ml-[14.5cqh] h-[23cqh] w-[29cqh] rounded-[2.4cqh] border-[0.8cqh] border-[#fff]" initial={false} animate={on ? { opacity: 1, scale: [1.5, 1, 1.05, 1] } : { opacity: 0, scale: 1.5 }} transition={{ duration: 0.6, delay: on ? 1.25 : 0 }} />
      <motion.div className="absolute top-[3cqh] left-1/2 z-20 flex h-[10cqh] w-[72cqh] -translate-x-1/2 items-center gap-[2cqh] rounded-full bg-[#fff] px-[3cqh] text-[3.8cqh] font-semibold text-navy shadow-[0_3cqh_5cqh_-2cqh_rgba(2,25,35,0.8)]" initial={false} animate={on ? { y: "0cqh", opacity: 1 } : { y: "-22cqh", opacity: 0 }} transition={POP}>
        <Search className="h-[5cqh] w-[5cqh] shrink-0 text-[#17607f]" strokeWidth={2.4} />
        <span>
          {QUERY.split("").map((letter, i) => (
            <motion.span key={i} initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ duration: 0.01, delay: on ? 0.4 + i * 0.075 : 0 }}>
              {letter}
            </motion.span>
          ))}
        </span>
        <motion.span className="ml-auto rounded-full bg-[#17607f]/12 px-[2cqh] py-[0.8cqh] text-[2.8cqh] text-[#17607f]" initial={false} animate={{ opacity: on ? 1 : 0 }} transition={{ delay: on ? 1.3 : 0 }}>
          1 found
        </motion.span>
      </motion.div>
    </>
  );
}
