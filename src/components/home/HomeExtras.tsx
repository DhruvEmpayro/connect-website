import Link from "next/link";
import {
  ArrowRight,
  Settings2,
  UserPlus,
  Rocket,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { PlatformSyncVisual } from "@/components/home/PlatformSyncVisual";
import { getConnectPricing, rupees } from "@/lib/plans";

export function PlatformsSection() {
  return (
    <section className="section-shell bg-white/70">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <span className="text-xs font-bold tracking-[0.14em] text-orange-500 uppercase">Every device</span>
            <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">
              Start on your phone. <span className="text-orange-500">Finish on your desktop.</span>
            </h2>
            <p className="mt-4 text-muted">
              Messages, calls, drafts, and notifications stay in sync everywhere. Admins decide which platforms each
              member can use, and can cap signed-in devices per platform.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-navy">
              <li>• Push, desktop, and badge notifications with Do Not Disturb sync</li>
              <li>• Desktop deep links that open chats and calls straight in the app</li>
              <li>• Switch between multiple companies in one click</li>
            </ul>
          </Reveal>
          <PlatformSyncVisual />
        </div>
      </Container>
    </section>
  );
}

const ROLLOUT = [
  { icon: UserPlus, title: "Invite everyone", text: "Bulk-invite your organization in minutes, or add people one by one." },
  { icon: Settings2, title: "Set the rules", text: "Choose plan features, platforms, device limits, and admin permissions." },
  { icon: Rocket, title: "Go live", text: "Your team chats, calls, and meets the same day — with onboarding help from us." },
];

export function RolloutSection() {
  return (
    <section className="section-shell">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold tracking-[0.14em] text-orange-500 uppercase">Rollout</span>
          <h2 className="heading-display mt-3 text-3xl font-bold text-navy sm:text-5xl">Live in a day, not a quarter.</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {ROLLOUT.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem key={title}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-white p-7">
                <span aria-hidden className="heading-display absolute -top-6 -right-1 text-[7rem] font-extrabold text-orange-500/[0.07]">
                  {i + 1}
                </span>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-400 text-white shadow-[0_12px_28px_-12px_rgba(249,115,22,0.9)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

/** Live "from ₹X" teaser — prices come from the same API as /pricing. */
export async function PricingTeaser() {
  const pricing = await getConnectPricing();
  if (!pricing.ok) return null;
  const { showPricing, enterprise } = pricing;
  const plans = enterprise ? [...pricing.plans, enterprise] : pricing.plans;
  const prices = pricing.plans.map((p) => p.yearly || p.monthly).filter((n) => Number.isFinite(n) && n > 0);
  const from = prices.length ? Math.min(...prices) : 0;

  return (
    <section className="section-shell !pt-0">
      <Container>
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 p-8 text-white sm:p-12">
            <div aria-hidden className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="text-sm font-semibold tracking-[0.14em] text-white/80 uppercase">Simple pricing</p>
                <h2 className="heading-display mt-2 text-3xl font-extrabold sm:text-5xl">
                  {showPricing && from > 0 ? <>Plans from {rupees(from)} /User /Month</> : <>Plans for every team size</>}
                </h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {plans.map((p) => (
                    <span key={p.key} className="rounded-full bg-white/20 px-3.5 py-1.5 text-sm font-semibold backdrop-blur">
                      {p.name}
                      {showPricing ? ` · ${rupees(p.yearly)}` : ""}
                    </span>
                  ))}
                </div>
              </div>
              <Link
                href="/pricing"
                className="group focus-ring inline-flex h-13 items-center gap-2 rounded-2xl bg-zinc-950 px-7 py-4 font-semibold text-white transition hover:bg-zinc-800"
              >
                Compare plans <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
