import { render, screen } from "@testing-library/react";
import { FeatureDetailView } from "@/components/features/FeatureDetailView";

describe("FeatureDetailView", () => {
  it("renders messaging feature detail content", () => {
    render(<FeatureDetailView slug="messaging" />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Conversations that move work forward/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Every capability, live/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "From first message to final decision." })).toBeInTheDocument();
  });
});
