"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, Building2, Loader2, Mail, MessageSquareText, Phone, ShieldCheck, User } from "lucide-react";
import { SuccessState } from "@/components/forms/ContactForm";
import { Field, fieldBase } from "@/components/forms/Field";
import { errorId, focusField } from "@/components/forms/focusField";
import {
  EMPTY_PARTNER,
  PARTNER_MESSAGE_LIMIT,
  cleanPhone,
  validatePartner,
  type PartnerErrors,
  type PartnerFields,
} from "@/config/partner";
import { ApiError, submitPartner } from "@/lib/api";
import { cn } from "@/lib/utils";

type Key = keyof PartnerFields;

/** The fields from top to bottom, to find the first one with an error. */
const ORDER: Key[] = ["fullName", "companyName", "workEmail", "phone", "message"];

/** Referral-partner application — posts to the same endpoint as empayro.com/partner. */
export function PartnerForm({ onChange }: { onChange?: (fields: PartnerFields) => void }) {
  const [fields, setFields] = useState<PartnerFields>(EMPTY_PARTNER);
  const [errors, setErrors] = useState<PartnerErrors>({});
  const [touched, setTouched] = useState<Partial<Record<Key, boolean>>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const uid = useId();
  const id = (k: Key) => `${uid}-${k}`;

  const set = (key: Key, raw: string) => {
    const value = key === "phone" ? cleanPhone(raw) : raw;
    const next = { ...fields, [key]: value };
    setFields(next);
    onChange?.(next);
    if (touched[key]) setErrors((e) => ({ ...e, [key]: validatePartner(next)[key] }));
  };

  const blur = (key: Key) => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors((e) => ({ ...e, [key]: validatePartner(fields)[key] }));
  };

  const err = (k: Key) => (touched[k] ? errors[k] : undefined);
  const describedBy = (k: Key) => (err(k) ? errorId(id(k)) : undefined);
  const aria = (k: Key) => ({ "aria-required": true, "aria-invalid": Boolean(err(k)), "aria-describedby": describedBy(k) });
  const focusFirst = (found: PartnerErrors) => {
    const first = ORDER.find((k) => found[k]);
    // After React has shown the messages, so a screen reader reads the field together with its error.
    if (first) requestAnimationFrame(() => focusField(id(first)));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setTouched(Object.fromEntries(Object.keys(EMPTY_PARTNER).map((k) => [k, true])));
    const v = validatePartner(fields);
    setErrors(v);
    if (Object.keys(v).length) {
      setSubmitError("Please fix the highlighted fields.");
      focusFirst(v);
      return;
    }

    setLoading(true);
    setSubmitError("");
    try {
      const result = await submitPartner({
        fullName: fields.fullName.trim(),
        companyName: fields.companyName.trim(),
        workEmail: fields.workEmail.trim(),
        phone: fields.phone.trim(),
        message: fields.message.trim(),
      });
      setSuccess(result.message);
    } catch (error) {
      if (error instanceof ApiError) {
        const fieldErrors = error.fields as PartnerErrors;
        if (Object.keys(fieldErrors).length) {
          setErrors((prev) => ({ ...prev, ...fieldErrors }));
          setTouched((prev) => ({ ...prev, ...Object.fromEntries(Object.keys(fieldErrors).map((k) => [k, true])) }));
          focusFirst(fieldErrors);
        }
        setSubmitError(error.message);
      } else {
        setSubmitError("Could not submit. Please check the form and try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFields(EMPTY_PARTNER);
    onChange?.(EMPTY_PARTNER);
    setErrors({});
    setTouched({});
    setSubmitError("");
    setSuccess(null);
  };

  if (success !== null) {
    return (
      <SuccessState
        message={success}
        onReset={reset}
        resetLabel="Submit another application"
        fallback="Thank you! Your partnership request has been successfully submitted. A confirmation email has been sent to you. Our team will review your request and respond within two working days."
      />
    );
  }

  const inputClass = (k: Key) => cn(fieldBase, err(k) ? "border-red-400" : "border-border");

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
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
      </div>
      <Field label="Email Address" icon={<Mail className="h-4 w-4" />} error={err("workEmail")} htmlFor={id("workEmail")}>
        <input id={id("workEmail")} name="workEmail" type="email" autoComplete="email" placeholder="Enter your email address"
          value={fields.workEmail} onChange={(e) => set("workEmail", e.target.value)} onBlur={() => blur("workEmail")}
          {...aria("workEmail")} className={inputClass("workEmail")} />
      </Field>
      <Field label="Phone Number" icon={<Phone className="h-4 w-4" />} error={err("phone")} htmlFor={id("phone")}>
        <input id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20}
          placeholder="Enter your phone number"
          value={fields.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")}
          {...aria("phone")} className={inputClass("phone")} />
      </Field>
      <Field label="Message" required={false} counter={`${fields.message.length}/${PARTNER_MESSAGE_LIMIT}`}
        icon={<MessageSquareText className="h-4 w-4" />} error={err("message")} htmlFor={id("message")}>
        <textarea id={id("message")} rows={4} maxLength={PARTNER_MESSAGE_LIMIT}
          placeholder="Tell us about your partnership interest..."
          value={fields.message} onChange={(e) => set("message", e.target.value)} onBlur={() => blur("message")}
          aria-invalid={Boolean(err("message"))} aria-describedby={describedBy("message")}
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
        className="group focus-ring relative inline-flex h-13 w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-orange-500 via-amber-700 to-orange-500 bg-[length:200%_100%] py-3.5 text-base font-semibold text-white shadow-[0_18px_40px_-16px_rgba(31,29,26,0.9)] transition-all duration-500 hover:bg-[position:100%_0] disabled:cursor-wait disabled:opacity-80"
      >
        {loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
          </>
        ) : (
          <>
            Become a Partner <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
