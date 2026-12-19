/*
 * Content and timeline of the "schedule a meeting" demo, drawn after Connect-Frontend's
 * MeetingFormWizard (Details → Participants → Review) and the Meetings page it lands on.
 */

export const MEETING = {
  title: "Product Sync & Architecture",
  agenda: "Review the Q1 roadmap, API changes and the release plan.",
  month: "DEC",
  day: "16",
  weekday: "Wed",
  longDate: "Wednesday, 16 December 2026",
  date: "16 Dec 2026",
  time: "11:00 AM",
  range: "11:00 AM – 11:45 AM",
  duration: "45 min",
};

export const STEPS = [
  { id: "details", label: "Details", hint: "Title, agenda, date and time", icon: "mdi:text-box-outline" },
  { id: "people", label: "Participants", hint: "Company and guests", icon: "mdi:account-group-outline" },
  { id: "review", label: "Review", hint: "Check and send", icon: "mdi:check-circle-outline" },
];

export const COMPANY = [
  { name: "Sneha Pillai", sub: "Designer · sneha@company.com" },
  { name: "Rahul Mehta", sub: "Engineer · rahul@company.com" },
  { name: "Aarav Sharma", sub: "Manager · aarav@company.com" },
];

export const GUEST = { name: "Anil Kapoor", first: "Anil", last: "Kapoor", email: "anil@partner.io" };

// Stages: 0 Meetings (empty) → 1 Details → 2 Participants → 3 Review → 4 Meetings (scheduled).
export const STAGE_MS = [1800, 4000, 4200, 3400, 5200];
export const TICK_MS = 90;

/** How many characters of `text` are typed `elapsed` ms into a stage (all of it once the step is done). */
export const typed = (text, elapsed, startMs, perChar = 45) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor((elapsed - startMs) / perChar))));
