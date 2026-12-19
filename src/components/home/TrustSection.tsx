"use client";

import {
  Calendar,
  Check,
  FileText,
  FolderLock,
  MessageSquare,
  MonitorUp,
  Users,
  Video,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { trustHighlights } from "@/config/features";
import { avatarInitial } from "@/lib/avatar";

const [messagesItem, collabItem, filesItem, meetingsItem] = trustHighlights;

export function TrustSection() {
  const reduce = useReducedMotion();

  return (
    <section className="section-shell relative overflow-hidden bg-gradient-to-b from-white via-zinc-50/70 to-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 55% 40% at 50% 0%, rgba(249,115,22,0.1), transparent 60%)",
        }}
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            The Connect workspace
          </span>
          <h2 className="heading-display mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            One place for talk, files,
            <span className="mt-1 block bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              and decisions.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Everything your team needs to message, meet, share files, and stay
            aligned—built into one connected workspace.
          </p>
        </Reveal>

        {/* 4-Card Asymmetric Bento Grid */}
        <div className="mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* 1. Messages — Dark Obsidian Feature Card (7 cols) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: EASE }}
            whileHover={reduce ? undefined : { y: -4 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-white/10 bg-zinc-950 p-6 text-white shadow-[0_30px_70px_-30px_rgba(9,9,11,0.45)] sm:p-7 lg:col-span-7"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-orange-500/20 blur-3xl"
            />

            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold text-orange-300">
                  01 · {messagesItem.tag}
                </span>
              </div>

              <h3 className="heading-display mt-5 text-2xl font-bold text-white">
                {messagesItem.title}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400">
                {messagesItem.description}
              </p>
            </div>

            <div className="relative mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span className="font-semibold text-orange-400">
                  #product-launch · Pinned
                </span>
                <span>10:14 AM</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-200 sm:text-sm">
                Final launch checklist approved — keeping all design &amp; QA
                replies right in this thread.
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  👍 6
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white">
                  🚀 4
                </span>
                <span className="text-[11px] font-medium text-orange-300">
                  3 thread replies
                </span>
              </div>
            </div>
          </motion.div>

          {/* 2. Collaboration — Crisp Light Card (5 cols) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EASE }}
            whileHover={reduce ? undefined : { y: -4 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Users className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-semibold text-navy">
                  02 · {collabItem.tag}
                </span>
              </div>

              <h3 className="heading-display mt-5 text-2xl font-bold text-navy">
                {collabItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {collabItem.description}
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-border/80 bg-zinc-50/80 p-4">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-navy">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                  Live Huddle · Design Sync
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  08:24
                </span>
              </div>

              <div className="mt-3.5 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[
                    { name: "Priya Shah", bg: "bg-orange-500" },
                    { name: "Aarav Kapoor", bg: "bg-zinc-900" },
                    { name: "Neha Patel", bg: "bg-amber-500" },
                  ].map((m) => (
                    <span
                      key={m.name}
                      className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[10px] font-bold text-white ${m.bg}`}
                    >
                      {avatarInitial(m.name)}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-2.5 py-1 text-[11px] font-semibold text-white">
                  <MonitorUp className="h-3.5 w-3.5 text-orange-400" />
                  Screen Share
                </span>
              </div>
            </div>
          </motion.div>

          {/* 3. Files — Crisp Light Card (5 cols) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASE }}
            whileHover={reduce ? undefined : { y: -4 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-border/80 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <FolderLock className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-semibold text-navy">
                  03 · {filesItem.tag}
                </span>
              </div>

              <h3 className="heading-display mt-5 text-2xl font-bold text-navy">
                {filesItem.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {filesItem.description}
              </p>
            </div>

            <div className="mt-6 space-y-2">
              {[
                { name: "Q4_Launch_Deck_v3.pdf", tag: "Latest" },
                { name: "Client_Proposal_Final.docx", tag: "Pinned" },
              ].map((file) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between gap-2 rounded-xl border border-border/70 bg-zinc-50/70 px-3 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FileText className="h-4 w-4 shrink-0 text-orange-500" />
                    <span className="truncate text-xs font-semibold text-navy">
                      {file.name}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-muted shadow-xs">
                    {file.tag}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 4. Meetings — Warm Gradient Accent Card (7 cols) */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.2, ease: EASE }}
            whileHover={reduce ? undefined : { y: -4 }}
            className="relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-orange-200/80 bg-gradient-to-br from-orange-50/80 via-white to-amber-50/70 p-6 shadow-[var(--shadow-soft)] sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-orange-400">
                  <Video className="h-5 w-5" />
                </span>
                <span className="rounded-full bg-orange-100/90 px-3 py-1 text-[11px] font-semibold text-orange-700">
                  04 · {meetingsItem.tag}
                </span>
              </div>

              <h3 className="heading-display mt-5 text-2xl font-bold text-navy">
                {meetingsItem.title}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
                {meetingsItem.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-orange-200/80 bg-white/95 p-4 shadow-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                  <Calendar className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold text-navy sm:text-sm">
                    Weekly Product &amp; Ops Standup
                  </p>
                  <p className="text-[11px] text-muted">
                    Today · 10:30 AM ·{" "}
                    <span className="inline-flex items-center gap-0.5 font-semibold text-emerald-600">
                      <Check className="h-3 w-3" />8 Going
                    </span>
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white">
                <Video className="h-3.5 w-3.5 text-orange-400" />
                Join Meeting
              </span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
