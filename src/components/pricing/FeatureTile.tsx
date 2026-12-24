import { createElement, type ReactNode } from "react";
import { ArrowDown, ArrowUp, CheckCheck, FileText, MousePointer2, Phone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlanView } from "@/lib/planData";
import { featureIcon, kindOf, type FeatureKind } from "./featureKinds";

const BUBBLE = "rounded-xl px-3 py-1.5 text-[13px] font-medium whitespace-nowrap shadow-sm";
const MINE = cn(BUBBLE, "rounded-br-sm bg-[#17607f] text-[#fff]");
const THEIRS = cn(BUBBLE, "rounded-bl-sm bg-[#fff] text-[#12222c]");

const WAVE = [10, 20, 32, 18, 38, 26, 42, 22, 34, 14, 26, 12];
const PEOPLE = [
  ["A", "#e0785a"],
  ["R", "#3f8cb5"],
  ["S", "#3a9d6a"],
  ["M", "#8a6fc9"],
];

/** A small picture of each feature, as it looks in the app. */
const PICTURES: Record<FeatureKind, ReactNode> = {
  message: (
    <div className="grid gap-2">
      <span className={cn(THEIRS, "justify-self-start")}>Is the report ready?</span>
      <span className={cn(MINE, "ml-8 justify-self-end")}>Yes, sending it now</span>
    </div>
  ),
  voice: (
    <div className="flex items-center gap-3">
      <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-600 text-[#fff]">
        <Phone className="h-5 w-5" />
      </span>
      <span className="flex h-11 items-center gap-1">
        {WAVE.map((h, i) => (
          <span key={i} className="w-1 rounded-full bg-[#17607f] motion-safe:animate-pulse" style={{ height: h, animationDelay: `${i * 130}ms` }} />
        ))}
      </span>
    </div>
  ),
  file: (
    <div className="flex items-center gap-3 rounded-xl bg-[#fff] py-2.5 pr-5 pl-2.5 shadow-sm">
      <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#e0785a] text-[#fff]">
        <FileText className="h-5 w-5" />
      </span>
      <span className="text-left text-[13px] leading-tight font-semibold text-[#12222c]">
        Proposal.pdf
        <span className="mt-1 block text-xs font-medium text-[#6b6459]">2.4 MB</span>
      </span>
    </div>
  ),
  transfer: (
    <div className="grid w-44 gap-2.5">
      {[ArrowUp, ArrowDown].map((Icon, i) => (
        <span key={i} className="flex items-center gap-2.5 rounded-xl bg-[#fff] p-2 shadow-sm">
          <span className={cn("grid h-7 w-7 place-items-center rounded-full text-[#fff]", i ? "bg-emerald-600" : "bg-[#17607f]")}>
            <Icon className="h-4 w-4" />
          </span>
          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#dfe8ec]">
            <span className={cn("block h-full rounded-full", i ? "w-full bg-emerald-600" : "w-3/5 bg-[#17607f]")} />
          </span>
        </span>
      ))}
    </div>
  ),
  screen: (
    <div className="relative">
      <div className="w-36 overflow-hidden rounded-lg border-[3px] border-[#12222c] bg-[#fff]">
        <div className="flex h-14 items-end justify-center gap-1.5 px-3 pt-2">
          {[45, 70, 55, 95].map((h) => (
            <span key={h} className="w-4 rounded-t bg-[#3f8cb5]" style={{ height: `${h}%` }} />
          ))}
        </div>
        <p className="bg-emerald-600 py-0.5 text-center text-[11px] font-semibold text-[#fff]">You are sharing</p>
      </div>
      <MousePointer2 className="absolute -right-2 bottom-3 h-5 w-5 fill-[#e0785a] text-[#fff]" />
    </div>
  ),
  status: (
    <div className={cn(MINE, "flex items-end gap-2")}>
      See you at 3
      <CheckCheck className="h-4 w-4 text-[#8fcbe8]" strokeWidth={2.6} />
    </div>
  ),
  group: (
    <div className="flex">
      {PEOPLE.map(([letter, colour]) => (
        <span key={letter} className="-ml-3 grid h-12 w-12 place-items-center rounded-full border-[3px] border-[#fff] text-lg font-bold text-[#fff] first:ml-0" style={{ background: colour }}>
          {letter}
        </span>
      ))}
    </div>
  ),
  ai: (
    <div className="grid justify-items-start gap-2">
      <span className={cn(THEIRS, "text-[#6b6459] line-through")}>send file fast</span>
      <span className={cn(MINE, "flex items-center gap-2")}>
        <Sparkles className="h-4 w-4 text-[#ffd48a]" /> Could you send the file today?
      </span>
    </div>
  ),
};

/** One feature with its picture above (`tall`) or beside the name (`wide`), or as a single `line` with an icon. */
export function FeatureTile({ feature, icons, shape }: { feature: string; icons: PlanView["icons"]; shape: "tall" | "wide" | "line" }) {
  const kind = kindOf(feature);
  const icon = (className: string) => createElement(featureIcon(feature, icons), { className, "aria-hidden": true });
  const wide = shape === "wide";
  if (shape === "line")
    return (
      <li className="flex items-center gap-2.5 rounded-2xl border border-[#17607f]/20 bg-[#fffdf8] py-2 pr-4 pl-2 font-bold text-[#12222c] shadow-sm">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#17607f] text-[#fff]">
          {icon("h-5 w-5")}
        </span>
        {feature}
      </li>
    );
  return (
    <li className={cn("flex overflow-hidden rounded-3xl border border-[#17607f]/15 bg-[#fffdf8] shadow-[0_22px_40px_-26px_rgba(18,34,44,0.6)]", wide ? "h-[min(15svh,8.5rem)] items-stretch" : "h-[min(32svh,17rem)] w-60 flex-col xl:w-64")}>
      <div aria-hidden className={cn("grid place-items-center bg-[radial-gradient(circle_at_30%_20%,#eef7fc,#c5e2f1)]", wide ? "px-4" : "flex-1")}>
        {kind ? PICTURES[kind] : <span className="grid h-20 w-20 place-items-center rounded-3xl bg-[#17607f] text-[#fff] shadow-lg">{icon("h-10 w-10")}</span>}
      </div>
      <p className={cn("flex items-center justify-center gap-2.5 text-left leading-tight font-bold text-[#12222c]", wide ? "max-w-44 px-4" : "min-h-20 px-4 py-4 text-lg")}>
        {feature}
      </p>
    </li>
  );
}
