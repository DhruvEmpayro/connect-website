"use client";

import { motion } from "framer-motion";
import { Banknote, Fingerprint, type LucideIcon, Presentation, Store, UserSearch, UsersRound } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { PARTNER_TYPES, type PartnerType } from "@/config/partner";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ICONS: Record<PartnerType["id"], { icon: LucideIcon; colour: string }> = {
  hr: { icon: UsersRound, colour: "#0078D4" },
  recruitment: { icon: UserSearch, colour: "#c2417c" },
  payroll: { icon: Banknote, colour: "#04795a" },
  reseller: { icon: Store, colour: "#b4532f" },
  biometric: { icon: Fingerprint, colour: "#6d3fc4" },
  coach: { icon: Presentation, colour: "#17607f" },
};

/** Each kind of partner is a visiting card, handed over from the side and laid straight on the table. */
export function VisitingCards() {
  const reduce = useReducedMotion();
  return (
    <ul className="mx-auto mt-9 grid max-w-5xl gap-4 overflow-hidden px-1 pt-2 pb-8 sm:grid-cols-2 lg:grid-cols-3">
      {PARTNER_TYPES.map(({ id, name, text }, i) => {
        const { icon: Icon, colour } = ICONS[id];
        const side = i % 2 ? 1 : -1;
        return (
          <motion.li
            key={id}
            className="group relative overflow-hidden rounded-2xl border border-border bg-[#fffdf8] p-5 pl-7 shadow-[0_18px_36px_-26px_rgba(31,29,26,0.6)]"
            initial={reduce ? false : { opacity: 0, x: side * 90, rotate: side * 7 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: EASE }}
          >
            <span aria-hidden className="absolute inset-y-0 left-0 w-1.5" style={{ background: colour }} />
            <span className="grid h-10 w-10 place-items-center rounded-xl text-[#fff] transition-transform duration-300 group-hover:-rotate-6" style={{ background: colour }}>
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="heading-display mt-3.5 text-lg font-bold text-navy">{name}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
          </motion.li>
        );
      })}
    </ul>
  );
}
