"use client";

import Link from "next/link";
import { ArrowRight, Gift } from "lucide-react";
import { LAUNCH_OFFER } from "@/config/offer";
import { useOfferOpen } from "@/hooks/useOffer";
import { cn } from "@/lib/utils";

/** The launch offer in one line. Shows nothing once the offer is over. */
export function OfferChip({ href, initialOpen, className }: { href: string; initialOpen: boolean; className?: string }) {
  if (!useOfferOpen(initialOpen)) return null;
  return (
    <Link
      href={href}
      className={cn("focus-ring group inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full border border-[#17607f]/25 bg-[#e6f0f4] py-1.5 pr-4 pl-1.5 text-left text-sm leading-snug font-semibold text-navy transition-colors hover:border-[#17607f]/60", className)}
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#17607f] text-[#fff]">
        <Gift className="h-4 w-4" aria-hidden />
      </span>
      <span>
        Free for the first {LAUNCH_OFFER.totalSpots} clients
        <span className="font-medium text-muted max-sm:block"> <span aria-hidden className="max-sm:hidden">· </span>Register by {LAUNCH_OFFER.registerByDay}</span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-[#17607f] transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}
