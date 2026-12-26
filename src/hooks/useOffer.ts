"use client";

import { useSyncExternalStore } from "react";
import { isOfferOpen } from "@/config/offer";

const MINUTE = 60_000;
const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 10_000);
  return () => window.clearInterval(timer);
};
const thisMinute = () => Math.floor(Date.now() / MINUTE) * MINUTE;

/** The current time, to the minute. `null` on the server and during hydration. */
export const useNow = () => useSyncExternalStore<number | null>(subscribe, thisMinute, () => null);

/** Whether the launch offer is open. `initial` is the server's answer, used until the visitor's clock is known. */
export function useOfferOpen(initial: boolean) {
  const now = useNow();
  return now === null ? initial : isOfferOpen(now);
}
