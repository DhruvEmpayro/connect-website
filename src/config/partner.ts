/**
 * Partner Program — same content, fields and rules as the main empayro.com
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
  {
    name: "HR Professionals & HR Consulting Firms",
    tag: "HR & People Consulting",
    description:
      "Deliver smarter HR solutions with EMPAYRO, helping your clients streamline employee management, attendance, leave, payroll, and everyday HR operations.",
  },
  {
    name: "Recruitment Consulting Firms",
    tag: "Recruitment & Staffing",
    description:
      "Extend your recruitment services with EMPAYRO and help clients simplify employee onboarding, attendance, leave, payroll, and workforce management.",
  },
  {
    name: "Payroll Processing Firms",
    tag: "Payroll Outsourcing",
    description:
      "Streamline payroll services with EMPAYRO by connecting employee data, attendance, leave, salary processing, and payroll workflows in one integrated HRMS.",
  },
  {
    name: "Reseller Partners",
    tag: "Software Resellers",
    description:
      "Expand your software portfolio with EMPAYRO, a complete HRMS solution for managing employee data, attendance, leave, payroll, and core HR operations.",
  },
  {
    name: "Biometric & BMS Firms",
    tag: "Biometric & Attendance Vendors",
    description:
      "Connect biometric and attendance solutions with EMPAYRO to help businesses automate attendance, leave, payroll, and workforce management.",
  },
  {
    name: "Business Coaches & Business Consulting Firms",
    tag: "Business Coaching & Consulting",
    description:
      "Enhance your consulting services with EMPAYRO and help businesses simplify HR processes, automate workforce management, and improve operational efficiency.",
  },
] as const;

export const PARTNER_HIGHLIGHTS = [
  "Lucrative Referral Rewards",
  "Dedicated Partner Support",
  "Co-marketing Opportunities",
  "Fast 2-Day Review",
] as const;

export const PARTNER_FAQS = [
  {
    question: "Who can become an EMPAYRO referral partner?",
    answer:
      "CAs, HR consultants, business consultants, agencies, and anyone already connected with SMEs and growing businesses across India.",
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
