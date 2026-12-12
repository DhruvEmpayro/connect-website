"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Factory,
  Handshake,
  Layers3,
  Loader2,
  Mail,
  MessageSquareText,
  Phone,
  ShieldCheck,
  User,
  Users,
} from "lucide-react";
import {
  COMPANY_SIZES,
  DECISION_ROLES,
  DESIGNATIONS,
  EMPTY_CONTACT,
  INDUSTRIES,
  MANAGE_REQUIREMENTS,
  MEETING_SLOTS,
  MESSAGE_LIMIT,
  isPastSlot,
  toMeetingISOString,
  validateContact,
  type ContactErrors,
  type ContactFields,
  type Option,
} from "@/config/contact";
import { DatePicker } from "@/components/forms/DatePicker";
import { ApiError, submitContact } from "@/lib/api";
import { cn } from "@/lib/utils";

type Key = keyof ContactFields;

export const fieldBase =
  "h-12 w-full rounded-xl border bg-white pl-10 pr-3.5 text-sm text-text outline-none transition-all duration-200 placeholder:text-zinc-400 hover:border-orange-300 focus:border-orange-500 focus:shadow-[0_0_0_4px_rgba(249,115,22,0.15)] focus-visible:outline-none aria-expanded:border-orange-500 aria-expanded:shadow-[0_0_0_4px_rgba(249,115,22,0.15)]";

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
  icon: ReactNode;
  error?: string;
  required?: boolean;
  counter?: string;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={htmlFor} className="text-[13px] font-semibold text-navy">
          {label}
          {required ? <span className="ml-0.5 text-orange-500">*</span> : (
            <span className="ml-1.5 text-[11px] font-normal text-muted">(optional)</span>
          )}
        </label>
        {counter ? <span className="text-[11px] text-muted">{counter}</span> : null}
      </div>
      <div className="relative">
        <span className="pointer-events-none absolute top-[15px] left-3.5 z-10 text-zinc-400">{icon}</span>
        {children}
      </div>
      <AnimatePresence initial={false}>
        {error ? (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="flex items-center gap-1 text-xs font-medium text-red-600"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function Select({
  id,
  value,
  options,
  placeholder,
  invalid,
  onChange,
}: {
  id: string;
  value: string;
  options: Option[];
  placeholder: string;
  invalid?: boolean;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listId = useId();
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div ref={ref} className="relative" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className={cn(fieldBase, "flex cursor-pointer items-center justify-between text-left", invalid ? "border-red-400" : "border-border")}
      >
        <span className={cn("truncate", !selected && "text-zinc-400")}>{selected?.label ?? placeholder}</span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-zinc-400 transition-transform", open && "rotate-180 text-orange-500")} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul
            id={listId}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            data-lenis-prevent
            className="absolute z-30 mt-1.5 max-h-64 w-full overflow-y-auto rounded-xl border border-border bg-white p-1.5 shadow-[0_20px_50px_-15px_rgba(9,9,11,0.25)]"
          >
            {options.map((o) => (
              <li key={o.value} role="option" aria-selected={o.value === value}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors",
                    o.value === value ? "bg-orange-50 font-semibold text-orange-700" : "text-zinc-700 hover:bg-zinc-50",
                  )}
                >
                  {o.label}
                  {o.value === value ? <Check className="h-4 w-4" /> : null}
                </button>
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SuccessState({
  message,
  onReset,
  fallback = "Thank you! We received your enquiry and sent a confirmation to your email. Our team will get back to you within 1–2 business days.",
  resetLabel = "Submit another request",
}: {
  message: string;
  onReset: () => void;
  fallback?: string;
  resetLabel?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center py-14 text-center"
    >
      <div className="relative">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-orange-400/40" />
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
          className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_20px_40px_-15px_rgba(249,115,22,0.8)]"
        >
          <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth={3}>
            <motion.path
              d="M5 12.5l4.5 4.5L19 7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            />
          </svg>
        </motion.span>
      </div>
      <h2 className="heading-display mt-7 text-3xl font-bold text-navy">Request received!</h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        {message || fallback}
      </p>
      <button
        type="button"
        onClick={onReset}
        className="focus-ring mt-8 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-zinc-900 px-6 text-sm font-semibold text-white transition hover:bg-zinc-800"
      >
        {resetLabel}
      </button>
    </motion.div>
  );
}

export function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const uid = useId();
  const id = (k: Key) => `${uid}-${k}`;

  const set = <K extends Key>(key: K, value: ContactFields[K]) => {
    setFields((prev) => {
      const next = { ...prev, [key]: value };
      if (touched[key] || key === "meetingDate" || key === "meetingTime") {
        const v = validateContact(next);
        setErrors((e) => ({ ...e, [key]: v[key], meetingDate: v.meetingDate, meetingTime: v.meetingTime }));
      }
      return next;
    });
  };

  const blur = (key: Key) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validateContact(fields)[key] }));
  };

  const err = (k: Key) => (touched[k] ? errors[k] : undefined);

  const toggleRequirement = (value: string) => {
    const has = fields.manageRequirement.includes(value);
    setTouched((t) => ({ ...t, manageRequirement: true }));
    set("manageRequirement", has ? fields.manageRequirement.filter((v) => v !== value) : [...fields.manageRequirement, value]);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const all = Object.fromEntries(Object.keys(EMPTY_CONTACT).map((k) => [k, true]));
    setTouched(all);
    const v = validateContact(fields);
    setErrors(v);
    if (Object.keys(v).some((k) => v[k as Key])) {
      setSubmitError("Please fix the highlighted fields.");
      return;
    }

    setLoading(true);
    setSubmitError("");
    try {
      const result = await submitContact({
        ...fields,
        fullName: fields.fullName.trim(),
        workEmail: fields.workEmail.trim(),
        phone: fields.phone.trim(),
        companyName: fields.companyName.trim(),
        message: fields.message.trim(),
        employeeSize: fields.companySize,
        meetingDateTime: toMeetingISOString(fields.meetingDate, fields.meetingTime),
      });
      setSuccess(result.message);
    } catch (error) {
      if (error instanceof ApiError) {
        const fieldErrors = { ...error.fields } as Record<string, string>;
        if (fieldErrors.employeeSize) fieldErrors.companySize = fieldErrors.employeeSize;
        if (Object.keys(fieldErrors).length) {
          setErrors((prev) => ({ ...prev, ...fieldErrors }));
          setTouched((prev) => ({ ...prev, ...Object.fromEntries(Object.keys(fieldErrors).map((k) => [k, true])) }));
        }
        setSubmitError(error.message);
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFields(EMPTY_CONTACT);
    setErrors({});
    setTouched({});
    setSubmitError("");
    setSuccess(null);
  };

  if (success !== null) return <SuccessState message={success} onReset={reset} />;

  const inputClass = (k: Key) => cn(fieldBase, err(k) ? "border-red-400" : "border-border");

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field label="Full Name" icon={<User className="h-4 w-4" />} error={err("fullName")} htmlFor={id("fullName")}>
          <input id={id("fullName")} name="fullName" autoComplete="name" placeholder="Enter your name"
            value={fields.fullName} onChange={(e) => set("fullName", e.target.value)} onBlur={() => blur("fullName")}
            aria-invalid={Boolean(err("fullName"))} className={inputClass("fullName")} />
        </Field>
        <Field label="Company Name" icon={<Building2 className="h-4 w-4" />} error={err("companyName")} htmlFor={id("companyName")}>
          <input id={id("companyName")} name="companyName" autoComplete="organization" placeholder="Enter your company name"
            value={fields.companyName} onChange={(e) => set("companyName", e.target.value)} onBlur={() => blur("companyName")}
            aria-invalid={Boolean(err("companyName"))} className={inputClass("companyName")} />
        </Field>
        <Field label="Work Email" icon={<Mail className="h-4 w-4" />} error={err("workEmail")} htmlFor={id("workEmail")}>
          <input id={id("workEmail")} name="workEmail" type="email" autoComplete="email" placeholder="you@company.com"
            value={fields.workEmail} onChange={(e) => set("workEmail", e.target.value)} onBlur={() => blur("workEmail")}
            aria-invalid={Boolean(err("workEmail"))} className={inputClass("workEmail")} />
        </Field>
        <Field label="Phone Number" icon={<Phone className="h-4 w-4" />} error={err("phone")} htmlFor={id("phone")}>
          <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+91 98765 43210"
            value={fields.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")}
            aria-invalid={Boolean(err("phone"))} className={inputClass("phone")} />
        </Field>
        <Field label="Company Size" icon={<Users className="h-4 w-4" />} error={err("companySize")} htmlFor={id("companySize")}>
          <Select id={id("companySize")} value={fields.companySize} options={COMPANY_SIZES} placeholder="Select company size"
            invalid={Boolean(err("companySize"))} onChange={(v) => { setTouched((t) => ({ ...t, companySize: true })); set("companySize", v); }} />
        </Field>
        <Field label="Designation / Role" icon={<BadgeCheck className="h-4 w-4" />} error={err("designation")} htmlFor={id("designation")}>
          <Select id={id("designation")} value={fields.designation} options={DESIGNATIONS} placeholder="Select designation / role"
            invalid={Boolean(err("designation"))} onChange={(v) => { setTouched((t) => ({ ...t, designation: true })); set("designation", v); }} />
        </Field>
        <Field label="Industry" icon={<Factory className="h-4 w-4" />} error={err("industry")} htmlFor={id("industry")}>
          <Select id={id("industry")} value={fields.industry} options={INDUSTRIES} placeholder="Select industry"
            invalid={Boolean(err("industry"))} onChange={(v) => { setTouched((t) => ({ ...t, industry: true })); set("industry", v); }} />
        </Field>
        <Field label="Involved in decision-making?" icon={<Handshake className="h-4 w-4" />} error={err("decisionRole")} htmlFor={id("decisionRole")}>
          <Select id={id("decisionRole")} value={fields.decisionRole} options={DECISION_ROLES} placeholder="Select your involvement"
            invalid={Boolean(err("decisionRole"))} onChange={(v) => { setTouched((t) => ({ ...t, decisionRole: true })); set("decisionRole", v); }} />
        </Field>
      </div>

      <fieldset>
        <legend className="flex items-center gap-1.5 text-[13px] font-semibold text-navy">
          <Layers3 className="h-4 w-4 text-zinc-400" /> What would you like to manage?
          <span className="text-orange-500">*</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {MANAGE_REQUIREMENTS.map((o) => {
            const on = fields.manageRequirement.includes(o.value);
            return (
              <motion.button
                key={o.value}
                type="button"
                whileTap={{ scale: 0.94 }}
                aria-pressed={on}
                onClick={() => toggleRequirement(o.value)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200",
                  on
                    ? "border-orange-500 bg-orange-500 text-white shadow-[0_8px_18px_-10px_rgba(249,115,22,0.9)]"
                    : "border-border bg-white text-zinc-600 hover:border-orange-300 hover:text-orange-600",
                )}
              >
                {on ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
                {o.label}
              </motion.button>
            );
          })}
        </div>
        {err("manageRequirement") ? (
          <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
            <AlertCircle className="h-3.5 w-3.5" /> {err("manageRequirement")}
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field label="Preferred meeting date" required={false} icon={<CalendarDays className="h-4 w-4" />} error={err("meetingDate")} htmlFor={id("meetingDate")}>
          <DatePicker id={id("meetingDate")} value={fields.meetingDate}
            onChange={(v) => set("meetingDate", v)} onClose={() => blur("meetingDate")}
            className={inputClass("meetingDate")}
            // Today is only offered while at least one time slot is still ahead
            isDayAvailable={(day) => MEETING_SLOTS.some((s) => !isPastSlot(day, s.value))} />
        </Field>
        <Field label="Preferred meeting time" required={false} icon={<Clock3 className="h-4 w-4" />} error={err("meetingTime")} htmlFor={id("meetingTime")}>
          <Select id={id("meetingTime")} value={fields.meetingTime} placeholder="Select a time slot"
            options={MEETING_SLOTS.filter((s) => !fields.meetingDate || !isPastSlot(fields.meetingDate, s.value))}
            invalid={Boolean(err("meetingTime"))} onChange={(v) => set("meetingTime", v)} />
        </Field>
      </div>

      <Field label="How can we help?" required={false} counter={`${fields.message.length}/${MESSAGE_LIMIT}`}
        icon={<MessageSquareText className="h-4 w-4" />} error={err("message")} htmlFor={id("message")}>
        <textarea id={id("message")} rows={4} maxLength={MESSAGE_LIMIT}
          placeholder="Tell us about your team, the tools you use today, or your rollout timeline…"
          value={fields.message} onChange={(e) => set("message", e.target.value)} onBlur={() => blur("message")}
          className={cn(inputClass("message"), "h-auto min-h-28 resize-y py-3")} />
      </Field>

      <AnimatePresence>
        {submitError ? (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {submitError}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <button
        type="submit"
        disabled={loading}
        className="group focus-ring relative inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 bg-[length:200%_100%] py-3.5 text-[15px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(249,115,22,0.9)] transition-all duration-500 hover:bg-[position:100%_0] disabled:cursor-wait disabled:opacity-80"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending your request…
          </>
        ) : (
          <>
            Submit Request <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </>
        )}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Your information is secure and handled according to our{" "}
        <Link href="/privacy-policy" className="font-semibold text-zinc-700 hover:text-orange-600 hover:underline">
          Privacy Policy
        </Link>
      </p>
    </form>
  );
}
