export type BillingCycle = "monthly" | "yearly";

export type PricingPlan = {
  id: string;
  name: string;
  description: string;
  /** Placeholder until real pricing is provided */
  monthlyPriceLabel: string;
  yearlyPriceLabel: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
};

/**
 * Pricing is intentionally placeholder-driven.
 * Replace labels and entitlements when commercial packaging is finalized.
 */
export const pricingConfig = {
  currencyNote:
    "Plan prices are configurable placeholders and will be updated when commercial packaging is finalized.",
  showFreePlan: false,
  plans: [
    {
      id: "professional",
      name: "Professional",
      description:
        "For growing teams that need messaging, calls, and everyday collaboration.",
      monthlyPriceLabel: "Contact for pricing",
      yearlyPriceLabel: "Contact for pricing",
      ctaLabel: "Contact Sales",
      ctaHref: "/contact",
      features: [
        "Direct & group messaging",
        "Voice & video Connect calls",
        "File sharing & search",
        "Drafts and reminders",
        "Desktop & mobile access",
      ],
    },
    {
      id: "business",
      name: "Business",
      description:
        "For organizations that need broader collaboration, meetings, and admin-friendly controls.",
      monthlyPriceLabel: "Contact for pricing",
      yearlyPriceLabel: "Contact for pricing",
      highlighted: true,
      ctaLabel: "Request a Demo",
      ctaHref: "/request-demo",
      features: [
        "Everything in Professional",
        "Group Connect calls",
        "Meeting scheduling & RSVPs",
        "External guest invitations",
        "Smart inbox tools",
        "Call history & host controls",
      ],
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description:
        "For larger companies that need tailored rollout, support, and packaging.",
      monthlyPriceLabel: "Custom",
      yearlyPriceLabel: "Custom",
      ctaLabel: "Contact Sales",
      ctaHref: "/contact",
      features: [
        "Everything in Business",
        "Custom onboarding support",
        "Flexible packaging",
        "Priority commercial support",
        "Workspace productivity tools",
      ],
    },
  ] satisfies PricingPlan[],
  comparisonRows: [
    {
      feature: "Direct & group messaging",
      professional: true,
      business: true,
      enterprise: true,
    },
    {
      feature: "Voice & video calls",
      professional: true,
      business: true,
      enterprise: true,
    },
    {
      feature: "Group Connect calls",
      professional: false,
      business: true,
      enterprise: true,
    },
    {
      feature: "Meeting scheduling",
      professional: false,
      business: true,
      enterprise: true,
    },
    {
      feature: "External guest invitations",
      professional: false,
      business: true,
      enterprise: true,
    },
    {
      feature: "File sharing & smart search",
      professional: true,
      business: true,
      enterprise: true,
    },
    {
      feature: "Drafts, scheduled messages & reminders",
      professional: true,
      business: true,
      enterprise: true,
    },
    {
      feature: "Call history & host controls",
      professional: false,
      business: true,
      enterprise: true,
    },
    {
      feature: "Custom commercial packaging",
      professional: false,
      business: false,
      enterprise: true,
    },
  ],
  faqs: [
    {
      question: "Are the prices shown final?",
      answer:
        "No. Pricing labels are configurable placeholders until official subscription packaging is published.",
    },
    {
      question: "Can we start with a demo before choosing a plan?",
      answer:
        "Yes. Request a demo to explore EMPAYRO Connect with your team and discuss packaging that fits your organization.",
    },
    {
      question: "Do you offer yearly billing?",
      answer:
        "Yearly and monthly packaging options can be discussed with sales once commercial terms are confirmed for your organization.",
    },
    {
      question: "Is there an Enterprise option?",
      answer:
        "Yes. Enterprise packaging is available for organizations that need tailored rollout and commercial terms.",
    },
  ],
};
