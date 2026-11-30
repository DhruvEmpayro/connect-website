import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DemoRequestForm } from "@/components/forms/DemoRequestForm";

describe("DemoRequestForm", () => {
  it("validates required demo fields", async () => {
    const user = userEvent.setup();
    render(<DemoRequestForm />);

    await user.click(screen.getByRole("button", { name: /Request demo/i }));

    expect(await screen.findByText(/Please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid business email/i)).toBeInTheDocument();
  });
});
