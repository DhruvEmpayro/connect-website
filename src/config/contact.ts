/**
 * Contact Us options — identical values to the main empayro.com form
 * (Empayro-Home-Page/frontend/src/features/contact/ContactForm.jsx), because
 * POST /api/v1/website/contact maps them onto Sales lead fields.
 */
import { DEFAULT_COUNTRY, phoneError, type CountryCode } from "@/lib/phone";

export type Option = { label: string; value: string };

export const COMPANY_SIZES: Option[] = [
  { label: "1–10 employees", value: "1-10" },
  { label: "11–50 employees", value: "11-50" },
  { label: "51–100 employees", value: "51-100" },
  { label: "101–200 employees", value: "101-200" },
  { label: "201–500 employees", value: "201-500" },
  { label: "501–1,000 employees", value: "501-1000" },
  { label: "1,000+ employees", value: "1000+" },
];

export const DESIGNATIONS: Option[] = [
  { label: "Founder / Co-Founder", value: "founder_co_founder" },
  { label: "CEO / Director", value: "ceo_director" },
  { label: "HR / People", value: "hr_people" },
  { label: "Finance", value: "finance" },
  { label: "Operations", value: "operations" },
  { label: "IT", value: "it" },
  { label: "Admin", value: "admin" },
  { label: "Other", value: "other" },
];

export const MANAGE_REQUIREMENTS: Option[] = [
  { label: "Connect (Chat)", value: "connect_chat" },
  { label: "Employees", value: "employees" },
  { label: "HR", value: "hr" },
  { label: "Payroll", value: "payroll" },
  { label: "Project Management", value: "projects_management" },
  { label: "Operations", value: "operations" },
  { label: "Asset Management", value: "asset_management" },
  { label: "Expense Management", value: "expense_management" },
  { label: "Document Management", value: "document_management" },
];

export const INDUSTRIES: Option[] = [
  { label: "Professional Services", value: "professional_services" },
  { label: "IT & Software Services", value: "it_software_services" },
  { label: "Healthcare & Pharmaceuticals", value: "healthcare_pharmaceuticals" },
  { label: "Education and Training", value: "education_training" },
  { label: "Retail and E-commerce", value: "retail_ecommerce" },
  { label: "Hospitality / Hotels", value: "hospitality_hotels" },
  { label: "Food & Beverages", value: "food_beverages" },
  { label: "Logistics & Supply Chain", value: "logistics_supply_chain" },
  { label: "Manufacturing & Engineering", value: "manufacturing_engineering" },
  { label: "Real Estate & Construction", value: "real_estate_construction" },
  { label: "Energy", value: "energy" },
  { label: "Others", value: "others" },
];

export const DECISION_ROLES: Option[] = [
  { label: "I’m the decision-maker", value: "decision_maker" },
  { label: "I’m part of the decision-making team", value: "part_of_team" },
  { label: "I’m researching options", value: "researching_options" },
  { label: "I’m gathering information for someone else", value: "gathering_info_for_someone_else" },
];

/** 30-minute slots offered for a demo call. */
export const MEETING_SLOTS: Option[] = Array.from({ length: 21 }, (_, i) => {
  const minutes = 9 * 60 + i * 30; // 09:00 → 19:00
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const value = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  const label = `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  return { label, value };
});

export type ContactFields = {
  fullName: string;
  workEmail: string;
  phone: string;
  /** The country the number belongs to. It decides which numbers are valid. */
  phoneCountry: CountryCode;
  companyName: string;
  companySize: string;
  designation: string;
  manageRequirement: string[];
  industry: string;
  decisionRole: string;
  meetingDate: string;
  meetingTime: string;
  message: string;
};

export const EMPTY_CONTACT: ContactFields = {
  fullName: "",
  workEmail: "",
  phone: "",
  phoneCountry: DEFAULT_COUNTRY,
  companyName: "",
  companySize: "",
  designation: "",
  manageRequirement: ["connect_chat"],
  industry: "",
  decisionRole: "",
  meetingDate: "",
  meetingTime: "",
  message: "",
};

export const MESSAGE_LIMIT = 600;

export function localDateValue(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function meetingInstant(date: string, time: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  return new Date(`${date}T${time}:00`);
}

/** Absolute UTC instant so the server never guesses the visitor's timezone. */
export function toMeetingISOString(date: string, time: string) {
  return meetingInstant(date, time)?.toISOString() ?? "";
}

export function isPastSlot(date: string, time: string, now = new Date()) {
  const at = meetingInstant(date, time);
  return at ? at <= now : false;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

/** Same rules as the main site + backend (website.service.js validateContact), but stricter for phone numbers. */
export function validateContact(f: ContactFields): ContactErrors {
  const e: ContactErrors = {};
  const name = f.fullName.trim();
  if (!name) e.fullName = "Full name is required.";
  else if (name.length < 2) e.fullName = "Please enter your full name.";
  if (!f.workEmail.trim()) e.workEmail = "Work email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.workEmail.trim())) e.workEmail = "Enter a valid company email.";
  const phone = phoneError(f.phone, f.phoneCountry);
  if (phone) e.phone = phone;
  const company = f.companyName.trim();
  if (!company) e.companyName = "Company name is required.";
  else if (company.length < 2) e.companyName = "Company name must be at least 2 characters.";
  else if (company.length > 120) e.companyName = "Company name is too long.";
  if (!f.companySize) e.companySize = "Please select company size.";
  if (!f.designation) e.designation = "Please select your designation / role.";
  if (!f.manageRequirement.length) e.manageRequirement = "Please select what you would like to manage.";
  if (!f.industry) e.industry = "Please select your industry.";
  if (!f.decisionRole) e.decisionRole = "Please select your involvement in the decision-making process.";
  if (f.meetingDate && f.meetingDate < localDateValue()) e.meetingDate = "Please choose today or a future date.";
  if (f.meetingTime && !f.meetingDate) e.meetingDate = "Pick a date for this time slot.";
  if (isPastSlot(f.meetingDate, f.meetingTime)) e.meetingTime = "Please choose a future meeting time.";
  if (f.message.trim().length > MESSAGE_LIMIT) e.message = `Message must not exceed ${MESSAGE_LIMIT} characters.`;
  return e;
}
