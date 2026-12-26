"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Check,
  Clock3,
  Factory,
  Handshake,
  Layers3,
  Loader2,
  Mail,
  MessageSquareText,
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
} from "@/config/contact";
import { DatePicker } from "@/components/forms/DatePicker";
import { Field, fieldBase } from "@/components/forms/Field";
import { errorId, focusField } from "@/components/forms/focusField";
import { PhoneInput } from "@/components/forms/PhoneInput";
import { Select } from "@/components/forms/Select";
import { ApiError, submitContact } from "@/lib/api";
import { fullPhone, type CountryCode } from "@/lib/phone";
import { cn } from "@/lib/utils";

type Key = keyof ContactFields;

/** The fields from top to bottom, to find the first one with an error. */
const ORDER: Key[] = ["fullName", "companyName", "workEmail", "phone", "companySize", "designation", "industry", "decisionRole", "manageRequirement", "meetingDate", "meetingTime", "message"];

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
          className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_20px_40px_-15px_rgba(31,29,26,0.8)]"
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

/** `onStage` hears when a field turns out wrong and when the form was sent. */
export function ContactForm({ onStage }: { onStage?: (stage: "error" | "sent") => void }) {
  const [fields, setFields] = useState<ContactFields>(EMPTY_CONTACT);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const [pickTime, setPickTime] = useState(false);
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

  const setPhone = (phone: string, phoneCountry: CountryCode) => {
    const next = { ...fields, phone, phoneCountry };
    setFields(next);
    // Another country for a number that is already there: say at once when it does not fit.
    const moved = phoneCountry !== fields.phoneCountry && !!phone && phone.replace(/\D/g, "") === fields.phone.replace(/\D/g, "");
    if (moved) setTouched((t) => ({ ...t, phone: true }));
    if (touched.phone || moved) setErrors((e) => ({ ...e, phone: validateContact(next).phone }));
  };

  const toggleRequirement = (value: string) => {
    const has = fields.manageRequirement.includes(value);
    set("manageRequirement", has ? fields.manageRequirement.filter((v) => v !== value) : [...fields.manageRequirement, value]);
  };

  const blur = (key: Key) => {
    setTouched((t) => ({ ...t, [key]: true }));
    const found = validateContact(fields)[key];
    setErrors((e) => ({ ...e, [key]: found }));
    if (found) onStage?.("error");
  };

  const err = (k: Key) => (touched[k] ? errors[k] : undefined);
  const describedBy = (k: Key) => (err(k) ? errorId(id(k)) : undefined);
  const aria = (k: Key) => ({ "aria-required": true, "aria-invalid": Boolean(err(k)), "aria-describedby": describedBy(k) });
  const focusFirst = (found: ContactErrors) => {
    const first = ORDER.find((k) => found[k]);
    // After React has shown the messages, so a screen reader reads the field together with its error.
    if (first) requestAnimationFrame(() => focusField(id(first)));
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
      focusFirst(v);
      onStage?.("error");
      return;
    }

    setLoading(true);
    setSubmitError("");
    try {
      const { phoneCountry, ...details } = fields;
      const result = await submitContact({
        ...details,
        fullName: fields.fullName.trim(),
        workEmail: fields.workEmail.trim(),
        phone: fullPhone(fields.phone, phoneCountry),
        companyName: fields.companyName.trim(),
        message: fields.message.trim(),
        employeeSize: fields.companySize,
        // The lead came from the Connect site, even when nothing is ticked.
        manageRequirement: fields.manageRequirement.length ? fields.manageRequirement : EMPTY_CONTACT.manageRequirement,
        meetingDateTime: toMeetingISOString(fields.meetingDate, fields.meetingTime),
      });
      setSuccess(result.message);
      onStage?.("sent");
    } catch (error) {
      onStage?.("error");
      if (error instanceof ApiError) {
        const fieldErrors = { ...error.fields } as Record<string, string>;
        if (fieldErrors.employeeSize) fieldErrors.companySize = fieldErrors.employeeSize;
        if (Object.keys(fieldErrors).length) {
          setErrors((prev) => ({ ...prev, ...fieldErrors }));
          setTouched((prev) => ({ ...prev, ...Object.fromEntries(Object.keys(fieldErrors).map((k) => [k, true])) }));
          focusFirst(fieldErrors);
        }
        setSubmitError(error.message);
      } else {
        setSubmitError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const showTime = () => {
    setPickTime(true);
    requestAnimationFrame(() => focusField(id("meetingDate")));
  };

  const reset = () => {
    setPickTime(false);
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
      <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
        <Field label="Full Name" icon={<User className="h-4 w-4" />} error={err("fullName")} htmlFor={id("fullName")}>
          <input id={id("fullName")} name="fullName" autoComplete="name" placeholder="Enter your name"
            value={fields.fullName} onChange={(e) => set("fullName", e.target.value)} onBlur={() => blur("fullName")}
            {...aria("fullName")} className={inputClass("fullName")} />
        </Field>
        <Field label="Company Name" icon={<Building2 className="h-4 w-4" />} error={err("companyName")} htmlFor={id("companyName")}>
          <input id={id("companyName")} name="companyName" autoComplete="organization" placeholder="Enter your company name"
            value={fields.companyName} onChange={(e) => set("companyName", e.target.value)} onBlur={() => blur("companyName")}
            {...aria("companyName")} className={inputClass("companyName")} />
        </Field>
        <Field label="Work Email" icon={<Mail className="h-4 w-4" />} error={err("workEmail")} htmlFor={id("workEmail")}>
          <input id={id("workEmail")} name="workEmail" type="email" autoComplete="email" placeholder="you@company.com"
            value={fields.workEmail} onChange={(e) => set("workEmail", e.target.value)} onBlur={() => blur("workEmail")}
            {...aria("workEmail")} className={inputClass("workEmail")} />
        </Field>
        <Field label="Phone Number" error={err("phone")} htmlFor={id("phone")}>
          <PhoneInput id={id("phone")} value={fields.phone} country={fields.phoneCountry} invalid={Boolean(err("phone"))} describedBy={describedBy("phone")} required
            onChange={setPhone} onBlur={() => blur("phone")} />
        </Field>
        <Field label="Company Size" icon={<Users className="h-4 w-4" />} error={err("companySize")} htmlFor={id("companySize")}>
          <Select id={id("companySize")} value={fields.companySize} options={COMPANY_SIZES} placeholder="Select company size"
            invalid={Boolean(err("companySize"))} describedBy={describedBy("companySize")} required onChange={(v) => { setTouched((t) => ({ ...t, companySize: true })); set("companySize", v); }} />
        </Field>
        <Field label="Designation / Role" required={false} icon={<BadgeCheck className="h-4 w-4" />} error={err("designation")} htmlFor={id("designation")}>
          <Select id={id("designation")} value={fields.designation} options={DESIGNATIONS} placeholder="Select designation / role"
            invalid={Boolean(err("designation"))} describedBy={describedBy("designation")} onChange={(v) => set("designation", v)} />
        </Field>
        <Field label="Industry" icon={<Factory className="h-4 w-4" />} error={err("industry")} htmlFor={id("industry")}>
          <Select id={id("industry")} value={fields.industry} options={INDUSTRIES} placeholder="Select industry"
            invalid={Boolean(err("industry"))} describedBy={describedBy("industry")} required onChange={(v) => { setTouched((t) => ({ ...t, industry: true })); set("industry", v); }} />
        </Field>
        <Field label="Involved in decision-making?" required={false} icon={<Handshake className="h-4 w-4" />} error={err("decisionRole")} htmlFor={id("decisionRole")}>
          <Select id={id("decisionRole")} value={fields.decisionRole} options={DECISION_ROLES} placeholder="Select your involvement"
            invalid={Boolean(err("decisionRole"))} describedBy={describedBy("decisionRole")} onChange={(v) => set("decisionRole", v)} />
        </Field>
      </div>

      <fieldset id={id("manageRequirement")}>
        <legend className="text-sm font-semibold text-navy">
          <Layers3 aria-hidden className="mr-1.5 inline h-4 w-4 align-[-3px] text-zinc-500" />
          What would you like to manage? <span className="ml-1 text-xs font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {MANAGE_REQUIREMENTS.map((o) => {
            const on = fields.manageRequirement.includes(o.value);
            return (
              <button
                key={o.value}
                type="button"
                aria-pressed={on}
                onClick={() => toggleRequirement(o.value)}
                className={cn(
                  "focus-ring inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors",
                  on ? "border-orange-500 bg-orange-500 text-white" : "border-border bg-white text-zinc-700 hover:border-orange-300 hover:text-orange-600",
                )}
              >
                {on ? <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} /> : null}
                {o.label}
              </button>
            );
          })}
        </div>
        {err("manageRequirement") ? <p id={errorId(id("manageRequirement"))} role="alert" className="mt-1.5 text-xs font-medium text-red-600">{err("manageRequirement")}</p> : null}
      </fieldset>

      {pickTime ? (
        <div className="grid grid-cols-1 gap-x-4 gap-y-5 sm:grid-cols-2">
          <Field label="Preferred meeting date" required={false} icon={<CalendarDays className="h-4 w-4" />} error={err("meetingDate")} htmlFor={id("meetingDate")}>
            <DatePicker id={id("meetingDate")} value={fields.meetingDate}
              onChange={(v) => set("meetingDate", v)} onClose={() => blur("meetingDate")}
              className={inputClass("meetingDate")} describedBy={describedBy("meetingDate")}
              // Today is only offered while at least one time slot is still ahead
              isDayAvailable={(day) => MEETING_SLOTS.some((s) => !isPastSlot(day, s.value))} />
          </Field>
          <Field label="Preferred meeting time" required={false} icon={<Clock3 className="h-4 w-4" />} error={err("meetingTime")} htmlFor={id("meetingTime")}>
            <Select id={id("meetingTime")} value={fields.meetingTime} placeholder="Select a time slot"
              options={MEETING_SLOTS.filter((s) => !fields.meetingDate || !isPastSlot(fields.meetingDate, s.value))}
              invalid={Boolean(err("meetingTime"))} describedBy={describedBy("meetingTime")} onChange={(v) => set("meetingTime", v)} />
          </Field>
        </div>
      ) : (
        <button
          type="button"
          onClick={showTime}
          className="focus-ring inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border bg-white px-4 text-sm font-semibold text-zinc-700 transition-colors hover:border-orange-300 hover:text-orange-600"
        >
          <CalendarDays aria-hidden className="h-4 w-4 text-zinc-500" /> Choose a time for a demo (optional)
        </button>
      )}

      <Field label="How can we help?" required={false} counter={`${fields.message.length}/${MESSAGE_LIMIT}`}
        icon={<MessageSquareText className="h-4 w-4" />} error={err("message")} htmlFor={id("message")}>
        <textarea id={id("message")} rows={3} maxLength={MESSAGE_LIMIT}
          placeholder="Tell us about your team, the tools you use today, or your rollout timeline…"
          value={fields.message} onChange={(e) => set("message", e.target.value)} onBlur={() => blur("message")}
          aria-invalid={Boolean(err("message"))} aria-describedby={describedBy("message")}
          className={cn(inputClass("message"), "h-auto min-h-24 resize-y py-3")} />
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
        className="group focus-ring relative inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 via-amber-700 to-orange-500 bg-[length:200%_100%] py-3.5 text-base font-semibold text-white shadow-[0_18px_40px_-16px_rgba(31,29,26,0.9)] transition-all duration-500 hover:bg-[position:100%_0] disabled:cursor-wait disabled:opacity-80"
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
      <p className="text-center text-xs leading-relaxed text-balance text-muted">
        <ShieldCheck aria-hidden className="mr-0.5 inline h-3.5 w-3.5 align-[-2px] text-emerald-500" /> Your information is secure and handled according to our{" "}
        <Link href="/privacy-policy" className="font-semibold text-zinc-700 hover:text-orange-600 hover:underline">
          Privacy Policy
        </Link>
      </p>
    </form>
  );
}
