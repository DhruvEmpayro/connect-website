"use client";

import { cn } from "@/lib/utils";
import { Buddy, type Look } from "../action/Buddy";
import { FlowHeading, STAGE, StepWords, type FlowProps } from "./FlowStage";

const PEOPLE: Look[] = [
  { skin: "#f2c6a0", hair: "#3b2a20", top: "#0f445a", style: "short" },
  { skin: "#c98f68", hair: "#231815", top: "#3d93c2", style: "long" },
  { skin: "#8d5a3c", hair: "#17110f", top: "#7cafbd", style: "curly" },
  { skin: "#f6d3b5", hair: "#8a5a34", top: "#17607f", style: "bun" },
  { skin: "#d9a47c", hair: "#2b1d17", top: "#5aa9c9", style: "short" },
  { skin: "#eebd96", hair: "#4a2f22", top: "#0c3646", style: "long" },
];

/** The table is the top of a very wide ellipse: how high it stands and how it falls off to the sides. */
const TOP = 49;
const HALF_W = 66;
const DROP = 52;
const seatX = (i: number, count: number) => 8 + (i * 84) / (count - 1);
const edgeY = (x: number) => TOP + DROP * (1 - Math.sqrt(1 - ((x - 50) / HALF_W) ** 2));

/** Group calls: one big round table. Somebody new sits down with every step, and whoever came last is speaking. */
export function TableFlow({ title, steps, at, goTo }: FlowProps) {
  return (
    <div className={STAGE}>
      <div className="absolute inset-0 overflow-hidden rounded-[2.5rem] bg-[linear-gradient(#d3e8ef,#eef6f9)]">
        <FlowHeading title={title} className="absolute inset-x-0 top-[3.5cqh] text-center" />

        {steps.map((step, i) => {
          const x = seatX(i, steps.length);
          const here = i <= at;
          const live = i === at;
          const Icon = step.icon;
          return (
            <button
              key={step.title}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show step ${i + 1}: ${step.title}`}
              className="focus-ring absolute h-[27cqh] w-[27cqh] cursor-pointer rounded-3xl"
              style={{ left: `calc(${x}cqw - 13.5cqh)`, top: `calc(${edgeY(x).toFixed(2)}cqh - 23.5cqh)` }}
            >
              {/* The empty chair that is waiting. */}
              <span aria-hidden className={cn("absolute inset-x-[17%] top-[26%] bottom-0 rounded-t-[2.5rem] border-[3px] border-b-0 border-dashed border-[#17607f]/40 bg-[#fff]/40 transition-opacity duration-500", here && "opacity-0")} />
              <span aria-hidden className={cn("absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.34,1.45,0.5,1)]", here ? (live ? "origin-bottom scale-[1.12]" : "") : "translate-y-[130%]")}>
                <Buddy look={PEOPLE[i % PEOPLE.length]} talking={live} className="h-full w-full" />
              </span>
              <span
                aria-hidden
                className={cn(
                  "absolute top-[2%] right-[-6%] grid h-[8.5cqh] w-[8.5cqh] origin-bottom-left place-items-center rounded-full rounded-bl-md transition-[transform,opacity,background-color,color] duration-500 ease-[cubic-bezier(0.34,1.45,0.5,1)]",
                  live ? "bg-[#17607f] text-[#fff] delay-200" : "bg-[#fff] text-[#17607f]",
                  here ? "" : "scale-0 opacity-0",
                )}
              >
                <Icon className="h-1/2 w-1/2" />
              </span>
            </button>
          );
        })}

        <div aria-hidden className="absolute rounded-[50%] bg-[#0c3f54]" style={{ left: `${50 - HALF_W}cqw`, width: `${HALF_W * 2}cqw`, top: `${TOP}cqh`, height: `${DROP * 2}cqh` }} />
        <div aria-hidden className="absolute rounded-[50%] bg-[radial-gradient(60%_70%_at_50%_20%,#2b86aa,#17607f_70%)]" style={{ left: `${50 - HALF_W}cqw`, width: `${HALF_W * 2}cqw`, top: `${TOP + 2.2}cqh`, height: `${DROP * 2}cqh` }} />

        <StepWords steps={steps} at={at} dark className="absolute top-[60cqh] left-1/2 w-[min(50rem,70cqw)] -translate-x-1/2 text-center" />
        <p aria-hidden className="absolute inset-x-0 bottom-[3.5cqh] text-center text-[15px] font-semibold text-[#fff]/80">
          {at + 1} {at ? "people" : "person"} at the table
        </p>
      </div>
    </div>
  );
}
