/**
 * The launch offer, the same one as on empayro.com. Keep the two sites in step.
 * The 100 spots are shared between both sites, so when they are taken, close the offer on both.
 * It closes by itself at `registerBy`. Set `spotsFull` to true to close it earlier, when all spots are taken.
 */
export const LAUNCH_OFFER = {
  totalSpots: 100,
  spotsFull: false as boolean,
  registerBy: "2026-12-31T23:59:59+05:30",
  registerByLabel: "31 December 2026",
  registerByDay: "31 December",
  freeUntilLabel: "31 March 2027",
} as const;

const DAY = 86_400_000;
const DEADLINE = new Date(LAUNCH_OFFER.registerBy).getTime();
/** From this many days before the end, the headline says that it closes soon, and then that these are the last days. */
const SOON = 5;
const LAST = 2;

export const isOfferOpen = (now: number) => !LAUNCH_OFFER.spotsFull && now < DEADLINE;

/** Whole days left. 0 on the last day. */
export const daysLeft = (now: number) => Math.max(0, Math.floor((DEADLINE - now) / DAY));

/** The second line of the headline. `null` = the time is not known yet (on the server). */
export function offerDeadlineLine(now: number | null) {
  const left = now === null ? Infinity : (DEADLINE - now) / DAY;
  if (left > SOON) return `Register by ${LAUNCH_OFFER.registerByDay}.`;
  if (left > LAST) return "Registration closes soon.";
  return left >= 1 ? "Last days to register." : "Last day to register.";
}

const dayInIndia = new Intl.DateTimeFormat("en-IN", { day: "numeric", timeZone: "Asia/Kolkata" });

/** The last ten days of the offer, for the row of dates. */
export function lastDays(now: number | null, count = 10) {
  const left = now === null ? null : daysLeft(now);
  return Array.from({ length: count }, (_, i) => {
    const before = count - 1 - i;
    const state = left === null || before < left ? "ahead" : before === left ? "today" : "past";
    return { date: dayInIndia.format(DEADLINE - before * DAY), state } as const;
  });
}

/** The pages the little calendar turns through, from the deadline to the last free day. */
export const CALENDAR_PAGES = [
  { month: "Dec", day: 31 },
  { month: "Jan", day: 31 },
  { month: "Feb", day: 28 },
  { month: "Mar", day: 31 },
] as const;
