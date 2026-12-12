"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FolderLock,
  KeyRound,
  Lock,
  MonitorSmartphone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { StableSwap } from "@/components/motion/StableSwap";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const CONTROLS = [
  {
    icon: ShieldCheck,
    title: "Encrypted messages",
    badge: "AES-256-GCM",
    desc: "Messages travel over encrypted connections and message content is stored encrypted with AES-256-GCM, so conversations stay protected in transit and at rest.",
  },
  {
    icon: Building2,
    title: "Tenant isolation",
    badge: "Workspace Scoped",
    desc: "Every organization’s chats, channels, calls, and files stay strictly separated inside its own dedicated Connect workspace.",
  },
  {
    icon: Users,
    title: "Role permissions",
    badge: "Admin Control",
    desc: "Control who can create channels, manage group members, restrict posting, and approve external guest access.",
  },
  {
    icon: MonitorSmartphone,
    title: "Platform access",
    badge: "Device Policy",
    desc: "Manage where your team connects—allow or restrict access across web, desktop, iOS, and Android apps.",
  },
  {
    icon: KeyRound,
    title: "Verified sessions",
    badge: "Authenticated",
    desc: "Workplace access runs through authenticated Empayro Connect sessions so only authorized team members can join.",
  },
  {
    icon: FolderLock,
    title: "Protected files",
    badge: "Encrypted Storage",
    desc: "Messages and shared documents stay inside controlled company storage with searchable, permission-aware history.",
  },
  {
    icon: Lock,
    title: "Company-owned chat",
    badge: "Zero Leakage",
    desc: "Keep official business discussions and client context inside Connect instead of personal messaging apps.",
  },
] as const;

const HIGHLIGHTS = [
  "AES-256 encrypted message content",
  "2FA, desktop sign-in PIN & device limits",
  "Multi-tenant workspace boundaries",
  "Permission-aware group controls",
  "Web, desktop & mobile governance",
] as const;

export function SecurityTrust() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [userSelected, setUserSelected] = useState(false);

  useEffect(() => {
    if (reduce || userSelected) return;
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % CONTROLS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [reduce, userSelected]);

  const handleSelect = (idx: number) => {
    setUserSelected(true);
    setActive(idx);
  };


  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-white via-zinc-50/70 to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 45% at 78% 45%, rgba(249,115,22,0.11), transparent 60%), radial-gradient(ellipse 45% 35% at 12% 75%, rgba(251,191,36,0.1), transparent 55%)",
        }}
      />

      <Container className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {/* LEFT: Clear copy aligned with what Connect provides */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
                <ShieldCheck className="h-3.5 w-3.5" />
                Security &amp; Trust
              </span>
              <h2 className="heading-display mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
                Workplace chat that stays{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  under your control
                </span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Connect is built for company communication—with isolated tenant
                workspaces, role-based permissions, and authenticated access—so
                your team collaborates securely without leaking work into
                personal apps.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-6 space-y-2.5">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-navy/85"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-500" />
                  <span>{item}</span>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.18} className="mt-8">
              <MagneticButton href="/security">
                <span className="inline-flex items-center gap-2">
                  Read security principles
                  <ArrowRight className="h-4 w-4" />
                </span>
              </MagneticButton>
            </Reveal>
          </div>

          {/* RIGHT: Interactive Dark Security Command Center */}
          <Reveal delay={0.1} className="relative mx-auto w-full max-w-2xl lg:max-w-none">
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-orange-500/20 via-amber-400/10 to-transparent blur-3xl"
            />

            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950 p-5 text-white shadow-[0_36px_80px_-30px_rgba(9,9,11,0.55)] sm:p-7">
              {/* Top shimmer */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/70 to-transparent"
              />

              {/* Subtle animated radar grid */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "36px 36px",
                }}
              />

              {/* Command Header */}
              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30">
                    <ShieldCheck className="h-5 w-5" />
                    {!reduce && (
                      <motion.span
                        aria-hidden
                        className="absolute inset-0 rounded-xl border border-orange-400"
                        animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      Connect Control Center
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Click any safeguard to inspect workspace protection
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-400">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Protected
                </span>
              </div>

              {/* Active Safeguard Spotlight */}
              <div className="relative mt-5 min-h-[118px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <StableSwap
                  activeKey={active}
                  transition={{ duration: 0.25 }}
                  items={CONTROLS.map((c, ci) => ({
                    key: ci,
                    node: <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30">
                      <c.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-white sm:text-lg">
                          {c.title}
                        </h3>
                        <span className="rounded-full bg-orange-500/20 px-2.5 py-0.5 text-[10px] font-semibold text-orange-300">
                          {c.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                        {c.desc}
                      </p>
                    </div>
</div>,
                  }))}
                />
              </div>

              {/* 6 Interactive Control Tiles */}
              <div className="relative mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {CONTROLS.map((item, idx) => {
                  const ItemIcon = item.icon;
                  const isActive = idx === active;
                  return (
                    <motion.button
                      key={item.title}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      whileHover={reduce ? undefined : { y: -2 }}
                      whileTap={reduce ? undefined : { scale: 0.98 }}
                      className={cn(
                        "group relative flex cursor-pointer flex-col items-start rounded-2xl border p-3 text-left transition-all duration-200",
                        isActive
                          ? "border-orange-400/70 bg-white/10 shadow-[0_10px_30px_-12px_rgba(249,115,22,0.5)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]",
                      )}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-lg transition-colors",
                            isActive
                              ? "bg-gradient-to-br from-orange-500 to-amber-500 text-white"
                              : "bg-white/10 text-zinc-300 group-hover:text-white",
                          )}
                        >
                          <ItemIcon className="h-4 w-4" />
                        </span>
                        <span
                          className={cn(
                            "text-[10px] font-bold",
                            isActive ? "text-orange-400" : "text-zinc-500",
                          )}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <span className="mt-2.5 text-xs font-bold text-white">
                        {item.title}
                      </span>
                      <span className="mt-0.5 text-[10px] text-zinc-400">
                        {item.badge}
                      </span>

                      {isActive && (
                        <motion.span
                          layoutId="security-active-bar"
                          className="mt-2 h-0.5 w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
