import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "@/components/ui/Accordion";

describe("Accordion", () => {
  it("toggles FAQ answers", async () => {
    const user = userEvent.setup();
    render(
      <Accordion
        items={[
          {
            id: "one",
            question: "What is Connect?",
            answer: "A workplace communication platform.",
          },
          {
            id: "two",
            question: "Does it support meetings?",
            answer: "Yes, with scheduling and RSVPs.",
          },
        ]}
      />,
    );

    expect(
      screen.getByText("A workplace communication platform."),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Does it support meetings/i }));
    expect(
      screen.getByText("Yes, with scheduling and RSVPs."),
    ).toBeInTheDocument();
  });
});
