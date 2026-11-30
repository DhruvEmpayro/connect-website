import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navbar } from "@/components/layout/Navbar";

jest.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={props.alt} />;
  },
}));

describe("Navbar", () => {
  it("renders brand and primary actions", () => {
    render(<Navbar />);
    expect(screen.getByLabelText(/Connect home/i)).toBeInTheDocument();
    expect(screen.getAllByAltText("Connect").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /Contact Us/i })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /^Login$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Get Started/i })).not.toBeInTheDocument();
  });

  it("opens mobile menu", async () => {
    const user = userEvent.setup();
    render(<Navbar />);
    await user.click(screen.getByLabelText(/Open menu/i));
    expect(screen.getByLabelText(/Mobile navigation/i)).toBeInTheDocument();
  });
});
