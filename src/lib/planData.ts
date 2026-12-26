/**
 * Connect pricing — 100% from the Empayro Business price list
 * (GET /api/v1/website/plans, managed in Business → Plans & Pricing).
 * Mirrors the main site (Empayro-Home-Page/frontend/src/hooks/usePlans.js
 * `fromApi`): the "Connect" tab = add-ons with suite "Connect", and the
 * Enterprise section = the base plan with customPricing.
 * There is deliberately no built-in copy of plans or prices here.
 */

/** One row of GET /api/v1/website/plans. */
export type ApiPlan = {
  key: string;
  kind: string;
  suite?: string | null;
  name: string;
  monthly: number;
  yearly: number;
  minEmployees?: number | null;
  maxEmployees?: number | null;
  popular?: boolean;
  customPricing?: boolean;
  description?: string;
  titlesec?: string;
  empdes?: string;
  note?: string;
  featureGroups?: { title: string; items: string[] }[];
  icons?: { icon: string; label: string }[];
  badgeIcon?: string;
};

export type PlanView = {
  key: string;
  name: string;
  monthly: number;
  yearly: number;
  popular: boolean;
  description: string;
  /** "Everything in Connect +" */
  titlesec: string;
  /** "(Minimum 10 Employees)" */
  empdes: string;
  note: string;
  featureGroups: { title: string; items: string[] }[];
  /** Icon names as stored in Business (FiMessageSquare …) + label. */
  icons: { icon: string; label: string }[];
};

export type ComparisonRow = { group: string; feature: string; included: boolean[] };

export type ConnectPricing =
  | {
      ok: true;
      showPricing: boolean;
      plans: PlanView[];
      enterprise: PlanView | null;
      /** Built from each Connect tier's own backend features + what it inherits. */
      comparison: ComparisonRow[];
    }
  | { ok: false };

/**
 * Corrections for text that is wrong in the Business price list. Each one only replaces the exact wrong text,
 * so it does nothing once the text is corrected in Business → Plans & Pricing, and can then be removed.
 */
const fixFeature = (item: string) => (item.trim() === "AI Bases Message Rephrase" ? "AI-Based Message Rephrase" : item);
const fixDescription = (p: ApiPlan) =>
  p.key === "Connect AI" && p.description === "Advanced collaboration and communication management tools."
    ? "Everything in Connect Pro, with AI that helps you rephrase messages."
    : p.description || "";

const toView = (p: ApiPlan): PlanView => ({
  key: p.key,
  name: p.name,
  monthly: Number(p.monthly) || 0,
  yearly: Number(p.yearly) || 0,
  popular: Boolean(p.popular),
  description: fixDescription(p),
  titlesec: p.titlesec || "",
  empdes: p.empdes || "",
  note: p.note || "",
  featureGroups: (p.featureGroups || []).filter((g) => g.items?.length).map((g) => ({ ...g, items: g.items.map(fixFeature) })),
  icons: (p.icons || []).filter((i) => i.icon && i.label),
});

/** "Everything in Connect +": the plan also has all that the plan before it has. */
export const buildsOnPrevious = (plan: PlanView) => /^everything in/i.test(plan.titlesec.trim());

/** Every feature with the plans that have it: listed on the plan itself, or on a plan it builds on. */
export function buildComparison(plans: PlanView[]): ComparisonRow[] {
  const rows = new Map<string, ComparisonRow>();
  let inherited = new Set<string>();
  plans.forEach((plan, index) => {
    const has = buildsOnPrevious(plan) ? new Set(inherited) : new Set<string>();
    plan.featureGroups.forEach((group) =>
      group.items.forEach((item) => {
        const feature = item.trim();
        if (!feature) return;
        has.add(feature);
        if (!rows.has(feature)) rows.set(feature, { group: group.title, feature, included: plans.map(() => false) });
      }),
    );
    has.forEach((feature) => {
      rows.get(feature)!.included[index] = true;
    });
    inherited = has;
  });
  return [...rows.values()];
}

export function toConnectPricing(data: { showPricing?: boolean; plans?: ApiPlan[] } | null): ConnectPricing {
  const rows = data?.plans || [];
  const plans = rows.filter((p) => p.kind === "addon" && p.suite === "Connect").map(toView);
  if (!plans.length) return { ok: false };
  const enterpriseRow = rows.find((p) => p.kind === "plan" && p.customPricing);
  return {
    ok: true,
    showPricing: Boolean(data?.showPricing),
    plans,
    enterprise: enterpriseRow ? toView(enterpriseRow) : null,
    comparison: buildComparison(plans),
  };
}

/** Same formatting as the main site: ₹ with Indian digit grouping. */
export const rupees = (n: number) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

/** Main site rule: when "Show prices on website" is off, every card shows "Free". */
export const priceLabel = (p: PlanView, showPricing: boolean, cycle: "monthly" | "yearly") =>
  showPricing ? rupees(cycle === "monthly" ? p.monthly : p.yearly) : "Free";

/** Biggest yearly saving across the tiers, from live prices (main site shows it as "X% OFF"). */
export const yearlySavingPct = (plans: PlanView[]) =>
  Math.max(0, ...plans.map((p) => (p.monthly > 0 ? Math.round(((p.monthly - p.yearly) / p.monthly) * 100) : 0)));
