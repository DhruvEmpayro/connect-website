"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import {
  CallsVisual,
  FilesVisual,
  MeetingsVisual,
  ScheduledVisual,
  SearchVisual,
  ThreadsVisual,
  Tile,
} from "@/components/connect-ui/ConnectBento";

/** The tour: the real Connect UI, named as the app names it. */
const TILES = [
  {
    Visual: CallsVisual,
    className: "md:col-span-2 lg:col-span-7 lg:row-span-2",
    visualClassName: "",
    icon: "mdi:headphones",
    title: "Calls, video and screen sharing",
    desc: "Start a Connect call from any chat, voice or video, one-to-one or with the group. Present your screen and draw on it together, raise a hand, react and keep the call's chat in its own thread. Every call lands in Call history.",
  },
  {
    Visual: MeetingsVisual,
    className: "lg:col-span-5",
    visualClassName: "min-h-[236px]",
    icon: "mdi:video-outline",
    title: "Meetings with RSVPs",
    desc: "Schedule a meeting with an agenda, date, time and duration. Invite people from your company, or guests by email, and see who accepted, declined or hasn't replied.",
  },
  {
    Visual: ScheduledVisual,
    className: "lg:col-span-5",
    visualClassName: "min-h-[236px]",
    icon: "mdi:calendar-clock-outline",
    title: "Scheduled messages, to-dos & reminders",
    desc: "Write now and send it tomorrow at 9. Unsent text waits in Drafts. Ask Connect to remind you about any message, and keep your own to-dos until you mark them complete.",
  },
  {
    Visual: SearchVisual,
    className: "lg:col-span-4",
    visualClassName: "min-h-[236px]",
    icon: "mdi:magnify",
    title: "Search with filters",
    desc: "Search messages, files, people and groups from one box, then narrow it down: from someone, in a channel, has a file, a date range or threads only.",
  },
  {
    Visual: FilesVisual,
    className: "lg:col-span-4",
    visualClassName: "min-h-[236px]",
    icon: "mdi:file-document-multiple-outline",
    title: "Files in every chat",
    desc: "Each chat keeps what was shared in its Files & links tab: images, PDFs, Office documents and videos. Search by name, preview in place and download.",
  },
  {
    Visual: ThreadsVisual,
    className: "md:col-span-2 lg:col-span-4",
    visualClassName: "min-h-[236px]",
    icon: "mdi:message-reply-text-outline",
    title: "Threads, pins & Saved",
    desc: "Reply in a thread so the main chat stays clear. Pin what people keep coming back to, and save any message to find it later in Saved.",
  },
];

const LINKS = [
  { label: "Messaging", href: "/features/messaging" },
  { label: "Voice & Video", href: "/features/voice-video" },
  { label: "Group Calls", href: "/features/group-calls" },
  { label: "Meetings", href: "/features/meetings" },
  { label: "File Sharing", href: "/features/file-sharing" },
  { label: "Productivity", href: "/features/productivity" },
];

export function LiveWorkspace() {
  return (
    <section className="section-shell relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 soft-grid opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[42rem] w-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: "radial-gradient(closest-side, rgba(249,115,22,0.12), transparent)" }} />
      </div>
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" /> Live product tour
          </span>
          <h2 className="heading-display mt-5 text-3xl font-bold text-navy sm:text-5xl">
            One app. <span className="text-shimmer">Every way your team works.</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            The real Empayro Connect interface — the same screens your team uses every day.
          </p>
        </Reveal>

        <div className="connect-ui lw-grid mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {TILES.map(({ Visual, ...tile }, i) => (
            <Tile key={tile.title} index={i} {...tile}>
              <Visual />
            </Tile>
          ))}
        </div>

        <nav aria-label="Explore features" className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm font-semibold">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="focus-ring group inline-flex items-center gap-1.5 rounded text-navy transition-colors hover:text-orange-600"
            >
              {l.label}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </nav>
      </Container>
    </section>
  );
}
