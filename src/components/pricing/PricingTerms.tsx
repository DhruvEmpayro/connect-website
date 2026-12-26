"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Banknote,
  FileText,
  Lock,
  ReceiptText,
  RefreshCw,
  Tag,
  X,
  type LucideIcon,
} from "lucide-react";
import { getLenis } from "@/components/motion/ScrollChrome";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const EASE = [0.16, 1, 0.3, 1] as const;

/** The pricing terms, as on empayro.com/pricing. `key` marks the GST line, shown highlighted. */
const TERMS: { icon: LucideIcon; text: string; key?: boolean }[] = [
  {
    icon: Tag,
    text: "Prices are subject to change at any time without prior notice and at the sole discretion of the service provider.",
  },
  {
    key: true,
    icon: ReceiptText,
    text: "All prices are exclusive of GST and any other applicable taxes, duties, fees, or levies imposed by the Government from time to time.",
  },
  {
    icon: Banknote,
    text: "Subscription fees are payable in advance and are non-refundable.",
  },
  {
    icon: Lock,
    text: "The service provider reserves the right to suspend access to the software in the event of overdue payments.",
  },
  {
    icon: RefreshCw,
    text: "Subscriptions may automatically renew unless cancelled before the renewal date, subject to the agreed terms.",
  },
];

const subscribeNoop = () => () => {};

/** Hold the page still while the dialog is open (Lenis + native scroll), then put it back. */
function usePageScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return undefined;
    const html = document.documentElement;
    const body = document.body;
    const scrollY = window.scrollY;
    const lenis = getLenis();
    lenis?.stop();
    const prev = {
      htmlOverflow: html.style.overflow,
      htmlGutter: html.style.scrollbarGutter,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyWidth: body.style.width,
    };
    html.style.overflow = "hidden";
    html.style.scrollbarGutter = "auto";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    return () => {
      html.style.overflow = prev.htmlOverflow;
      html.style.scrollbarGutter = prev.htmlGutter;
      body.style.overflow = prev.bodyOverflow;
      body.style.position = prev.bodyPosition;
      body.style.top = prev.bodyTop;
      body.style.width = prev.bodyWidth;
      window.scrollTo(0, scrollY);
      lenis?.start();
    };
  }, [active]);
}

function PricingTermsDialog({
  open,
  onClose,
  returnFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false);
  usePageScrollLock(open);

  useEffect(() => {
    if (!open) return undefined;
    const returnTo = returnFocusRef.current;
    const id = requestAnimationFrame(() => closeRef.current?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("keydown", onKey);
      returnTo?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          key="pricing-terms"
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-[6px] sm:p-6"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pricing-terms-title"
            className="relative flex max-h-[calc(100dvh-1.5rem)] w-full max-w-[600px] flex-col overflow-hidden rounded-2xl border border-orange-200 bg-white shadow-2xl shadow-slate-900/20 sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: EASE }}
          >
            {/* Header */}
            <div className="flex items-start gap-3 border-b border-slate-100 bg-gradient-to-br from-orange-50 to-white px-5 py-4 sm:gap-4 sm:px-7 sm:py-5">
              <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 id="pricing-terms-title" className="text-lg font-bold tracking-tight text-navy">
                  Pricing <span className="text-orange-600">terms</span>
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                  Please read these before you subscribe to any plan.
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close pricing terms"
                className="-mr-1 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-transparent text-slate-400 outline-none transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:border-orange-500"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Terms */}
            <ol
              className="min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6"
              data-lenis-prevent
            >
              {TERMS.map(({ icon: Icon, text, key }, i) => (
                <motion.li
                  key={text}
                  className={cn(
                    "flex items-start gap-3 rounded-xl border px-3.5 py-3 sm:gap-3.5 sm:px-4",
                    key ? "border-orange-300/60 bg-orange-50" : "border-slate-200/80 bg-slate-50/60",
                  )}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.08 + i * 0.05, ease: EASE }}
                >
                  <span
                    className={cn(
                      "mt-px flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                      key
                        ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white"
                        : "bg-white text-orange-600 ring-1 ring-slate-200",
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <p className={cn("text-sm leading-relaxed", key ? "font-semibold text-navy" : "text-slate-700")}>
                    {text}
                  </p>
                </motion.li>
              ))}
            </ol>

            {/* Footer */}
            <div className="flex justify-end border-t border-slate-100 bg-slate-50/50 px-5 py-3.5 sm:px-7">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl border-2 border-transparent bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2 text-sm font-semibold text-white outline-none transition-opacity hover:opacity-90 focus-visible:border-orange-800"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}

/**
 * Pricing page: "All prices are exclusive of GST", highlighted, with a button that opens
 * the full pricing terms in a dialog.
 */
export function PricingTerms({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div className={cn("relative mx-auto flex max-w-[1400px] justify-center px-1", className)}>
      <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1.5 rounded-2xl border border-orange-200 bg-orange-50/90 py-2 pr-2 pl-2 text-center shadow-sm shadow-orange-500/10 backdrop-blur-sm sm:flex-nowrap sm:rounded-full sm:pr-1.5">
        <span className="flex items-center gap-2.5 pr-1 pl-0.5 sm:pr-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white">
            <ReceiptText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-navy">
            All prices are <strong className="font-bold text-orange-600">exclusive of GST</strong>
          </span>
        </span>
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-orange-600 outline-none transition-colors hover:bg-orange-50 focus-visible:border-orange-500 sm:text-sm"
        >
          Pricing terms
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <PricingTermsDialog open={open} onClose={() => setOpen(false)} returnFocusRef={triggerRef} />
    </div>
  );
}
