import { act, render, screen } from "@testing-library/react";
import { LaunchOffer } from "@/components/offer/LaunchOffer";
import { OfferChip } from "@/components/offer/OfferChip";
import { daysLeft, isOfferOpen, lastDays, offerDeadlineLine } from "@/config/offer";

const at = (time: string) => new Date(`${time}+05:30`).getTime();

afterEach(() => jest.useRealTimers());

describe("launch offer", () => {
  it("counts the days in Indian time", () => {
    expect(daysLeft(at("2026-12-26T13:13:00"))).toBe(5);
    expect(daysLeft(at("2026-12-31T00:00:10"))).toBe(0);
    const days = lastDays(at("2026-12-26T13:13:00"));
    expect(days.map((d) => d.date)).toEqual(["22", "23", "24", "25", "26", "27", "28", "29", "30", "31"]);
    expect(days.find((d) => d.state === "today")?.date).toBe("26");
  });

  it("gets more urgent towards the end", () => {
    expect(offerDeadlineLine(null)).toBe("Register by 31 December.");
    expect(offerDeadlineLine(at("2026-12-26T13:13:00"))).toBe("Register by 31 December.");
    expect(offerDeadlineLine(at("2026-12-28T12:00:00"))).toBe("Registration closes soon.");
    expect(offerDeadlineLine(at("2026-12-30T12:00:00"))).toBe("Last days to register.");
    expect(offerDeadlineLine(at("2026-12-31T12:00:00"))).toBe("Last day to register.");
  });

  it("closes at the end of 31 December", () => {
    expect(isOfferOpen(at("2026-12-31T23:59:00"))).toBe(true);
    expect(isOfferOpen(at("2027-01-01T00:00:00"))).toBe(false);
  });

  it("shows while it is open, and disappears without a reload", () => {
    jest.useFakeTimers({ now: at("2026-12-31T23:58:30") });
    render(
      <>
        <LaunchOffer />
        <OfferChip href="/contact" initialOpen />
      </>,
    );
    expect(screen.getByRole("heading", { name: /Free for the first 100 clients/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Claim a free spot" })).toHaveAttribute("href", "/contact");
    expect(screen.getByText("100 spots in total, shared between EMPAYRO and Connect.")).toBeInTheDocument();
    act(() => jest.advanceTimersByTime(120_000));
    expect(screen.queryByText(/first 100 clients/)).not.toBeInTheDocument();
  });
});
