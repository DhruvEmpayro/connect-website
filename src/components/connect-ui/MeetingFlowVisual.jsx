"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@iconify/react";
import { motion, useInView } from "framer-motion";
import { DetailsStep, PeopleStep, ReviewStep } from "./MeetingFlowSteps";
import { MeetingsLanding } from "./MeetingsLanding";
import { STAGE_MS, STEPS, TICK_MS } from "./meetingFlowData";
import { HF_EASE } from "./tokens";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/*
 * Schedule a meeting, start to finish: Meetings → Schedule Meeting → Details → Participants → Review →
 * back on Meetings with the new meeting and "invites sent". Plays by itself while on screen; Back / Next /
 * the steps take over, and Schedule Meeting (on the page or in the wizard) plays it again.
 */

const LANDING = [0, 4];
const WIZARD_START = 1;

function Stepper({ active, onSelect }) {
  return (
    <nav aria-label="Progress" className="border-b border-gray-200 bg-white px-5 py-3">
      <ol className="flex items-center">
        {STEPS.map((step, i) => {
          const current = i === active;
          const done = i < active;
          return (
            <li key={step.id} className={`flex items-center ${i < STEPS.length - 1 ? "flex-1" : ""}`}>
              <button
                type="button"
                disabled={!done}
                onClick={() => onSelect(i)}
                aria-current={current ? "step" : undefined}
                className={`flex items-center gap-2.5 rounded-lg px-1 py-1 text-left outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${done ? "cursor-pointer hover:bg-sky-50/60" : "cursor-default"}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold transition-colors duration-300 ${
                    current ? "border-[#0f4c81] bg-[#0f4c81] text-white shadow-sm" : done ? "border-[#0f4c81] bg-sky-50 text-[#0f4c81]" : "border-gray-300 bg-white text-gray-400"
                  }`}
                >
                  <Icon icon={done ? "mdi:check" : step.icon} className="text-[16px]" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className={`block truncate text-[13px] font-semibold ${current ? "text-[#0f4c81]" : done ? "text-gray-800" : "text-gray-400"}`}>{step.label}</span>
                  <span className="block truncate text-[11px] text-slate-500">{step.hint}</span>
                </span>
              </button>
              {i < STEPS.length - 1 ? <span aria-hidden className={`mx-3 h-0.5 min-w-6 flex-1 rounded-full transition-colors duration-300 ${i < active ? "bg-[#0f4c81]" : "bg-gray-200"}`} /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function FooterButton({ primary = false, icon, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-sky-300 ${
        primary ? "bg-[#0f4c81] text-white hover:bg-[#0c3d69]" : "border border-gray-300 bg-white text-slate-700 hover:bg-gray-50"
      }`}
    >
      {icon && !primary ? <Icon icon={icon} className="text-[16px]" aria-hidden /> : null}
      {children}
      {icon && primary ? <Icon icon={icon} className="text-[16px]" aria-hidden /> : null}
    </button>
  );
}

const STEP_BODY = [DetailsStep, PeopleStep, ReviewStep];

export function MeetingFlowVisual() {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  const [clock, setClock] = useState({ stage: 0, t: 0 });
  const [manual, setManual] = useState(false);
  const auto = !manual && !reduce;
  const { stage } = clock;
  const elapsed = auto ? clock.t : Infinity;

  useEffect(() => {
    if (!auto || !inView) return undefined;
    const id = setInterval(() => {
      setClock((c) => (c.t + TICK_MS >= STAGE_MS[c.stage] ? { stage: (c.stage + 1) % STAGE_MS.length, t: 0 } : { ...c, t: c.t + TICK_MS }));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [auto, inView]);

  const play = (nextStage) => {
    setManual(false);
    setClock({ stage: nextStage, t: 0 });
  };
  const goTo = (nextStage) => {
    setManual(true);
    setClock({ stage: nextStage, t: 0 });
  };

  const landed = LANDING.includes(stage);
  const stepIndex = stage - WIZARD_START;
  const Body = STEP_BODY[stepIndex];

  return (
    <div ref={ref} className="h-full">
      {landed ? (
        <MeetingsLanding
          scheduled={stage === 4}
          pressing={stage === 0 && auto && elapsed >= 1100}
          showToast={stage === 4 && elapsed < 3600}
          onSchedule={() => play(WIZARD_START)}
        />
      ) : (
        <div className="flex h-full flex-col bg-slate-50">
          <header className="flex shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-5 py-3">
            <button type="button" aria-label="Back to meetings" onClick={() => goTo(0)} className="cursor-pointer rounded-lg p-1.5 text-gray-600 outline-none transition-colors hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-sky-300">
              <Icon icon="mdi:arrow-left" className="text-[20px]" aria-hidden />
            </button>
            <div className="min-w-0">
              <h3 className="truncate text-[17px] font-semibold tracking-tight text-slate-900">Schedule meeting</h3>
              <p className="truncate text-[12px] text-slate-500">Plan a Connect meeting and invite people</p>
            </div>
          </header>
          <Stepper active={stepIndex} onSelect={(i) => goTo(i + WIZARD_START)} />
          <div className="min-h-0 flex-1 overflow-hidden p-4">
            <motion.div key={stage} initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: HF_EASE }}>
              <Body elapsed={elapsed} />
            </motion.div>
          </div>
          <footer className="flex shrink-0 items-center justify-between gap-2 border-t border-gray-200 bg-white px-5 py-3">
            <FooterButton onClick={() => goTo(0)}>Cancel</FooterButton>
            <div className="flex items-center gap-2">
              {stepIndex > 0 ? (
                <FooterButton icon="mdi:arrow-left" onClick={() => goTo(stage - 1)}>
                  Back
                </FooterButton>
              ) : null}
              {stepIndex < STEPS.length - 1 ? (
                <FooterButton primary icon="mdi:arrow-right" onClick={() => goTo(stage + 1)}>
                  Next
                </FooterButton>
              ) : (
                <FooterButton primary icon="mdi:calendar-check-outline" onClick={() => play(4)}>
                  Schedule meeting
                </FooterButton>
              )}
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
