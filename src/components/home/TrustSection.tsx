"use client";

import { MessageSquare, ShieldCheck, Users, Video } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { trustHighlights } from "@/config/features";

const icons = {
  messages: MessageSquare,
  users: Users,
  shield: ShieldCheck,
  video: Video,
} as const;

export function TrustSection() {
  return (
    <section className="section-shell relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,155,232,0.08),transparent_55%)]"
      />
      <Container className="relative">
        <Reveal direction="scale">
          <SectionHeading
            eyebrow="Stay connected"
            title="Everything Your Team Needs to Stay Connected"
            description="Messaging, meetings, collaboration, and secure file sharing—designed as one workplace communication experience."
          />
        </Reveal>
        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.12}>
          {trustHighlights.map((item) => {
            const Icon = icons[item.icon as keyof typeof icons];
            return (
              <StaggerItem key={item.title} direction="scale">
                <TiltCard className="h-full p-5">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#E85A1C_0%,#E8C547_40%,#3BB273_70%,#1E5BB8_100%)] text-white shadow-[0_12px_24px_rgba(30,91,184,0.22)]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="text-base font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
