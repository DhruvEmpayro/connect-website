"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { FileText, MessageCircle, PhoneMissed, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { WhyConnectStory } from "@/components/home/WhyConnectStory";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const PAIN_POINTS = [
  {
    icon: MessageCircle,
    label: "Important decisions get buried in personal chats",
  },
  {
    icon: PhoneMissed,
    label: "Verbal & phone calls leave zero shared history",
  },
  {
    icon: FileText,
    label: "Teams waste hours chasing the latest file version",
  },
] as const;

export function WhyConnectProblem() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.25 });
  const [unified, setUnified] = useState(false);
  const [userClicked, setUserClicked] = useState(false);

  // Play the old-way story, then the Connect story, on a loop (stops once the visitor picks one)
  useEffect(() => {
    if (!inView || userClicked || reduce) return;
    const timer = window.setInterval(() => {
      setUnified((prev) => !prev);
    }, 9500);
    return () => window.clearInterval(timer);
  }, [inView, userClicked, reduce]);

  const selectState = (next: boolean) => {
    setUserClicked(true);
    setUnified(next);
  };

  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-white via-secondary/35 to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 45% at 18% 25%, rgba(249,115,22,0.12), transparent 55%), radial-gradient(ellipse 50% 45% at 85% 70%, rgba(251,191,36,0.12), transparent 55%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-14">
          {/* LEFT: Simple, punchy, scannable problem explanation */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                Why Connect
              </span>
              <h2 className="heading-display mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Manual talking
                <span className="mt-1 block bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  slows teams down.
                </span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
                When work is split across personal chats, phone calls, and
                endless email threads, nobody has the full picture. EMPAYRO
                Connect brings everything together automatically.
              </p>
            </Reveal>

            {/* 3 Clean One-Line Pain Points */}
            <Reveal delay={0.1} className="mt-7 space-y-3">
              {PAIN_POINTS.map((point) => {
                const Icon = point.icon;
                return (
                  <div
                    key={point.label}
                    className="flex items-center gap-3 rounded-2xl border border-border/80 bg-white/90 px-4 py-3 shadow-xs"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-navy">
                      {point.label}
                    </span>
                  </div>
                );
              })}
            </Reveal>

            {/* Interactive State Switcher */}
            <Reveal delay={0.16} className="mt-7">
              <div className="inline-flex rounded-2xl border border-border bg-white p-1.5 shadow-sm">
                <button
                  type="button"
                  onClick={() => selectState(false)}
                  className={cn(
                    "cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                    !unified
                      ? "bg-rose-500 text-white shadow-sm"
                      : "text-muted hover:text-navy",
                  )}
                >
                  Manual Talking (Problem)
                </button>
                <button
                  type="button"
                  onClick={() => selectState(true)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all sm:text-sm",
                    unified
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "text-muted hover:text-navy",
                  )}
                >
                  <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                  With Connect (Solved)
                </button>
              </div>
            </Reveal>
          </div>

          {/* RIGHT: one relatable story, told the old way and the Connect way */}
          <div ref={stageRef} className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute -inset-4 rounded-[2.5rem] blur-3xl transition-colors duration-700",
                unified
                  ? "bg-gradient-to-br from-orange-500/20 via-amber-400/15 to-emerald-400/10"
                  : "bg-gradient-to-br from-rose-500/15 via-orange-400/10 to-transparent",
              )}
            />
            {/* Invisible finished copies of both stories hold the tallest height, so the
                live card never grows while steps reveal or when the mode switches */}
            <div className="relative grid">
              {[false, true].map((mode) => (
                <div key={String(mode)} aria-hidden inert className="invisible [grid-area:1/1]">
                  <WhyConnectStory unified={mode} reduce onFix={() => {}} />
                </div>
              ))}
              <div className="[grid-area:1/1]">
                <WhyConnectStory key={unified ? "connect" : "old"} unified={unified} reduce={Boolean(reduce)} onFix={() => selectState(true)} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
