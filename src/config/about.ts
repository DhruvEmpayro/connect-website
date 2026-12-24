import { ChartLine, ClipboardCheck, Compass, HeartHandshake, Lightbulb, type LucideIcon, MessagesSquare, MessageCircleQuestion, Package, Rocket, ShieldCheck, Target, Users, Wallet } from "lucide-react";
import { hiringMarkUrl } from "@/config/brandLogos";

export const MISSION = "To help every organization communicate clearly, with conversations, calls, meetings, and files in one secure place.";
export const VISION = "A workplace where every team can go from a message to a meeting to a decision without losing the thread.";

/** Each line on the board: what work looked like before, and what Connect does about it. */
export const PROBLEMS = [
  { before: "Work chat on personal apps", after: "One workspace the company owns" },
  { before: "Five tools for one conversation", after: "Chat, calls, meetings, files together" },
  { before: "Decisions lost in old messages", after: "Threads, pins, reminders, and search" },
  { before: "Access stays when people leave", after: "Admins control who has access" },
];

/** Colours follow the Connect mark, from its red end to its blue one. */
export const JOURNEY: { icon: LucideIcon; colour: string; title: string; text: string }[] = [
  { icon: MessageCircleQuestion, colour: "#e8460f", title: "The problem", text: "Growing teams ran their work on personal chat apps, email threads, and separate meeting tools. The company owned none of those conversations." },
  { icon: Lightbulb, colour: "#d99a00", title: "The idea", text: "Build communication into EMPAYRO, so the platform that manages people also connects them." },
  { icon: MessagesSquare, colour: "#12984a", title: "The product", text: "Connect brings messages, calls, meetings, files, reminders, and to-dos together on web, desktop, and mobile." },
  { icon: Rocket, colour: "#0d6be0", title: "What's next", text: "More help from AI, smarter workflows, and closer links with the other EMPAYRO products." },
];

export const VALUES: { icon: LucideIcon; colour: string; title: string; text: string }[] = [
  { icon: Lightbulb, colour: "#ff6a4d", title: "Clarity", text: "Communication should remove friction, not add one more tool." },
  { icon: ShieldCheck, colour: "#ff9a3d", title: "Responsibility", text: "Company data belongs to the company, encrypted and controlled by its admins." },
  { icon: Users, colour: "#f2d20f", title: "Connection", text: "Teams work best when messages, meetings, and files share one place." },
  { icon: Target, colour: "#6fe05a", title: "Usefulness", text: "Every feature has to help people reply faster or follow through." },
  { icon: Compass, colour: "#5cd8fd", title: "Craft", text: "Fast, careful apps on every device your team uses." },
  { icon: HeartHandshake, colour: "#6fa8ff", title: "Partnership", text: "We set up alongside our customers and build from their feedback." },
];

export type Product = { name: string; text: string; path: string; logo?: string; icon?: LucideIcon; colour?: string };

/** Colours match the Products menu on empayro.com. */
export const PRODUCTS: Product[] = [
  { icon: Users, colour: "#0078D4", name: "HRMS", path: "/hrms", text: "Employees, attendance, leave, and onboarding" },
  { icon: Wallet, colour: "#059669", name: "Payroll", path: "/payroll", text: "Compliant, automated salary processing" },
  { icon: ClipboardCheck, colour: "#141210", name: "Projects", path: "/pms", text: "Plan projects, assign and track tasks" },
  { icon: ChartLine, colour: "#4F46E5", name: "Performance", path: "/performance", text: "Goals, reviews, and team performance" },
  { icon: Package, colour: "#7C3AED", name: "Assets", path: "/asset", text: "Ownership, maintenance, and lifecycle" },
  { logo: hiringMarkUrl, name: "Hiring", path: "/hiring", text: "Openings, applicants, and interviews" },
];
