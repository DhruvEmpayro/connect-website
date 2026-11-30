import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/layout/Footer";

jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={props.alt} />;
  },
}));

describe("Footer", () => {
  it("renders key footer links", () => {
    render(<Footer />);
    expect(screen.getByLabelText(/Connect home/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Features" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Request Demo" })).toBeInTheDocument();
  });
});
