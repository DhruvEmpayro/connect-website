"use client";

import type { CSSProperties } from "react";
import { HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { VALUES } from "@/config/about";

/** Six values, each in its own colour of the Connect mark. They rise in once, one after the other. */
export function ValueGrid() {
  return (
    <section className="section-shell relative overflow-hidden bg-zinc-950 text-white">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_100%,rgba(63,140,181,0.28),transparent)]" />
      <Container className="relative">
        <Reveal className="text-center">
          <Eyebrow icon={HeartHandshake} dark>
            Our values
          </Eyebrow>
          <h2 className="heading-display mt-3 text-3xl font-bold sm:text-5xl">What we build on.</h2>
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(({ icon: Icon, colour, title, text }, i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 0.1} className="h-full">
                <div
                  style={{ "--tone": colour } as CSSProperties}
                  className="group relative h-full overflow-hidden rounded-3xl border border-[#fff]/10 bg-[#fff]/[0.05] p-7 transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-(--tone)"
                >
                  <span aria-hidden className="absolute -top-24 -left-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,var(--tone),transparent_70%)] opacity-20 transition-opacity duration-300 group-hover:opacity-40" />
                  <span className="relative grid h-13 w-13 place-items-center rounded-2xl bg-(--tone) text-[#171512]">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <h3 className="heading-display relative mt-6 text-2xl font-bold">{title}</h3>
                  <p className="relative mt-2 leading-relaxed text-[#fff]/75">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
