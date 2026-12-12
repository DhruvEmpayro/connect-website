"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { StableSwap } from "@/components/motion/StableSwap";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { SpotlightMockup } from "@/components/mockups/SpotlightMockup";
import { Container } from "@/components/ui/Container";
import {
  spotlightFeatures,
  type SpotlightId,
} from "@/config/featureSpotlight";
import { cn } from "@/lib/utils";

export function ProductShowcase() {
  const [activeId, setActiveId] = useState<SpotlightId>("chat");
  const active =
    spotlightFeatures.find((item) => item.id === activeId) ??
    spotlightFeatures[0];

  return (
    <section className="section-shell relative overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 75% 55%, rgba(249,115,22,0.08), transparent 60%)",
        }}
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            Feature spotlight
          </span>
          <h2 className="heading-display mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Built for how your team
            <span className="mt-1 block bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              actually works
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            From messages to meetings, files, and follow-ups — pick a
            capability and explore the Connect workspace in action.
          </p>
        </Reveal>

        {/* Responsive Tab Selector */}
        <div
          className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Feature spotlight"
        >
          {spotlightFeatures.map((item) => {
            const TabIcon = item.icon;
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 sm:px-4 sm:py-2.5 sm:text-sm",
                  selected
                    ? "border-zinc-900 bg-zinc-900 text-white shadow-md"
                    : "border-border bg-white text-navy hover:border-orange-300/80 hover:bg-orange-50/40",
                )}
              >
                <TabIcon
                  className={cn(
                    "h-4 w-4",
                    selected ? "text-orange-400" : "text-muted",
                  )}
                />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Content + Big Workspace Screen */}
        <div className="mt-10 grid items-center gap-10 lg:mt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          {/* All panels share one cell — height stays constant while switching */}
          <div role="tabpanel">
            <StableSwap
              activeKey={active.id}
              transition={{ duration: 0.3 }}
              items={spotlightFeatures.map((f) => ({
                key: f.id,
                node: (
                  <>
              <p className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold tracking-[0.1em] text-orange-600 uppercase">
                <f.icon className="h-3.5 w-3.5" />
                {f.eyebrow}
              </p>
              <h3 className="heading-display mt-4 text-2xl font-bold text-navy sm:text-3xl lg:text-4xl">
                {f.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                {f.description}
              </p>

              <ul className="mt-6 space-y-3">
                {f.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-medium text-navy"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton href={f.primaryCta.href}>
                  {f.primaryCta.label}
                </MagneticButton>
              </div>
                  </>
                ),
              }))}
            />
          </div>

          {/* Big Screen Mockup */}
          <div className="w-full">
            <StableSwap
              activeKey={active.id}
              on={{ opacity: 1, scale: 1, y: 0 }}
              off={{ opacity: 0, scale: 0.98, y: 10 }}
              transition={{ duration: 0.3 }}
              items={spotlightFeatures.map((f) => ({ key: f.id, node: <SpotlightMockup feature={f} /> }))}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
