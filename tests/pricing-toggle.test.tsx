import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PricingPlans } from "@/components/pricing/PricingPlans";

describe("PricingPlans", () => {
  it("toggles billing cycle", async () => {
    const user = userEvent.setup();
    render(<PricingPlans />);

    const yearly = screen.getByRole("button", { name: "yearly" });
    const monthly = screen.getByRole("button", { name: "monthly" });

    expect(yearly).toHaveAttribute("aria-pressed", "true");

    await user.click(monthly);
    expect(monthly).toHaveAttribute("aria-pressed", "true");
  });
});
