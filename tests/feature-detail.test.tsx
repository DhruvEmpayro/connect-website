import { render, screen } from "@testing-library/react";
import { FeatureDetailView } from "@/components/features/FeatureDetailView";

describe("FeatureDetailView", () => {
  it("renders messaging feature detail content", () => {
    render(<FeatureDetailView slug="messaging" />);
    expect(
      screen.getByRole("heading", {
        name: /Direct messages, groups, and threads that stay organized/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Feature overview/i)).toBeInTheDocument();
    expect(screen.getByText(/Real-world use cases/i)).toBeInTheDocument();
  });
});
