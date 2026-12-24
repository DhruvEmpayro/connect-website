/**
 * Partner Program: the facts, fields, and rules are those of the main empayro.com
 * Partner page (Empayro-Home-Page/frontend/src/features/partner), because both
 * post to POST /api/v1/website/partner.
 */

export const PARTNER_MESSAGE_LIMIT = 600;

export type PartnerFields = {
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  message: string;
};

export type PartnerErrors = Partial<Record<keyof PartnerFields, string>>;

export const EMPTY_PARTNER: PartnerFields = {
  fullName: "",
  companyName: "",
  workEmail: "",
  phone: "",
  message: "",
};

export function validatePartner(fields: PartnerFields): PartnerErrors {
  const errs: PartnerErrors = {};

  if (!fields.fullName.trim()) errs.fullName = "Full name is required.";
  if (!fields.companyName.trim()) errs.companyName = "Company name is required.";

  const email = fields.workEmail.trim();
  if (!email) errs.workEmail = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.workEmail = "Enter a valid email address.";

  const phone = fields.phone.trim();
  if (!phone) errs.phone = "Phone number is required.";
  else if (!/^[+]?[0-9\s()-]{7,20}$/.test(phone)) errs.phone = "Enter a valid phone number.";
  else {
    const digits = phone.replace(/\D/g, "").length;
    if (digits < 10 || digits > 15) errs.phone = "Phone number must contain 10–15 digits.";
  }

  if (fields.message.trim().length > PARTNER_MESSAGE_LIMIT) {
    errs.message = `Message must not exceed ${PARTNER_MESSAGE_LIMIT} characters.`;
  }
  return errs;
}

/** Keeps only digits, spaces, ( ) - and one leading + (same as the main site). */
export function cleanPhone(value: string) {
  let v = value.replace(/[^\d+\s()-]/g, "");
  if (v.includes("+")) v = v.charAt(0) === "+" ? "+" + v.slice(1).replace(/\+/g, "") : v.replace(/\+/g, "");
  return v;
}

export const PARTNER_TYPES = [
  { id: "hr", name: "HR consultants", text: "Give your clients one place for employee records, attendance, leave, and payroll." },
  { id: "recruitment", name: "Recruitment firms", text: "You find the people. EMPAYRO helps your clients onboard and manage them." },
  { id: "payroll", name: "Payroll firms", text: "Attendance, leave, and salary data in one system means less manual work every month." },
  { id: "reseller", name: "Software resellers", text: "Add HRMS, payroll, projects, hiring, and team chat to what you already sell." },
  { id: "biometric", name: "Biometric and attendance vendors", text: "Your devices record attendance. EMPAYRO turns it into leave and payroll." },
  { id: "coach", name: "Business coaches and consultants", text: "Help growing businesses replace spreadsheets with a system that runs every day." },
] as const;
export type PartnerType = (typeof PARTNER_TYPES)[number];

/** What a partner gets: shown short in the hero, and with the text above the form. */
export const PARTNER_BENEFITS = [
  { title: "Commission on every client", text: "Based on the revenue we collect from the businesses you refer." },
  { title: "Free to join", text: "You get portal access and training material at no cost." },
  { title: "We handle the work", text: "Our team runs the demos, onboarding, and support." },
  { title: "Reply in two working days", text: "Our partner team reviews every application." },
] as const;

export const PARTNER_FAQS = [
  {
    question: "Who can become an EMPAYRO referral partner?",
    answer:
      "Chartered accountants, HR consultants, business consultants, agencies, and anyone who works with small and growing businesses in India.",
  },
  {
    question: "How and when is commission paid?",
    answer:
      "Commission is calculated on collected revenue and paid by bank transfer according to your tier: quarterly for Silver, and monthly for Gold and Platinum.",
  },
  {
    question: "Is there a cost to join the Referral Program?",
    answer: "No. Joining is free. You get portal access, training material, and your referral link at no cost.",
  },
  {
    question: "Can I move up a tier?",
    answer:
      "Yes. Tiers are reviewed every quarter based on your active referred clients, and you move up automatically once you cross a threshold.",
  },
  {
    question: "Do I need to handle client support myself?",
    answer:
      "No. EMPAYRO’s team handles demos, onboarding, and ongoing support. You make the referral, and we take care of everything after that.",
  },
] as const;
