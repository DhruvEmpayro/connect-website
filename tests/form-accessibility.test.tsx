import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { ContactForm } from "@/components/forms/ContactForm";
import { PartnerForm } from "@/components/forms/PartnerForm";
import { Select } from "@/components/forms/Select";

beforeAll(() => {
  window.scrollTo = jest.fn();
});

const OPTIONS = ["Finance", "Healthcare", "Hospitality", "Retail"].map((label) => ({ label, value: label.toLowerCase() }));

function Example() {
  const [value, setValue] = useState("");
  return (
    <>
      <label htmlFor="industry">Industry</label>
      <Select id="industry" value={value} options={OPTIONS} placeholder="Select industry" onChange={setValue} />
    </>
  );
}

describe("form errors", () => {
  it.each([
    ["contact", <ContactForm key="c" />, /Submit Request/i],
    ["partner", <PartnerForm key="p" />, /Become a Partner/i],
  ])("%s form: moves to the first field with an error, and links the message to it", async (_, form, submit) => {
    const user = userEvent.setup();
    render(form);
    await user.click(screen.getByRole("button", { name: submit }));

    const name = screen.getByRole("textbox", { name: "Full Name" });
    await waitFor(() => expect(name).toHaveFocus());
    expect(name).toBeInvalid();
    expect(name).toHaveAccessibleDescription("Full name is required.");
  });

  it("goes to the next wrong field once the first ones are right", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.type(screen.getByRole("textbox", { name: "Full Name" }), "Asha Rao");
    await user.type(screen.getByRole("textbox", { name: "Company Name" }), "Acme");
    await user.click(screen.getByRole("button", { name: /Submit Request/i }));
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Work Email" })).toHaveFocus());
    expect(screen.getByRole("combobox", { name: "Industry" })).toHaveAccessibleDescription("Please select your industry.");
  });
});

describe("Select", () => {
  const active = (box: HTMLElement) => document.getElementById(box.getAttribute("aria-activedescendant") ?? "")?.textContent;

  it("works with the arrow keys, Home, End, and Enter", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const box = screen.getByRole("combobox", { name: "Industry" });
    await user.tab();
    await user.keyboard("{ArrowDown}");
    expect(active(box)).toBe("Finance");
    await user.keyboard("{ArrowDown}");
    expect(active(box)).toBe("Healthcare");
    await user.keyboard("{End}");
    expect(active(box)).toBe("Retail");
    await user.keyboard("{Home}{ArrowDown}{ArrowDown}{Enter}");
    expect(box).toHaveTextContent("Hospitality");
    expect(box).toHaveAttribute("aria-expanded", "false");
    expect(box).toHaveFocus();
  });

  it("finds options by typing, and Escape changes nothing", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const box = screen.getByRole("combobox", { name: "Industry" });
    await user.tab();
    await user.keyboard("ho");
    expect(active(box)).toBe("Hospitality");
    await user.keyboard("{Escape}");
    expect(box).toHaveAttribute("aria-expanded", "false");
    expect(box).toHaveTextContent("Select industry");
  });

  it("works with the mouse", async () => {
    const user = userEvent.setup();
    render(<Example />);
    const box = screen.getByRole("combobox", { name: "Industry" });
    await user.click(box);
    await user.click(screen.getByRole("option", { name: "Retail" }));
    expect(box).toHaveTextContent("Retail");
  });
});
