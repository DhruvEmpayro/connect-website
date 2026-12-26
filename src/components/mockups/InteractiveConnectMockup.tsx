"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  Hash,
  MoreHorizontal,
  Paperclip,
  Phone,
  Search,
  Send,
  Smile,
  Video,
} from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { MockupSidebar } from "@/components/mockups/MockupSidebar";
import {
  DMS,
  GROUPS,
  type DemoMessage,
} from "@/components/mockups/connectMockupData";
import { avatarInitial } from "@/lib/avatar";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function InteractiveConnectMockup() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<"DMs" | "Groups">("DMs");
  const [selected, setSelected] = useState("priya");
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const timers = useRef<number[]>([]);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const list = tab === "DMs" ? DMS : GROUPS;
  const active = list.find((item) => item.id === selected) ?? list[0];

  useEffect(() => {
    const threadMessages = active.messages;
    if (reduce) {
      const show = window.setTimeout(() => setMessages([...threadMessages]), 0);
      return () => window.clearTimeout(show);
    }

    let cancelled = false;
    const clear = () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };

    const play = () => {
      clear();
      setMessages([]);
      setTyping(false);
      threadMessages.forEach((message, index) => {
        const showTyping = message.side === "left";
        const base = 450 + index * 1150;
        if (showTyping) {
          timers.current.push(
            window.setTimeout(() => {
              if (!cancelled) setTyping(true);
            }, base),
          );
        }
        timers.current.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setTyping(false);
            setMessages((prev) => [...prev, message]);
          }, base + (showTyping ? 550 : 0)),
        );
      });
      timers.current.push(
        window.setTimeout(() => {
          if (!cancelled) play();
        }, 450 + threadMessages.length * 1150 + 3400),
      );
    };

    play();
    return () => {
      cancelled = true;
      clear();
    };
  }, [active, reduce]);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  const sendDraft = () => {
    const value = draft.trim();
    if (!value) return;
    setMessages((prev) => [
      ...prev,
      { side: "right", name: "You", time: "Just now", text: value },
    ]);
    setDraft("");
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl [perspective:1400px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-8 -bottom-6 top-12 rounded-[2rem] bg-gradient-to-br from-orange-500/15 via-amber-400/10 to-transparent blur-3xl"
      />

      <motion.div
        className="relative overflow-hidden rounded-[1.75rem] border border-border/90 bg-surface shadow-[0_36px_90px_-30px_rgba(9,9,11,0.28)] ring-1 ring-black/[0.04]"
        whileHover={reduce ? undefined : { rotateX: 1, rotateY: -1.5 }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Top Window Bar */}
        <div className="flex items-center gap-3 border-b border-border bg-gradient-to-b from-secondary/35 to-surface px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>

          <div className="flex flex-1 items-center gap-2 rounded-full border border-border/80 bg-surface px-3.5 py-1.5 text-xs text-muted shadow-xs">
            <Search className="h-3.5 w-3.5 text-orange-500" />
            <span className="truncate">Search conversations, files, and teammates...</span>
            <kbd className="ml-auto hidden rounded-md border border-border bg-secondary/50 px-1.5 py-0.5 text-[10px] font-medium text-muted sm:inline">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Main Workspace Split */}
        <div className="grid h-[29.5rem] grid-cols-1 overflow-hidden md:h-[30.5rem] md:grid-cols-[16.5rem_minmax(0,1fr)]">
          <MockupSidebar
            tab={tab}
            list={list}
            selected={selected}
            onTabChange={(next) => {
              setTab(next);
              setSelected(next === "DMs" ? "priya" : "launch");
            }}
            onSelect={setSelected}
          />

          <div className="flex min-h-0 min-w-0 flex-col bg-surface">
            {/* Active Chat Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-xs font-bold text-white shadow-xs">
                  {avatarInitial(active.name)}
                  {active.online ? (
                    <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                  ) : null}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="flex items-center gap-1 text-sm font-bold text-navy">
                      {tab === "Groups" ? (
                        <Hash className="h-3.5 w-3.5 text-orange-500" />
                      ) : null}
                      {active.name}
                    </p>
                    <span className="hidden rounded-full bg-orange-50 px-2 py-0.5 text-[10px] font-semibold text-orange-600 sm:inline-block">
                      {active.topic}
                    </span>
                  </div>
                  <p className="truncate text-[11px] text-muted">
                    {active.role}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {[Phone, Video, MoreHorizontal].map((Icon, index) => (
                  <button
                    key={Icon.displayName ?? index}
                    type="button"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-navy/70 transition hover:bg-orange-50 hover:text-orange-600"
                    tabIndex={-1}
                    aria-hidden
                  >
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </div>

            {/* Messages Thread */}
            <div
              ref={messagesContainerRef}
              className="connect-mockup-scroll relative min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-secondary)_25%,transparent)_0%,transparent_45%)] px-4 py-3"
            >
              <div className="mb-1 flex justify-center">
                <span className="rounded-full border border-border/60 bg-white px-3 py-0.5 text-[10px] font-semibold text-muted shadow-2xs">
                  Today · {active.topic}
                </span>
              </div>

              <AnimatePresence initial={false}>
                {messages.map((message, index) => {
                  const isRight = message.side === "right";
                  return (
                    <motion.div
                      key={`${active.id}-${message.text}-${index}`}
                      initial={reduce ? false : { opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={cn(
                        "flex flex-col gap-1.5",
                        isRight ? "items-end" : "items-start",
                      )}
                    >
                      <div
                        className={cn(
                          "w-fit max-w-[78%] rounded-2xl px-4 py-2 text-xs leading-relaxed shadow-xs sm:max-w-[72%]",
                          isRight
                            ? "rounded-br-sm bg-zinc-900 text-white"
                            : "rounded-bl-sm border border-border/80 bg-white text-navy",
                        )}
                      >
                        {!isRight ? (
                          <p className="mb-0.5 text-[10px] font-bold text-orange-600">
                            {message.name}
                          </p>
                        ) : null}
                        <p>{message.text}</p>
                        <div
                          className={cn(
                            "mt-1 flex items-center justify-end gap-1.5 text-[9px] leading-none",
                            isRight ? "text-zinc-400" : "text-muted",
                          )}
                        >
                          <span>{message.time}</span>
                          {isRight ? (
                            <svg
                              viewBox="0 0 18 12"
                              fill="none"
                              className="h-3 w-4 shrink-0 text-orange-400"
                              aria-hidden="true"
                            >
                              <path
                                d="M1.5 6.5L4.5 9.5L10.5 2.5"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                              <path
                                d="M6.5 6.5L9.5 9.5L16.5 2.5"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : null}
                        </div>
                      </div>

                      {message.file ? (
                        <div className="w-fit max-w-[82%] rounded-2xl rounded-bl-sm border border-orange-200/80 bg-white p-2 shadow-xs">
                          <div className="flex items-center gap-2.5 rounded-xl bg-orange-50/70 px-3 py-2">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-white">
                              <FileText className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-[11px] font-bold text-navy">
                                {message.file.name}
                              </span>
                              <span className="text-[10px] text-muted">
                                {message.file.meta}
                              </span>
                            </span>
                          </div>
                        </div>
                      ) : null}
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {typing ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm border border-border/80 bg-white px-3 py-2.5 shadow-xs"
                >
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="h-1.5 w-1.5 rounded-full bg-orange-500/70"
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: dot * 0.12,
                      }}
                    />
                  ))}
                </motion.div>
              ) : null}
            </div>

            {/* Bottom Message Input Bar */}
            <div className="shrink-0 border-t border-border bg-surface px-4 py-3">
              <div className="flex items-center gap-2 rounded-2xl border border-border bg-zinc-50/80 px-3 py-2 shadow-inner">
                <Smile className="h-4 w-4 shrink-0 text-muted" />
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") sendDraft();
                  }}
                  placeholder={`Message ${active.name}…`}
                  className="flex-1 bg-transparent text-xs text-navy outline-none placeholder:text-muted"
                />
                <Paperclip className="h-4 w-4 shrink-0 text-muted" />
                <button
                  type="button"
                  onClick={sendDraft}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm transition hover:bg-orange-500"
                  aria-label="Send message"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
