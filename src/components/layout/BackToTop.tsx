"use client";

import { ArrowUp } from "lucide-react";
import { useScrolled } from "@/hooks/useScrolled";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const visible = useScrolled(480);

  return (
    <button
      type="button"
      aria-label="Back to top"
      className={cn(
        "focus-ring fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-all duration-300",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
      onClick={() => smoothScrollTo(0)}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
