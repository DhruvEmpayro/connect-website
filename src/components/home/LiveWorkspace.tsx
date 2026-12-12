import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Demo, type DemoKey } from "@/components/features/demos";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const TILES: { demo: DemoKey; title: string; text: string; href: string; className: string }[] = [
  { demo: "chat", title: "Chat in real time", text: "Typing, presence, seen ticks, reactions.", href: "/features/messaging", className: "lg:col-span-7" },
  { demo: "call", title: "Call in one click", text: "Voice & video with noise suppression.", href: "/features/voice-video", className: "lg:col-span-5" },
  { demo: "groupcall", title: "Meet as a team", text: "Active speaker, raise hand, reactions.", href: "/features/group-calls", className: "lg:col-span-5" },
  { demo: "wizard", title: "Schedule with guests", text: "4-step wizard, OTP-verified guests.", href: "/features/meetings", className: "lg:col-span-7" },
  { demo: "search", title: "Find anything", text: "Filters for people, chats, files, dates.", href: "/features/file-sharing", className: "lg:col-span-6" },
  { demo: "reminder", title: "Never forget", text: "Reminders, to-dos, scheduled sends.", href: "/features/productivity", className: "lg:col-span-6" },
];

export function LiveWorkspace() {
  return (
    <section className="section-shell relative overflow-hidden">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" /> Live product tour
          </span>
          <h2 className="heading-display mt-5 text-3xl font-bold text-navy sm:text-5xl">
            One app. <span className="text-shimmer">Every way your team works.</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            These aren&apos;t screenshots — they&apos;re live recreations of Connect, running right here.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {TILES.map((t, i) => (
            <Reveal key={t.title} delay={(i % 2) * 0.08} direction="scale" className={cn("group", t.className)}>
              <Link href={t.href} className="focus-ring block h-full rounded-[1.9rem] border border-border bg-white p-3 transition-all duration-500 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[var(--shadow-lift)]">
                <Demo id={t.demo} />
                <div className="flex items-center justify-between px-3 pt-4 pb-2">
                  <div>
                    <h3 className="font-semibold text-navy">{t.title}</h3>
                    <p className="text-sm text-muted">{t.text}</p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition-all duration-300 group-hover:rotate-45 group-hover:bg-orange-500 group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>

    </section>
  );
}
