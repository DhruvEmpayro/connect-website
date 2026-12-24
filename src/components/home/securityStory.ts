import { Database, KeyRound, Lock, SlidersHorizontal } from "lucide-react";

/** The four safeguards, in the order the chat window shows them. Each one is checked against the live Connect app. */
export const SAFEGUARDS = [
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
    icon: KeyRound,
    title: "Protected sign-in",
    text: "Admins can turn on two-factor sign-in and limit devices per person. A 6-digit PIN protects the desktop app.",
  },
  {
    icon: SlidersHorizontal,
    title: "Rules your admins set",
    text: "Admins decide who can create groups and invite guests, how long messages can be edited, and who can use web, desktop, or mobile.",
  },
];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => v * v * (3 - 2 * v);
const between = (v: number, a: number, b: number) => smooth(clamp((v - a) / (b - a)));

/* Timeline over the section's scroll, 0 → 1. One safeguard at a time; the chat is whole again between them. */

const STARTS = [0.08, 0.32, 0.55, 0.78];

/** The card of safeguard `i`: 0 hidden, 1 shown. */
export const cardAt = (p: number, i: number) => between(p, STARTS[i], STARTS[i] + 0.06);

/** The encrypted curtain comes down over the messages, then leaves the same way. Both in % of its height. */
export const curtainAt = (p: number) => ({ top: between(p, 0.22, 0.29) * 100, bottom: between(p, 0.08, 0.16) * 100 });

/** 1 while the chat stands in its own database, between those of other companies. */
export const apartAt = (p: number) => between(p, 0.32, 0.39) - between(p, 0.47, 0.53);

/** 1 while the window asks for the sign-in code. */
export const askAt = (p: number) => between(p, 0.55, 0.59) - between(p, 0.71, 0.76);
export const DIGITS = "482913";
export const digitAt = (p: number, i: number) => between(p, 0.595 + i * 0.014, 0.605 + i * 0.014);
export const acceptedAt = (p: number) => between(p, 0.68, 0.7);

/** The admin panel opens, its switch goes off, and the invite button leaves the chat. */
export const panelAt = (p: number) => between(p, 0.78, 0.84);
export const switchAt = (p: number) => between(p, 0.87, 0.9);
export const inviteAt = (p: number) => 1 - between(p, 0.9, 0.94);
