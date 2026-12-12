import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { toConnectPricing, type ApiPlan } from "@/lib/planData";


const plan = (key: string, monthly: number, yearly: number, extra: Partial<ApiPlan> = {}): ApiPlan => ({
  key, name: key, kind: "addon", suite: "Connect", monthly, yearly, featureGroups: [{ title: "Communication", items: [key] }], ...extra,
});

describe("PricingPlans", () => {
  it("toggles billing cycle", async () => {
    const user = userEvent.setup();
    const pricing = toConnectPricing({ showPricing: true, plans: [plan("Connect", 100, 90), plan("Connect Pro", 200, 180)] });
    if (!pricing.ok) throw new Error("expected plans");
    render(<PricingPlans pricing={pricing} />);

    const yearly = screen.getByRole("button", { name: "yearly" });
    const monthly = screen.getByRole("button", { name: "monthly" });
    expect(yearly).toHaveAttribute("aria-pressed", "true");

    await user.click(monthly);
    expect(monthly).toHaveAttribute("aria-pressed", "true");
  });
});
