"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bell,
  FileText,
  Hash,
  MessageCircle,
  MoreHorizontal,
  Paperclip,
  Phone,
  Search,
  Send,
  Smile,
  Users,
  Video,
} from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import { cn } from "@/lib/utils";

const DMS = [
  { id: "ava", name: "Ava Chen", preview: "Can we hop on a quick call?", online: true, unread: 2 },
  { id: "jordan", name: "Jordan Lee", preview: "Shared the launch checklist", online: true, unread: 0 },
  { id: "support", name: "Support Desk", preview: "Ticket #4821 updated", online: false, unread: 1 },
];

const GROUPS = [
  { id: "launch", name: "Product Launch", preview: "Meeting in 15 min", online: true, unread: 3 },
  { id: "design", name: "Design Crit", preview: "Pinned: brand guidelines", online: true, unread: 0 },
];

const DEMO = [
  { side: "left", name: "Ava Chen", text: "Morning! Ready for the launch sync?" },
  { side: "right", name: "You", text: "Yes — I’ll share the updated messaging board." },
  { side: "left", name: "Ava Chen", text: "Perfect. Dropping the media kit in Files now." },
  { side: "right", name: "You", text: "Got it. Starting a Connect call in 2 minutes." },
];

function FloatingChip({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn(
        "absolute z-20 rounded-2xl border border-white/70 bg-white/95 px-3 py-2 text-xs font-semibold text-navy shadow-[var(--shadow-lift)] backdrop-blur",
        className,
      )}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.9 }}
      animate={
        reduce
          ? { opacity: 1 }
          : { opacity: 1, y: [0, -10, 0], scale: 1 }
      }
      transition={{
        opacity: { duration: 0.6, delay },
        y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay },
        scale: { duration: 0.6, delay },
      }}
    >
      {children}
    </motion.div>
  );
}

export function InteractiveConnectMockup() {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<"DMs" | "Groups">("DMs");
  const [selected, setSelected] = useState("ava");
  const [messages, setMessages] = useState<typeof DEMO>([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const timers = useRef<number[]>([]);
  const list = tab === "DMs" ? DMS : GROUPS;

  useEffect(() => {
    if (reduce) {
      setMessages(DEMO);
      return;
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
      DEMO.forEach((message, index) => {
        const showTyping = message.side === "left";
        const base = 700 + index * 1400;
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
          }, base + (showTyping ? 700 : 0)),
        );
      });
      timers.current.push(
        window.setTimeout(() => {
          if (!cancelled) play();
        }, 700 + DEMO.length * 1400 + 2600),
      );
    };

    play();
    return () => {
      cancelled = true;
      clear();
    };
  }, [reduce]);

  const sendDraft = () => {
    const value = draft.trim();
    if (!value) return;
    setMessages((prev) => [
      ...prev,
      { side: "right", name: "You", text: value },
    ]);
    setDraft("");
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl [perspective:1400px]">
      <FloatingChip className="-left-1 top-10 sm:left-2" delay={0.2}>
        <span className="inline-flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Bell className="h-3.5 w-3.5" />
          </span>
          New message
        </span>
      </FloatingChip>
      <FloatingChip className="right-0 top-20 sm:-right-1" delay={0.7}>
        <span className="inline-flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-teal/15 text-teal">
            <Video className="h-3.5 w-3.5" />
          </span>
          Incoming video call
        </span>
      </FloatingChip>
      <FloatingChip className="bottom-16 left-2 sm:left-8" delay={1.1}>
        <span className="inline-flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-purple/15 text-purple">
            <Phone className="h-3.5 w-3.5" />
          </span>
          Meeting in 15 min
        </span>
      </FloatingChip>
      <FloatingChip className="right-3 bottom-8 sm:right-8" delay={1.5}>
        <span className="inline-flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary/30 text-navy">
            <FileText className="h-3.5 w-3.5" />
          </span>
          Shared document
        </span>
      </FloatingChip>

      <motion.div
        className="relative overflow-hidden rounded-[1.6rem] border border-border bg-white shadow-[0_30px_80px_-28px_rgba(15,39,71,0.22)]"
        whileHover={reduce ? undefined : { rotateX: 1.5, rotateY: -2 }}
        transition={{ type: "spring", stiffness: 180, damping: 18 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="flex items-center gap-2 border-b border-border bg-slate-50/90 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <div className="ml-3 flex flex-1 items-center gap-2 rounded-lg border border-border bg-white px-3 py-1.5 text-xs text-muted">
            <Search className="h-3.5 w-3.5" />
            Search conversations, files, and people
          </div>
        </div>

        <div className="grid min-h-[24rem] grid-cols-1 md:grid-cols-[15rem_minmax(0,1fr)]">
          <aside className="border-r border-border bg-[#FAFAFA] p-3">
            <div className="mb-3 flex gap-1 rounded-xl bg-white p-1 shadow-sm">
              {(["DMs", "Groups"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setTab(item);
                    setSelected(item === "DMs" ? "ava" : "launch");
                  }}
                  className={cn(
                    "flex flex-1 items-center justify-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold transition",
                    tab === item
                      ? "bg-primary text-white"
                      : "text-navy hover:bg-primary/5",
                  )}
                >
                  {item === "DMs" ? (
                    <MessageCircle className="h-3.5 w-3.5" />
                  ) : (
                    <Users className="h-3.5 w-3.5" />
                  )}
                  {item}
                </button>
              ))}
            </div>
            <div className="space-y-1.5">
              {list.map((chat) => (
                <button
                  key={chat.id}
                  type="button"
                  onClick={() => setSelected(chat.id)}
                  className={cn(
                    "flex w-full items-start gap-2 rounded-xl px-2.5 py-2 text-left transition",
                    selected === chat.id ? "bg-primary/10" : "hover:bg-white",
                  )}
                >
                  <span className="relative mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-secondary/35 text-[10px] font-bold text-navy">
                    {chat.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                    {chat.online ? (
                      <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
                    ) : null}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-semibold text-navy">
                        {chat.name}
                      </span>
                      {chat.unread ? (
                        <span className="rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">
                          {chat.unread}
                        </span>
                      ) : null}
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-muted">
                      {chat.preview}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </aside>

          <div className="flex min-w-0 flex-col">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-navy">
                  {tab === "Groups" ? <Hash className="h-3.5 w-3.5 text-primary" /> : null}
                  {list.find((item) => item.id === selected)?.name}
                </p>
                <p className="text-[11px] text-muted">Live Connect conversation</p>
              </div>
              <div className="flex items-center gap-2 text-primary">
                <Phone className="h-4 w-4" />
                <Video className="h-4 w-4" />
                <MoreHorizontal className="h-4 w-4 text-muted" />
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-hidden px-4 py-4">
              <AnimatePresence initial={false}>
                {messages.map((message, index) => (
                  <motion.div
                    key={`${message.text}-${index}`}
                    initial={reduce ? false : { opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed",
                      message.side === "right"
                        ? "ml-auto bg-primary text-white"
                        : "bg-slate-100 text-navy",
                    )}
                  >
                    {message.side === "left" ? (
                      <p className="mb-1 text-[10px] font-semibold opacity-70">
                        {message.name}
                      </p>
                    ) : null}
                    {message.text}
                  </motion.div>
                ))}
              </AnimatePresence>
              {typing ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="inline-flex items-center gap-1 rounded-2xl bg-slate-100 px-3 py-2"
                >
                  {[0, 1, 2].map((dot) => (
                    <motion.span
                      key={dot}
                      className="h-1.5 w-1.5 rounded-full bg-slate-400"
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

            <div className="border-t border-border px-4 py-3">
              <div className="flex items-center gap-2 rounded-xl border border-border bg-slate-50 px-3 py-2">
                <Smile className="h-4 w-4 text-muted" />
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") sendDraft();
                  }}
                  placeholder="Write a message…"
                  className="flex-1 bg-transparent text-xs text-navy outline-none placeholder:text-muted"
                />
                <Paperclip className="h-4 w-4 text-muted" />
                <button
                  type="button"
                  onClick={sendDraft}
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-white"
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
