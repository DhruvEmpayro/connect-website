"use client";

import { MonitorPlay } from "lucide-react";
import { TourStage } from "@/components/home/TourStage";
import { Container } from "@/components/ui/Container";
import {
  FilesVisual,
  MeetingsVisual,
  SearchVisual,
  ThreadsVisual,
  Tile,
} from "@/components/connect-ui/ConnectBento";
import { ScheduledTourVisual } from "@/components/connect-ui/ScheduledDraftsVisual";
import { DirectCallTourVisual } from "@/components/connect-ui/ScreenShareVisual";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useStillLayout } from "@/hooks/useStillLayout";

/** The tour: the real Connect UI, named as the app names it. */
const TILES = [
  {
    Visual: DirectCallTourVisual,
    className: "md:col-span-2 lg:col-span-7 lg:row-span-2",
    wideClass: "row-span-2",
    visualClassName: "",
    icon: "mdi:headphones",
    title: "Calls, video and screen sharing",
    desc: "Start a voice or video call from any chat, one-to-one or with the group. Present your screen, draw on it together, and find every call in Call history.",
  },
  {
    Visual: MeetingsVisual,
    className: "lg:col-span-5",
    wideClass: "col-span-3",
    visualClassName: "",
    icon: "mdi:video-outline",
    title: "Meetings with RSVPs",
    desc: "Invite your team or guests by email, and see who accepted, declined or hasn't replied.",
  },
  {
    Visual: ScheduledTourVisual,
    className: "lg:col-span-5",
    wideClass: "col-span-3",
    visualClassName: "",
    icon: "mdi:calendar-clock-outline",
    title: "Scheduled messages, to-dos & reminders",
    desc: "Send it tomorrow at 9, keep unsent text in Drafts and get reminded about any message.",
  },
  {
    Visual: SearchVisual,
    className: "lg:col-span-4",
    wideClass: "col-span-2",
    visualClassName: "min-h-[236px]",
    icon: "mdi:magnify",
    title: "Search with filters",
    desc: "Search messages, files, people and groups from one box, then narrow it down: from someone, in a channel, has a file, a date range or threads only.",
  },
  {
    Visual: FilesVisual,
    className: "lg:col-span-4",
    wideClass: "col-span-2",
    visualClassName: "min-h-[236px]",
    icon: "mdi:file-document-multiple-outline",
    title: "Files in every chat",
    desc: "Each chat keeps what was shared in its Files & links tab: images, PDFs, Office documents and videos. Search by name, preview in place and download.",
  },
  {
    Visual: ThreadsVisual,
    className: "md:col-span-2 lg:col-span-4",
    wideClass: "col-span-2",
    visualClassName: "min-h-[236px]",
    icon: "mdi:message-reply-text-outline",
    title: "Threads, pins & Saved",
    desc: "Reply in a thread so the main chat stays clear. Pin what people keep coming back to, and save any message to find it later in Saved.",
  },
];

export function LiveWorkspace() {
  const reduce = useStillLayout();

  return (
    <div className="relative">
      <div aria-hidden className="soft-grid pointer-events-none absolute inset-0 opacity-60" />
      {reduce ? (
        <section className="section-shell relative">
          <Container>
            <Heading />
            <div className="connect-ui lw-grid mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
              {TILES.map(({ Visual, title, icon, desc, className, visualClassName }, i) => (
                <Tile key={title} index={i} title={title} icon={icon} desc={desc} className={className} visualClassName={visualClassName}>
                  <Visual />
                </Tile>
              ))}
            </div>
          </Container>
        </section>
      ) : (
        <TourStage
          heading={<Heading />}
          tiles={TILES.map(({ Visual, wideClass, title, icon, desc, visualClassName }, i) => ({
            title,
            wideClass,
            node: (
              <Tile index={i} icon={icon} title={title} desc={desc} visualClassName={visualClassName}>
                <Visual />
              </Tile>
            ),
          }))}
        />
      )}
    </div>
  );
}

function Heading() {
  return (
    <div className="mx-auto max-w-4xl text-center">
      <Eyebrow icon={MonitorPlay} className="flex justify-center">Live product tour</Eyebrow>
      <h2 className="heading-display mt-2 text-3xl font-bold text-navy sm:text-5xl">
        One app. Every way your team works.
      </h2>
      <p className="mt-3 hidden text-lg text-muted sm:block [@media(max-height:740px)]:hidden">
        The real Empayro Connect interface — the same screens your team uses every day.
      </p>
    </div>
  );
}
