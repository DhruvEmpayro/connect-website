import { toConnectPricing, type ApiPlan } from "@/lib/planData";

const plan = (extra: Partial<ApiPlan>): ApiPlan => ({ key: "Connect AI", name: "Connect AI", kind: "addon", suite: "Connect", monthly: 299, yearly: 269, ...extra });
const first = (p: ApiPlan) => {
  const pricing = toConnectPricing({ showPricing: true, plans: [p] });
  if (!pricing.ok) throw new Error("expected plans");
  return pricing.plans[0];
};

describe("plan text corrections", () => {
  const wrong = "Advanced collaboration and communication management tools.";

  it("corrects the known mistakes", () => {
    const ai = first(plan({ description: wrong, featureGroups: [{ title: "AI", items: ["AI Bases Message Rephrase"] }] }));
    expect(ai.description).toBe("Everything in Connect Pro, with AI that helps you rephrase messages.");
    expect(ai.featureGroups[0].items).toEqual(["AI-Based Message Rephrase"]);
  });

  it("leaves everything else as it is in the price list", () => {
    expect(first(plan({ description: "New text" })).description).toBe("New text");
    expect(first(plan({ key: "Connect Pro", description: wrong })).description).toBe(wrong);
  });
});
