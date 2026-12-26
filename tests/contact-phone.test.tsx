import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { ContactForm } from "@/components/forms/ContactForm";

// The country list is long, which makes these slow on a busy computer.
jest.setTimeout(30000);

const field = () => screen.getByLabelText(/^Phone Number/) as HTMLInputElement;
const digits = () => field().value.replace(/\D/g, "");
const code = () => screen.getByRole("button", { name: /^Country code/ });

async function pickCountry(user: UserEvent, name: string) {
  await user.click(code());
  // In one go: a full list of countries for every letter makes the test slow.
  await user.click(screen.getByLabelText("Search country or code"));
  await user.paste(name);
  await user.click(within(screen.getByLabelText("Countries")).getByText(name));
  await waitFor(() => expect(screen.queryByLabelText("Countries")).not.toBeInTheDocument());
}

async function pick(user: UserEvent, label: RegExp, option: RegExp) {
  await user.click(screen.getByLabelText(label));
  await user.click(await screen.findByRole("button", { name: option }));
}

async function fillOthers(user: UserEvent) {
  await user.type(screen.getByLabelText(/^Full Name/), "Asha Patel");
  await user.type(screen.getByLabelText(/^Company Name/), "Acme");
  await user.type(screen.getByLabelText(/^Work Email/), "asha@example.com");
  await pick(user, /^Company Size/, /^1–10/);
  await pick(user, /^Designation/, /^IT$/);
  await pick(user, /^Industry/, /^Energy$/);
  await pick(user, /^Involved/, /researching/);
}

const send = (user: UserEvent) => user.click(screen.getByRole("button", { name: /Submit Request/ }));

describe("Contact form phone number", () => {
  let user: UserEvent;
  const post = jest.fn();
  beforeAll(() => {
    window.scrollTo = jest.fn();
  });
  beforeEach(() => {
    user = userEvent.setup({ delay: null });
    post.mockReset().mockResolvedValue({ ok: true, status: 200, headers: { get: () => "application/json" }, json: async () => ({ success: true, message: "Thanks, Asha!" }) });
    global.fetch = post as unknown as typeof fetch;
    render(<ContactForm />);
  });

  it("starts with India and stops at 10 digits", async () => {
    expect(code()).toHaveAccessibleName("Country code: India +91");
    await user.type(field(), "987654321099999");
    expect(field()).toHaveValue("98765 43210");
  });

  it("blocks an 11th digit also when the number starts with 91", async () => {
    await user.type(field(), "919876543210");
    expect(digits()).toBe("9198765432");
  });

  it.each([["India", "India +91"], ["91", "India +91"], ["us", "United States +1"], ["united k", "United Kingdom +44"]])("picks the closest country for %j and Enter", async (query, country) => {
    await user.click(code());
    await user.click(screen.getByLabelText("Search country or code"));
    await user.paste(query);
    await user.keyboard("{Enter}");
    expect(code()).toHaveAccessibleName(`Country code: ${country}`);
    expect(field()).toHaveFocus();
  });

  it("ignores letters and the 0 dialled before an Indian number", async () => {
    await user.type(field(), "0ab98765x43210");
    expect(digits()).toBe("9876543210");
  });

  it("does not push digits out when one is typed in the middle of a full number", async () => {
    await user.type(field(), "9876543210");
    await user.type(field(), "1", { initialSelectionStart: 3, initialSelectionEnd: 3 });
    expect(digits()).toBe("9876543210");
  });

  it("lets a digit be deleted and typed again", async () => {
    await user.type(field(), "9876543210{Backspace}{Backspace}5678");
    expect(digits()).toBe("9876543256");
  });

  it.each([["Singapore", "8123456799999", "81234567"], ["United States", "201555012399999", "2015550123"], ["United Arab Emirates", "50123456799999", "501234567"], ["United Kingdom", "740012345699999", "7400123456"]])("stops at the length of %s", async (name, typed, kept) => {
    await pickCountry(user, name);
    await user.type(field(), typed);
    expect(digits()).toBe(kept);
    await user.tab();
    expect(field()).toHaveAttribute("aria-invalid", "false");
  });

  it.each([["+919876543210", "India +91", "9876543210"], ["919876543210", "India +91", "9876543210"], ["+44 7400 123456", "United Kingdom +44", "7400123456"], ["98765432109999", "India +91", "9876543210"]])("reads a pasted %s", async (text, country, number) => {
    await user.click(field());
    await user.paste(text);
    expect(code()).toHaveAccessibleName(`Country code: ${country}`);
    expect(digits()).toBe(number);
  });

  it("says at once when the number does not fit a newly chosen country, and keeps the digits", async () => {
    await user.type(field(), "9876543210");
    await pickCountry(user, "Singapore");
    expect(await screen.findByText("This number is too long for Singapore.")).toBeInTheDocument();
    expect(digits()).toBe("9876543210");
    await user.type(field(), "1");
    expect(digits()).toBe("9876543210");
    await user.type(field(), "{Backspace}");
    expect(digits()).toBe("987654321");
    await pickCountry(user, "India");
    await user.type(field(), "0");
    await waitFor(() => expect(screen.queryByText(/too long|10-digit/)).not.toBeInTheDocument());
  });

  it("shows an error when leaving a short number, and it goes away when the number is complete", async () => {
    await user.type(field(), "98765");
    await user.tab();
    expect(field()).toHaveAttribute("aria-invalid", "true");
    await user.type(field(), "43210");
    expect(field()).toHaveAttribute("aria-invalid", "false");
  });

  it("does not send the form with a wrong number", async () => {
    await fillOthers(user);
    await user.type(field(), "1234567890");
    await send(user);
    expect(await screen.findByText(/starts with 6, 7, 8, or 9/)).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
  });

  it.each([["India", "9876543210", "+919876543210"], ["Singapore", "81234567", "+6581234567"], ["United Kingdom", "07400123456", "+447400123456"]])("sends a number of %s with its country code", async (name, typed, sent) => {
    await fillOthers(user);
    if (name !== "India") await pickCountry(user, name);
    await user.type(field(), typed);
    await send(user);
    expect(screen.queryAllByRole("alert").map((alert) => alert.textContent)).toEqual([]);
    await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
    const [url, request] = post.mock.calls[0];
    expect(url).toMatch(/\/api\/v1\/website\/contact$/);
    expect(JSON.parse(request.body)).toMatchObject({ phone: sent, fullName: "Asha Patel" });
    expect(JSON.parse(request.body)).not.toHaveProperty("phoneCountry");
    expect(await screen.findByText("Thanks, Asha!")).toBeInTheDocument();
  });
});
