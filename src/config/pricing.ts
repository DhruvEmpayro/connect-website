export type BillingCycle = "monthly" | "yearly";

export type PricingPlan = {
  id: "connect" | "pro" | "ai";
  name: string;
  description: string;
  monthlyPriceLabel: string;
  yearlyPriceLabel: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
};

/**
 * Aligned directly with Empayro-Backend/src/modules/connectPlan.js
 * Tiers: Connect, Connect Pro, Connect AI.
 */
export const pricingConfig = {
  currencyNote:
    "Connect is offered in three tiers—Connect, Connect Pro, and Connect AI—with customizable feature access managed in Empayro Business.",
  showFreePlan: false,
  plans: [
    {
      id: "connect",
      name: "Connect",
      description:
        "Core workplace messaging, threads, polls, broadcasts, shared files, drafts, tasks, and 1-to-1 voice calls.",
      monthlyPriceLabel: "Contact for pricing",
      yearlyPriceLabel: "Contact for pricing",
      ctaLabel: "Contact Sales",
      ctaHref: "/contact",
      features: [
        "Direct & group messaging with threads",
        "1-to-1 voice Connect calls",
        "Polls, broadcasts, drafts & tasks",
        "File sharing, audio files & smart search",
        "Web, desktop & mobile access",
      ],
    },
    {
      id: "pro",
      name: "Connect Pro",
      description:
        "Adds video calling, screen sharing, group voice calls, 1-to-1 meetings, reminders, and message scheduling.",
      monthlyPriceLabel: "Contact for pricing",
      yearlyPriceLabel: "Contact for pricing",
      highlighted: true,
      ctaLabel: "Contact Sales",
      ctaHref: "/contact",
      features: [
        "Everything in Connect",
        "1-to-1 video calls & screen sharing",
        "Group voice calls & 1-to-1 meetings",
        "Message scheduling & reminders",
        "Send videos, record voice clips & Availability",
        "Mobile Chat Lock (iOS & Android)",
      ],
    },
    {
      id: "ai",
      name: "Connect AI",
      description:
        "Complete collaboration suite with group video calls, multi-person meetings, and AI-based message rephrase.",
      monthlyPriceLabel: "Custom",
      yearlyPriceLabel: "Custom",
      ctaLabel: "Contact Sales",
      ctaHref: "/contact",
      features: [
        "Everything in Connect Pro",
        "Group video calls",
        "Group meetings with guest invites",
        "AI-based chat rephrase",
        "Priority onboarding & workspace support",
      ],
    },
  ] satisfies PricingPlan[],
  comparisonRows: [
    {
      feature: "Direct & group messaging, threads, polls & broadcasts",
      connect: true,
      pro: true,
      ai: true,
    },
    {
      feature: "1-to-1 voice calls & shared file search",
      connect: true,
      pro: true,
      ai: true,
    },
    {
      feature: "Drafts & workspace tasks (to-dos)",
      connect: true,
      pro: true,
      ai: true,
    },
    {
      feature: "Send & share video files",
      connect: false,
      pro: true,
      ai: true,
    },
    {
      feature: "Message scheduling & reminders",
      connect: false,
      pro: true,
      ai: true,
    },
    {
      feature: "Record voice messages & Availability status",
      connect: false,
      pro: true,
      ai: true,
    },
    {
      feature: "1-to-1 video calls & screen sharing",
      connect: false,
      pro: true,
      ai: true,
    },
    {
      feature: "Group voice calls & 1-to-1 meetings",
      connect: false,
      pro: true,
      ai: true,
    },
    {
      feature: "Mobile Chat Lock (iOS & Android)",
      connect: false,
      pro: true,
      ai: true,
    },
    {
      feature: "Group video calls & group meetings",
      connect: false,
      pro: false,
      ai: true,
    },
    {
      feature: "AI-based chat rephrase",
      connect: false,
      pro: false,
      ai: true,
    },
  ],
  faqs: [
    {
      question: "What are the EMPAYRO Connect plans?",
      answer:
        "EMPAYRO Connect is available in three tiers: Connect (core messaging, files, tasks, and 1-to-1 voice), Connect Pro (adds video calls, screen sharing, group voice, 1-to-1 meetings, scheduling, reminders, and mobile Chat Lock), and Connect AI (adds group video calls, group meetings, and AI chat rephrase).",
    },
    {
      question: "Can company owners customize which features are enabled per plan?",
      answer:
        "Yes. Organization owners can manage Connect feature entitlements from Empayro Business (Plan Access → Connect) to match their company policies.",
    },
    {
      question: "Can we discuss a demo or custom rollout before choosing a tier?",
      answer:
        "Yes. Reach out through Contact Us or email sales@empayro.com to schedule a walkthrough and discuss monthly or yearly packaging.",
    },
    {
      question: "Does Connect work across web, desktop, and mobile?",
      answer:
        "Yes. Connect runs on web browsers, desktop (Windows/macOS Electron app), and mobile (iOS and Android), with admin-level platform access controls.",
    },
  ],
};
