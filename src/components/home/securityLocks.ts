import { Database, KeyRound, Lock, SlidersHorizontal } from "lucide-react";

/** The four safeguards, in the order the vault locks. Each one is checked against the live Connect app. */
export const LOCKS = [
  {
    icon: Lock,
    title: "Encrypted messages",
    text: "Message text is encrypted with AES-256-GCM before it is stored, and it travels over encrypted connections.",
  },
  {
    icon: Database,
    title: "A separate database",
    text: "Every company gets its own database, so your messages, groups, call logs, and meetings never mix with anyone else's.",
  },
  {
    icon: SlidersHorizontal,
    title: "Rules your admins set",
    text: "Admins decide who can create groups and invite guests, how long messages can be edited, and who can use web, desktop, or mobile.",
  },
  {
    icon: KeyRound,
    title: "Protected sign-in",
    text: "Admins can turn on two-factor sign-in and limit devices per person. A 6-digit PIN protects the desktop app.",
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const between = (v: number, a: number, b: number) => smooth(clamp((v - a) / (b - a)));

/* Timeline over the section's scroll, 0 → 1: things fly in, the door swings shut, four locks turn. */

/** Item `i` on its way into the vault. */
export const enterAt = (p: number, i: number) => between(p, 0.02 + i * 0.018, 0.15 + i * 0.018);

/** 0 open, 1 shut. */
export const doorAt = (p: number) => between(p, 0.22, 0.36);

/** Lock `i`: 0 open, 1 locked. */
export const lockAt = (p: number, i: number) => between(p, 0.38 + i * 0.13, 0.46 + i * 0.13);
