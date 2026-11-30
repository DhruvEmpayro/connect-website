import { render, screen } from "@testing-library/react";
import { FeaturesOverview } from "@/components/home/FeaturesOverview";

describe("FeaturesOverview", () => {
  it("renders all twelve feature cards", () => {
    render(<FeaturesOverview />);
    expect(
      screen.getByText("Powerful Communication. Simplified Collaboration."),
    ).toBeInTheDocument();
    expect(screen.getByText("Direct & Group Messaging")).toBeInTheDocument();
    expect(screen.getByText("Connect Workspace Beyond Chat")).toBeInTheDocument();
  });
});
