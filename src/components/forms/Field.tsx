"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { errorId } from "@/components/forms/focusField";

export const fieldBase =
  "h-12 w-full rounded-xl border bg-white pl-10 pr-3.5 text-base text-text sm:text-sm outline-none transition-all duration-200 placeholder:text-zinc-500 hover:border-orange-300 focus:border-orange-500 focus:shadow-[0_0_0_4px_rgba(31,29,26,0.15)] focus-visible:outline-none aria-expanded:border-orange-500 aria-expanded:shadow-[0_0_0_4px_rgba(31,29,26,0.15)]";

export function Field({
  label,
  icon,
  error,
  required = true,
  counter,
  htmlFor,
  children,
}: {
  label: string;
  icon?: ReactNode;
  error?: string;
  required?: boolean;
  counter?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div data-field className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={htmlFor} className="text-sm font-semibold text-navy">
          {label}
          {required ? <span aria-hidden className="ml-0.5 text-orange-500">*</span> : (
            <span className="ml-1.5 text-xs font-normal text-muted">(optional)</span>
          )}
        </label>
        {counter ? <span className="text-xs text-muted">{counter}</span> : null}
      </div>
      <div className="relative">
        {icon ? <span className="pointer-events-none absolute top-[15px] left-3.5 z-10 text-zinc-500">{icon}</span> : null}
        {children}
      </div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            id={htmlFor ? errorId(htmlFor) : undefined}
            className="flex items-center gap-1 text-xs font-medium text-red-600"
          >
            <AlertCircle aria-hidden className="h-3.5 w-3.5 shrink-0" /> {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
