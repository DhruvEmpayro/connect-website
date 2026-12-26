import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ContactForm } from "@/components/forms/ContactForm";

beforeAll(() => {
  window.scrollTo = jest.fn();
});

describe("ContactForm", () => {
  it("shows validation errors for empty submit", async () => {
    const user = userEvent.setup();
    const onStage = jest.fn();
    render(<ContactForm onStage={onStage} />);

    await user.click(screen.getByRole("button", { name: /Submit Request/i }));

    expect(await screen.findByText(/Full name is required/i)).toBeInTheDocument();
    expect(onStage.mock.calls).toEqual([["error"]]);
    expect(screen.getByText(/Work email is required/i)).toBeInTheDocument();
  });

  it("sends the form without the optional fields", async () => {
    const user = userEvent.setup();
    const fill = async (box: HTMLElement, text: string) => {
      await user.click(box);
      await user.paste(text);
    };
    const fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 200, headers: new Map([["content-type", "application/json"]]), json: async () => ({ success: true, message: "Thank you" }) });
    const realFetch = global.fetch;
    global.fetch = fetchMock;
    const onStage = jest.fn();
    try {
      render(<ContactForm onStage={onStage} />);
      expect(screen.getAllByRole("combobox")).toHaveLength(4);
      await fill(screen.getByRole("textbox", { name: "Full Name" }), "Asha Rao");
      await fill(screen.getByRole("textbox", { name: "Company Name" }), "Acme");
      await fill(screen.getByRole("textbox", { name: "Work Email" }), "asha@acme.test");
      await fill(screen.getByRole("textbox", { name: "Phone Number" }), "9876543210");
      await user.click(screen.getByRole("combobox", { name: "Company Size" }));
      await user.click(screen.getByRole("option", { name: /^11–50/ }));
      await user.click(screen.getByRole("combobox", { name: "Industry" }));
      await user.click(screen.getByRole("option", { name: "Energy" }));
      await user.click(screen.getByRole("button", { name: /Submit Request/i }));
      expect(await screen.findByText("Request received!")).toBeInTheDocument();
      expect(onStage).toHaveBeenLastCalledWith("sent");
      expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
        fullName: "Asha Rao", companyName: "Acme", workEmail: "asha@acme.test", employeeSize: "11-50", industry: "energy", designation: "", decisionRole: "", manageRequirement: ["connect_chat"], meetingDate: "",
      });
    } finally {
      global.fetch = realFetch;
    }
  });

  it("lets people pick the products they want", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    expect(screen.getByRole("button", { name: "Connect (Chat)" })).toHaveAttribute("aria-pressed", "true");
    const payroll = screen.getByRole("button", { name: "Payroll" });
    expect(payroll).toHaveAttribute("aria-pressed", "false");
    await user.click(payroll);
    expect(payroll).toHaveAttribute("aria-pressed", "true");
  });

  it("shows the demo time only when asked, and moves to it", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    expect(screen.queryByText("Preferred meeting time")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Choose a time for a demo/ }));
    expect(screen.getByText("Preferred meeting time")).toBeInTheDocument();
    await waitFor(() => expect(document.activeElement?.id).toMatch(/meetingDate$/));
  });
});
