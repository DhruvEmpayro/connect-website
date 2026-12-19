import { readdirSync, readFileSync, statSync } from "fs";
import path from "path";
import { render, screen } from "@testing-library/react";
import { avatarInitial } from "@/lib/avatar";
import { Avatar } from "@/components/features/demos/primitives";
import { Av } from "@/components/connect-ui/ConnectBento";

jest.mock("@iconify/react", () => ({ Icon: () => null }));

describe("avatarInitial", () => {
  it.each([
    ["Priya Shah", "P"],
    ["Aarav Sharma", "A"],
    ["neha patel", "N"],
    ["Rohan", "R"],
    ["  Meera Iyer  ", "M"],
    ["#web-platform", "W"],
    ["2nd Floor Team", "2"],
    ["élodie martin", "É"],
  ])("%p → %p", (name, expected) => {
    expect(avatarInitial(name)).toBe(expected);
  });

  it("always returns exactly one character", () => {
    for (const name of ["Sneha Pillai", "Vivek Kulkarni", "Kabir Nair Malhotra"]) {
      expect(avatarInitial(name)).toHaveLength(1);
    }
  });

  it("falls back to ? for empty or missing names", () => {
    expect(avatarInitial("")).toBe("?");
    expect(avatarInitial("   ")).toBe("?");
    expect(avatarInitial(undefined)).toBe("?");
    expect(avatarInitial(null)).toBe("?");
  });
});

describe("avatar components show one letter", () => {
  it("Connect UI avatar (Av)", () => {
    const { container } = render(<Av name="Priya Shah" />);
    expect(container.textContent).toBe("P");
  });

  it("feature demo avatar (Avatar)", () => {
    render(<Avatar name="Neha Patel" />);
    expect(screen.getByText("N")).toBeInTheDocument();
    expect(screen.queryByText("NP")).not.toBeInTheDocument();
  });
});

/** Guards against avatars building their own two-letter initials instead of using avatarInitial. */
describe("no two-letter avatar initials in the source", () => {
  const SRC = path.join(__dirname, "..", "src");
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const full = path.join(dir, f);
      return statSync(full).isDirectory() ? files(full) : /\.(tsx?|jsx?)$/.test(f) ? [full] : [];
    });

  const PATTERNS = [
    /\.map\(\(\w+\) => \w+\[0\]\)/, // "Priya Shah" → ["P","S"]
    /initials:\s*"[A-Z]{2}"/, // hard-coded "PS"
    /<Av\s+l="[A-Z]{2}"/,
  ];

  it.each(files(SRC).map((f) => [path.relative(SRC, f), f]))("%s", (_rel, file) => {
    const text = readFileSync(file, "utf8");
    for (const re of PATTERNS) expect(text).not.toMatch(re);
  });
});
