"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrolled } from "@/hooks/useScrolled";
import { smoothScrollTo } from "@/components/motion/ScrollChrome";
import { cn } from "@/lib/utils";

// Only downloaded when someone goes up.
const RocketRide = dynamic(() => import("@/components/layout/RocketRide").then((file) => file.RocketRide), { ssr: false });

/** Distance from the viewport bottom to the button's centre (bottom-5 + half of h-11). */
const BUTTON_CENTER_FROM_BOTTOM = 20 + 22;

/** True while the button sits over the dark footer. */
function useOverFooter() {
  const [overFooter, setOverFooter] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const footer = document.querySelector("footer");
      if (!footer) return;
      const top = footer.getBoundingClientRect().top;
      setOverFooter(top <= window.innerHeight - BUTTON_CENTER_FROM_BOTTOM);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return overFooter;
}

function UpButton({ onUp }: { onUp: () => void }) {
  const visible = useScrolled(480);
  const overFooter = useOverFooter();

  return (
    <button
      type="button"
      aria-label="Back to top"
      className={cn(
        "focus-ring fixed right-5 bottom-5 max-[374px]:right-3 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 hover:scale-105",
        overFooter
          ? "bg-white text-navy shadow-[0_8px_28px_rgba(255,255,255,0.18)] hover:bg-orange-500 hover:text-white"
          : "bg-navy text-white shadow-lg hover:bg-orange-500",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
      onClick={onUp}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

/** Goes to the top of the page, with the small person in a rocket next to it. */
export function BackToTop() {
  const reduce = useReducedMotion();
  const [flying, setFlying] = useState(false);
  const up = () => {
    smoothScrollTo(0);
    if (!reduce) setFlying(true);
  };
  return (
    <>
      <UpButton onUp={up} />
      {flying ? <RocketRide onDone={() => setFlying(false)} /> : null}
    </>
  );
}
