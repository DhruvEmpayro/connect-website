import { CalendarCheck2, Check, Headphones, type LucideIcon, Mail, Phone, PhoneCall, PhoneOff, Rocket } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ContactStep = { icon: LucideIcon; title: string; text: string; scene: ReactNode };

const Confirmation = () => (
  <div className="flex items-center gap-3 rounded-xl bg-[#fff] p-3 shadow-md">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#17607f] text-[#fff]">
      <Mail className="h-5 w-5" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-[13px] font-bold text-navy">Connect</span>
      <span className="block truncate text-xs text-muted">Request received</span>
    </span>
    <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-600 text-[#fff]">
      <Check className="h-3.5 w-3.5" strokeWidth={3} />
    </span>
  </div>
);

const Call = () => (
  <div className="flex items-center gap-2 rounded-xl bg-[#12222c] p-2.5 text-[#fff] shadow-md">
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#8fcbe8] text-[#12222c]">
      <Headphones className="h-5 w-5" />
    </span>
    <span className="min-w-0 flex-1">
      <span className="block text-[13px] font-bold">Connect</span>
      <span className="block text-xs text-[#fff]/70">Calling…</span>
    </span>
    <span className="grid h-8 w-8 place-items-center rounded-full bg-red-500">
      <PhoneOff className="h-4 w-4" />
    </span>
    <span className="grid h-8 w-8 animate-pulse place-items-center rounded-full bg-emerald-600">
      <Phone className="h-4 w-4" />
    </span>
  </div>
);

const Calendar = () => (
  <div className="rounded-xl bg-[#fff] p-2.5 shadow-md">
    <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-semibold text-muted">
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} className={cn("rounded-md py-1", i === 9 && "bg-[#17607f] text-[#fff]")}>
          {i + 6}
        </span>
      ))}
    </div>
  </div>
);

const TEAM = [
  ["P", "#d6457f"],
  ["R", "#2f80ed"],
  ["N", "#0f9f6e"],
  ["V", "#e08a00"],
  ["A", "#7c5cd6"],
];
const Team = () => (
  <div className="flex items-center justify-center rounded-xl bg-[#fff] p-3 shadow-md">
    {TEAM.map(([letter, colour]) => (
      <span key={letter} className="-ml-2 grid h-10 w-10 place-items-center rounded-full border-2 border-[#fff] text-sm font-bold text-[#fff] first:ml-0" style={{ background: colour }}>
        {letter}
      </span>
    ))}
  </div>
);

export const CONTACT_STEPS: ContactStep[] = [
  { icon: Mail, title: "Instant confirmation", text: "You get a confirmation email the moment you submit.", scene: <Confirmation /> },
  { icon: PhoneCall, title: "A specialist reaches out", text: "Our team reviews your needs and contacts you within 1–2 business days.", scene: <Call /> },
  { icon: CalendarCheck2, title: "A live demo, tailored to you", text: "We walk through Connect on your preferred date and time.", scene: <Calendar /> },
  { icon: Rocket, title: "Go live with your team", text: "Bulk invites, admin setup, and guided onboarding.", scene: <Team /> },
];
