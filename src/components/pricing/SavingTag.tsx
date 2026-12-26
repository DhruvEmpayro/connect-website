import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** A price tag tied to the billing switch. It swings when yearly billing is chosen, and is pale without it. */
export function SavingTag({ percent, on }: { percent: number; on: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      key={String(on)}
      data-saving
      className="mt-3 flex origin-left items-center sm:absolute sm:top-1/2 sm:left-full sm:mt-0 sm:-translate-y-1/2"
      initial={false}
      animate={reduce ? undefined : { rotate: on ? [0, 16, -11, 7, -4, 2, 0] : [0, 5, -3, 0] }}
      transition={{ duration: on ? 1.6 : 0.8, ease: "easeInOut" }}
    >
      <svg aria-hidden viewBox="0 0 56 24" className="-mr-4 hidden h-6 w-14 shrink-0 sm:block" fill="none" stroke="#8a8172" strokeWidth="1.6">
        <path d="M0 12 C14 26 30 -2 53 12" />
      </svg>
      <span className={cn("flex items-center gap-2.5 py-2 pr-4 pl-3 whitespace-nowrap transition-colors duration-500 [clip-path:polygon(14px_0,100%_0,100%_100%,14px_100%,0_50%)]", on ? "bg-emerald-700 text-[#fff]" : "bg-[#e3e0d8] text-[#5e574c]")}>
        <span aria-hidden className="ml-1 h-2 w-2 rounded-full bg-[#fffdf8]" />
        <span className="text-sm font-semibold">
          Save up to <strong className="text-lg leading-none font-extrabold">{percent}%</strong>
        </span>
      </span>
    </motion.div>
  );
}
