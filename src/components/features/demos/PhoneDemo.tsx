"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { MoveHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { Demo, type DemoKey } from "@/components/features/demos";

/** Which part of the screen a phone shows first: 0 its left edge, 1 its right edge. The rest begin at the left. */
const START: Partial<Record<DemoKey, number>> = {
  chat: 1,
  thread: 1,
  actions: 1,
  broadcast: 1,
  reminder: 1,
  poll: 0.5,
  prejoin: 0.5,
  incoming: 0.5,
  guest: 0.5,
  screenshare: 0.3,
  annotate: 0.3,
};

/**
 * A live demo below its text. On a phone the whole app would be too small to read, so there it is drawn
 * larger, runs off the edge of the page, and is moved sideways with a finger. `children` replace the demo.
 */
export function PhoneDemo({ id, children }: { id: DemoKey; children?: ReactNode }) {
  const own = !!children;
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) * (own ? 0 : (START[id] ?? 0));
  }, [id, own]);
  return (
    <>
      <div ref={scroller} className="-mx-4 [scrollbar-width:none] overflow-x-auto overscroll-x-contain px-4 pb-5 sm:mx-0 sm:overflow-visible sm:p-0 [&::-webkit-scrollbar]:hidden">
        {/* The file journey needs a little more room before its three cards open up. */}
        <div className={cn("sm:w-auto", id === "encryption" ? "w-[42rem]" : "w-[38rem]")}>
          {children ?? <Demo id={id} />}
        </div>
      </div>
      <p className="flex items-center justify-center gap-1.5 text-[13px] font-medium text-muted sm:hidden">
        <MoveHorizontal aria-hidden className="h-4 w-4" /> Swipe to see the whole screen
      </p>
    </>
  );
}
