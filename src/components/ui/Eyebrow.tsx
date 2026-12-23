import type { ComponentType, ReactNode } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const LINE = "before:h-px before:w-4 before:shrink-0 before:bg-current before:opacity-60 before:content-[''] after:h-px after:w-4 after:shrink-0 after:bg-current after:opacity-60 after:content-[''] sm:before:w-7 sm:after:w-7";

/** The small label above a heading: spaced capitals between two lines. `dark` is for dark backgrounds. */
export function Eyebrow({ icon: Icon = Sparkles, dark = false, className, children }: { icon?: ComponentType<{ className?: string }>; dark?: boolean; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex max-w-full items-center gap-3 text-balance text-[11px] font-semibold tracking-[0.2em] uppercase sm:tracking-[0.26em]", LINE, dark ? "text-[#fff]/75" : "text-ink/70", className)}>
      <Icon className={cn("h-3.5 w-3.5 shrink-0", dark ? "text-[#8fcbe8]" : "text-orange-500")} aria-hidden />
      {children}
    </span>
  );
}
