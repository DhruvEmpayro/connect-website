"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
} from "framer-motion";
import { Check, CheckCheck, FileText, Lock, MessageSquare, Paperclip, Send, ShieldCheck, Smile, Wifi } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Hero story: a message leaves Priya's laptop as a glowing packet, flies to the
 * Connect server, gets encrypted and routed, then flies on as cipher text and
 * unscrambles as it lands on Aman's phone. Replies travel back the same way.
 * Desktop and tablet run left → server → right; phones stack top → bottom.
 */

type Side = "a" | "b";
type Stop = Side | "hub";
type P = { x: number; y: number };
type Curve = [P, P, P, P];
/** Ports: where the tracks meet each device and each side of the server. */
type Geo = { w: number; h: number; vertical: boolean; a: P; hubA: P; hubB: P; b: P };
type Msg = { id: number; side: Side; text: string; file?: { name: string; size: string } };
type Status = "sent" | "delivered" | "seen";
type Burst = { n: number; x: number; y: number; tone: "petrol" | "sky" };

const PEOPLE = {
  a: { name: "Priya Patel", first: "Priya", initial: "P", role: "Design lead", color: "#17607f" },
  b: { name: "Aman Shah", first: "Aman", initial: "A", role: "Product manager", color: "#3d93c2" },
} as const;

const SCRIPT: Msg[] = [
  { id: 1, side: "a", text: "Hi Aman! Is the launch deck final? 👀" },
  { id: 2, side: "b", text: "Yes, v3 is ready. Sharing it now." },
  { id: 3, side: "b", text: "Launch_Deck_v3.pdf", file: { name: "Launch_Deck_v3.pdf", size: "2.4 MB" } },
  { id: 4, side: "a", text: "Perfect, thank you! 🙌" },
];

const other = (s: Side): Side => (s === "a" ? "b" : "a");
/** Reduced motion: the finished conversation, no travel. */
const ALL_SEEN: Record<number, Status> = Object.fromEntries(SCRIPT.map((m) => [m.id, "seen" as Status]));
const timeFor = (id: number) => `10:${String(30 + id * 2).padStart(2, "0")}`;

const CIPHER = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789#$%&*+=/";
const packetLabel = (m: Msg) => {
  const chars = Array.from(m.text);
  return chars.length > 24 ? `${chars.slice(0, 23).join("")}…` : m.text;
};
/** Cipher text, with the first `reveal` characters already decrypted. */
function scramble(label: string, reveal: number) {
  return Array.from(label)
    .map((ch, i) => (i < reveal || ch === " " ? ch : CIPHER[Math.floor(Math.random() * CIPHER.length)]))
    .join("");
}

/* ── Geometry: smooth curves that leave and enter each port level ── */

function curve(from: P, to: P, vertical: boolean): Curve {
  if (vertical) {
    const dy = to.y - from.y;
    return [from, { x: from.x, y: from.y + dy * 0.5 }, { x: to.x, y: to.y - dy * 0.5 }, to];
  }
  const dx = to.x - from.x;
  return [from, { x: from.x + dx * 0.5, y: from.y }, { x: to.x - dx * 0.5, y: to.y }, to];
}

function bez([p0, p1, p2, p3]: Curve, t: number): P {
  const u = 1 - t;
  const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
  return { x: a * p0.x + b * p1.x + c * p2.x + d * p3.x, y: a * p0.y + b * p1.y + c * p2.y + d * p3.y };
}

/** Maps distance along the curve (0..1) to the curve parameter, so packet and trail stay in step. */
function arcLookup(c: Curve) {
  const N = 80;
  const lens = [0];
  let prev = bez(c, 0);
  for (let i = 1; i <= N; i++) {
    const p = bez(c, i / N);
    lens.push(lens[i - 1] + Math.hypot(p.x - prev.x, p.y - prev.y));
    prev = p;
  }
  const total = lens[N] || 1;
  return (s: number) => {
    const target = Math.min(1, Math.max(0, s)) * total;
    let i = 1;
    while (i < N && lens[i] < target) i++;
    const seg = lens[i] - lens[i - 1] || 1;
    return (i - 1 + (target - lens[i - 1]) / seg) / N;
  };
}

const toD = ([a, b, c, d]: Curve) => `M ${a.x} ${a.y} C ${b.x} ${b.y}, ${c.x} ${c.y}, ${d.x} ${d.y}`;

function tracks(g: Geo) {
  return { ah: curve(g.a, g.hubA, g.vertical), hb: curve(g.hubB, g.b, g.vertical) };
}

function legCurve(g: Geo, from: Stop, to: Stop): Curve {
  const { ah, hb } = tracks(g);
  if (from === "a" && to === "hub") return ah;
  if (from === "hub" && to === "b") return hb;
  if (from === "hub" && to === "a") return [...ah].reverse() as Curve;
  return [...hb].reverse() as Curve;
}

const TAIL = 6;

/* ── The component ── */

export function MessageJourney() {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const aRef = useRef<HTMLDivElement>(null);
  const bRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const geoRef = useRef<Geo | null>(null);
  const visibleRef = useRef(true);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const textValue = useRef("");
  const tailRefs = useRef<(SVGCircleElement | null)[]>([]);

  const [geo, setGeo] = useState<Geo | null>(null);
  const [log, setLog] = useState<Record<number, Status>>({});
  const [composer, setComposer] = useState<{ side: Side; text: string; file?: Msg["file"] } | null>(null);
  const [typingFrom, setTypingFrom] = useState<Side | null>(null);
  const [sendPulse, setSendPulse] = useState<{ side: Side; n: number } | null>(null);
  const [toast, setToast] = useState<{ side: Side; title: string; text: string; n: number } | null>(null);
  const [hub, setHub] = useState<{ busy: boolean; lines: string[]; n: number }>({ busy: false, lines: [], n: 0 });
  const [packet, setPacket] = useState<{ n: number; sealed: boolean; file: boolean } | null>(null);
  const [trailD, setTrailD] = useState<string | null>(null);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const [flash, setFlash] = useState<{ side: Side; n: number } | null>(null);
  const [activeTrack, setActiveTrack] = useState<"ah" | "hb" | null>(null);

  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const tilt = useMotionValue(0);
  const trail = useMotionValue(0);
  const trailOffset = useTransform(trail, (v) => 1 - v);
  const headOffset = useTransform(trail, (v) => 0.16 - v);

  /* Measure the ports, in stage coordinates. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const box = (el: HTMLElement | null) => {
        const r = el!.getBoundingClientRect();
        return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
      };
      const A = box(aRef.current), B = box(bRef.current), H = box(hubRef.current);
      const vertical = !window.matchMedia("(min-width: 768px)").matches;
      const hx = H.x + H.w / 2, hy = H.y + H.h / 2;
      const clampY = (y: number, D: typeof A) => Math.min(D.y + D.h - 48, Math.max(D.y + 48, y));
      const g: Geo = vertical
        ? {
            w: s.width, h: s.height, vertical,
            a: { x: hx, y: A.y + A.h + 2 }, hubA: { x: hx, y: H.y + 4 },
            hubB: { x: hx, y: H.y + H.h - 4 }, b: { x: hx, y: B.y - 2 },
          }
        : {
            w: s.width, h: s.height, vertical,
            a: { x: A.x + A.w + 2, y: clampY(hy, A) }, hubA: { x: H.x + 4, y: hy },
            hubB: { x: H.x + H.w - 4, y: hy }, b: { x: B.x - 2, y: clampY(hy, B) },
          };
      geoRef.current = g;
      setGeo(g);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    window.addEventListener("resize", measure);
    const io = new IntersectionObserver(([e]) => (visibleRef.current = e.isIntersecting), { threshold: 0.05 });
    io.observe(stage);
    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* The story loop. */
  useEffect(() => {
    if (reduce) return;
    let alive = true;
    const timers: number[] = [];
    const controls: AnimationPlaybackControls[] = [];
    let n = 0;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const tick = () => {
          if (!alive) return;
          // Hold the story while the hero is scrolled out of view.
          if (!visibleRef.current || document.hidden) {
            timers.push(window.setTimeout(tick, 250));
            return;
          }
          resolve();
        };
        timers.push(window.setTimeout(tick, ms));
      });

    const burst = (p: P, tone: Burst["tone"]) => {
      const b = { n: ++n, x: p.x, y: p.y, tone };
      setBursts((list) => [...list, b]);
      timers.push(window.setTimeout(() => alive && setBursts((list) => list.filter((x) => x.n !== b.n)), 900));
    };

    const port = (stop: Stop, toward: Side) => {
      const g = geoRef.current!;
      if (stop === "hub") return toward === "a" ? g.hubA : g.hubB;
      return g[stop];
    };

    const setText = (v: string) => {
      textValue.current = v;
      if (textRef.current) textRef.current.textContent = v;
    };

    const run = (from: Stop, to: Stop, ms: number, text: (s: number, frame: number) => string) =>
      new Promise<void>((resolve) => {
        const g = geoRef.current;
        if (!g || !alive) return resolve();
        const c = legCurve(g, from, to);
        const lookup = arcLookup(c);
        let frame = 0;
        cx.set(c[0].x);
        cy.set(c[0].y);
        trail.set(0);
        setTrailD(toD(c));
        setActiveTrack(from === "a" || to === "a" ? "ah" : "hb");
        setText(text(0, 0));
        controls.push(
          animate(0, 1, {
            duration: ms / 1000,
            ease: [0.55, 0, 0.25, 1],
            onUpdate: (s) => {
              const t = lookup(s);
              const p = bez(c, t);
              cx.set(p.x);
              cy.set(p.y);
              trail.set(s);
              if (!g.vertical) {
                const q = bez(c, Math.min(1, t + 0.02));
                const deg = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
                const facing = c[3].x >= c[0].x ? deg : deg - 180 * Math.sign(deg || 1);
                tilt.set(Math.max(-14, Math.min(14, facing)));
              }
              // Comet tail: dots trailing behind the packet
              tailRefs.current.forEach((el, k) => {
                if (!el) return;
                const tp = bez(c, lookup(s - (k + 1) * 0.028));
                el.setAttribute("cx", String(tp.x));
                el.setAttribute("cy", String(tp.y));
                el.setAttribute("opacity", s > 0.02 ? String(0.75 - k * 0.11) : "0");
              });
              if (frame++ % 3 === 0) setText(text(s, frame));
            },
            onComplete: () => {
              tailRefs.current.forEach((el) => el?.setAttribute("opacity", "0"));
              tilt.set(0);
              resolve();
            },
          }),
        );
      });

    (async () => {
      await sleep(1400);
      while (alive) {
        setLog({});
        await sleep(700);
        for (const m of SCRIPT) {
          if (!alive) return;
          const from = m.side;
          const to = other(from);
          const label = packetLabel(m);

          // 1 · Typing on the sender's device; the other side sees "typing…"
          setTypingFrom(from);
          if (m.file) {
            setComposer({ side: from, text: "", file: m.file });
            await sleep(1000);
          } else {
            const chars = Array.from(m.text);
            for (let i = 1; i <= chars.length; i++) {
              if (!alive) return;
              setComposer({ side: from, text: chars.slice(0, i).join("") });
              await sleep(i === 1 ? 160 : 34);
            }
            await sleep(380);
          }

          // 2 · Send: the bubble lands in the sender's chat, a packet launches from the port
          setComposer(null);
          setTypingFrom(null);
          setSendPulse({ side: from, n: ++n });
          setLog((l) => ({ ...l, [m.id]: "sent" }));
          await sleep(220);
          burst(port(from, to), "petrol");
          setPacket({ n: ++n, sealed: false, file: !!m.file });
          await run(from, "hub", 1250, () => label);

          // 3 · The server receives, encrypts and routes it
          setPacket(null);
          setTrailD(null);
          setActiveTrack(null);
          burst(port("hub", from), "petrol");
          setHub({ busy: true, lines: [`Received from ${PEOPLE[from].first}`], n: ++n });
          await sleep(460);
          setHub((h) => ({ ...h, lines: [...h.lines, "AES-256-GCM encrypted"] }));
          await sleep(460);
          setHub((h) => ({ ...h, lines: [...h.lines, `Routed to ${PEOPLE[to].first}`] }));
          await sleep(340);
          setHub((h) => ({ ...h, busy: false }));

          // 4 · The sealed packet flies on as cipher text and unscrambles on arrival
          burst(port("hub", to), "sky");
          setPacket({ n: ++n, sealed: true, file: !!m.file });
          const len = Array.from(label).length;
          await run("hub", to, 1350, (s) => scramble(label, s < 0.62 ? 0 : Math.ceil(((s - 0.62) / 0.38) * len)));
          setPacket(null);
          setTrailD(null);
          setActiveTrack(null);
          burst(port(to, from), "sky");
          setFlash({ side: to, n: ++n });

          // 5 · Delivered, then seen
          setLog((l) => ({ ...l, [m.id]: "delivered" }));
          setToast({ side: to, title: PEOPLE[from].name, text: m.file ? `Shared ${m.file.name}` : m.text, n: ++n });
          await sleep(900);
          setLog((l) => ({ ...l, [m.id]: "seen" }));
          await sleep(1000);
          setToast(null);
          setHub((h) => ({ ...h, busy: false, lines: [] }));
          await sleep(350);
        }
        await sleep(2800);
      }
    })();

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      controls.forEach((c) => c.stop());
    };
  }, [reduce, cx, cy, tilt, trail]);

  const t = geo ? tracks(geo) : null;
  const shownLog = reduce ? ALL_SEEN : log;
  const ports = geo ? [geo.a, geo.hubA, geo.hubB, geo.b] : [];

  return (
    <div ref={stageRef} className="relative mx-auto w-full max-w-[1520px] select-none">
      {/* Tracks between the devices and the server */}
      {geo && t ? (
        <svg aria-hidden className="pointer-events-none absolute inset-0 z-[1] overflow-visible" width={geo.w} height={geo.h}>
          <defs>
            <linearGradient id="journey-lit" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#17607f" />
              <stop offset="100%" stopColor="#5fb0da" />
            </linearGradient>
            <radialGradient id="journey-dot">
              <stop offset="0%" stopColor="#8fcbe8" />
              <stop offset="100%" stopColor="#3d93c2" stopOpacity="0" />
            </radialGradient>
          </defs>
          {(["ah", "hb"] as const).map((k) => {
            const d = toD(t[k]);
            return (
              <g key={k}>
                {/* Cable: soft bed, solid core, flowing dashes */}
                <path d={d} fill="none" stroke="var(--ivory)" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
                <path d={d} fill="none" stroke="var(--line-2)" strokeWidth={10} strokeLinecap="round" opacity={0.35} />
                <path d={d} fill="none" stroke="var(--line-2)" strokeWidth={1.5} strokeLinecap="round" />
                <path
                  d={d}
                  className="journey-track"
                  fill="none"
                  stroke={activeTrack === k ? "#3d93c2" : "#a99f8e"}
                  strokeWidth={2}
                  strokeLinecap="round"
                  style={{ transition: "stroke .4s" }}
                />
              </g>
            );
          })}
          {trailD ? (
            <>
              {/* Lit trail behind the packet */}
              <motion.path d={trailD} fill="none" stroke="url(#journey-lit)" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: trailOffset, opacity: 0.2, filter: "blur(4px)" }} />
              <motion.path d={trailD} fill="none" stroke="url(#journey-lit)" strokeWidth={2.5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" style={{ strokeDashoffset: trailOffset }} />
              {/* Bright comet head */}
              <motion.path d={trailD} fill="none" stroke="#8fcbe8" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray="0.16 3" style={{ strokeDashoffset: headOffset, filter: "blur(3px)" }} />
              <motion.path d={trailD} fill="none" stroke="#ffffff" strokeWidth={2} strokeLinecap="round" pathLength={1} strokeDasharray="0.16 3" style={{ strokeDashoffset: headOffset, opacity: 0.9 }} />
            </>
          ) : null}
          {Array.from({ length: TAIL }, (_, k) => (
            <circle key={k} ref={(el) => void (tailRefs.current[k] = el)} r={3.2 - k * 0.4} fill="#5fb0da" opacity={0} />
          ))}
          {/* Ports */}
          {ports.map((p, i) => (
            <g key={i}>
              <circle cx={p.x} cy={p.y} r={6.5} fill="var(--ivory)" stroke="var(--line-2)" strokeWidth={1.5} />
              <circle cx={p.x} cy={p.y} r={2.6} fill="#17607f" />
            </g>
          ))}
        </svg>
      ) : null}

      {/* Ambient data packets drifting along the tracks */}
      {geo && t && !reduce
        ? [t.ah, t.hb].flatMap((c, i) =>
            [0, 1].map((k) => (
              <span
                key={`${i}-${k}`}
                aria-hidden
                className="journey-packet pointer-events-none absolute top-0 left-0 z-[1] h-1.5 w-1.5 rounded-full bg-[#3d93c2]/50"
                style={{ offsetPath: `path("${toD(c)}")`, animationDelay: `${-(k * 1.8 + i * 0.9)}s` }}
              />
            )),
          )
        : null}

      <div className="relative z-[2] flex flex-col items-center gap-24 md:flex-row md:items-center md:justify-center md:gap-10 lg:gap-28 xl:gap-40">
        {/* Left: Priya's laptop */}
        <div className="w-full max-w-[400px] md:w-[300px] md:max-w-none md:min-w-0 md:shrink lg:w-[420px] xl:w-[470px]">
          <LaptopFrame frameRef={aRef} flash={flash?.side === "a" ? flash.n : null}>
            <ChatScreen side="a" log={shownLog} composer={composer} typingFrom={typingFrom} toast={toast} sendPulse={sendPulse} />
          </LaptopFrame>
          <DeviceCaption person={PEOPLE.a} device="Connect for Web" />
        </div>

        {/* Middle: the Connect server */}
        <ServerHub coreRef={hubRef} busy={hub.busy} lines={hub.lines} n={hub.n} />

        {/* Right: Aman's iPhone */}
        <div className="w-[min(78vw,262px)] md:w-[210px] md:shrink-0 lg:w-[228px] xl:w-[244px]">
          <PhoneFrame frameRef={bRef} flash={flash?.side === "b" ? flash.n : null}>
            <ChatScreen side="b" compact log={shownLog} composer={composer} typingFrom={typingFrom} toast={toast} sendPulse={sendPulse} />
          </PhoneFrame>
          <DeviceCaption person={PEOPLE.b} device="Connect mobile" />
        </div>
      </div>

      {/* Launch / arrival sparks */}
      {bursts.map((b) => (
        <Spark key={b.n} burst={b} />
      ))}

      {/* The message packet */}
      <motion.div aria-hidden className="pointer-events-none absolute top-0 left-0 z-[4]" style={{ x: cx, y: cy }}>
        <AnimatePresence>
          {packet ? (
            <motion.div
              key={packet.n}
              className="-translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0.15, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.15, opacity: 0, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 520, damping: 26 }}
            >
              <motion.div
                style={{ rotate: tilt }}
                className={cn(
                  "flex items-center gap-1.5 rounded-full py-1.5 pr-3 pl-1.5 text-[11px] whitespace-nowrap ring-1 backdrop-blur",
                  packet.sealed
                    ? "bg-[#1f1d1a]/95 font-mono text-[#8fcbe8] ring-[#5fb0da]/45 shadow-[0_0_0_4px_rgba(95,176,218,0.12),0_14px_30px_-10px_rgba(61,147,194,0.8)]"
                    : "bg-gradient-to-br from-[#17607f] to-[#1f7a9e] font-medium text-white ring-white/25 shadow-[0_0_0_4px_rgba(23,96,127,0.12),0_14px_30px_-10px_rgba(23,96,127,0.85)]",
                )}
              >
                <span className={cn("grid h-5 w-5 shrink-0 place-items-center rounded-full", packet.sealed ? "bg-[#3d93c2]/20" : "bg-white/15")}>
                  {packet.sealed ? <Lock className="h-3 w-3" /> : packet.file ? <FileText className="h-3 w-3" /> : <MessageSquare className="h-3 w-3" />}
                </span>
                <span
                  ref={(el) => {
                    textRef.current = el;
                    if (el) el.textContent = textValue.current;
                  }}
                  className="max-w-[150px] overflow-hidden lg:max-w-[180px]"
                />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ── Sparks at the ports ── */

function Spark({ burst }: { burst: Burst }) {
  const color = burst.tone === "sky" ? "#5fb0da" : "#17607f";
  return (
    <div aria-hidden className="pointer-events-none absolute top-0 left-0 z-[3]" style={{ transform: `translate(${burst.x}px, ${burst.y}px)` }}>
      <motion.span
        className="absolute -top-3 -left-3 h-6 w-6 rounded-full border-2"
        style={{ borderColor: color }}
        initial={{ scale: 0.4, opacity: 0.9 }}
        animate={{ scale: 2.6, opacity: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      />
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * Math.PI * 2 + burst.n;
        const r = 22 + (i % 3) * 7;
        return (
          <motion.span
            key={i}
            className="absolute -top-[2.5px] -left-[2.5px] h-[5px] w-[5px] rounded-full"
            style={{ background: i % 2 ? color : "#8fcbe8" }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r, scale: 0.2, opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.2, 0.8, 0.3, 1] }}
          />
        );
      })}
    </div>
  );
}

/* ── Server hub ── */

function ServerHub({
  coreRef,
  busy,
  lines,
  n,
}: {
  coreRef: React.RefObject<HTMLDivElement | null>;
  busy: boolean;
  lines: string[];
  n: number;
}) {
  return (
    <div className="relative flex shrink-0 items-center md:flex-col">
      {/* Label: left of the hub on phones, under it on larger screens */}
      <div className="absolute right-full mr-5 w-28 text-right md:static md:order-2 md:mt-5 md:mr-0 md:w-auto md:text-center">
        <p className="text-[9.5px] font-bold tracking-[0.28em] text-ink/70 uppercase">Connect server</p>
        <p className="mt-1 inline-flex items-center gap-1 text-[10px] text-muted">
          <ShieldCheck className="h-3 w-3 text-orange-500" aria-hidden />
          Isolated workspace
        </p>
      </div>

      <div ref={coreRef} className="relative grid size-[110px] place-items-center md:order-1 md:size-[128px] lg:size-[156px]">
        {/* Outer dashed orbit */}
        <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_18s_linear_infinite]">
          <circle cx="50" cy="50" r="47" fill="none" stroke="var(--line-2)" strokeWidth="1" strokeDasharray="1 4.5" strokeLinecap="round" />
        </svg>
        {/* Scanning ring while encrypting */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-[5%] rounded-full transition-opacity duration-500 animate-[spin_1.6s_linear_infinite]",
            busy ? "opacity-100" : "opacity-0",
          )}
          style={{
            background: "conic-gradient(from 0deg, transparent 0 65%, rgba(95,176,218,0.9) 100%)",
            WebkitMask: "radial-gradient(circle, transparent 64%, #000 65%, #000 69%, transparent 70%)",
            mask: "radial-gradient(circle, transparent 64%, #000 65%, #000 69%, transparent 70%)",
          }}
        />
        {/* Orbiting satellite */}
        <div aria-hidden className={cn("absolute inset-0", busy ? "animate-[spin_2.4s_linear_infinite]" : "animate-[spin_9s_linear_infinite]")}>
          <span className="absolute top-[1px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#3d93c2] shadow-[0_0_10px_2px_rgba(61,147,194,0.55)]" />
        </div>
        {/* Shockwave when a packet arrives */}
        <AnimatePresence>
          {busy ? (
            <motion.span
              key={n}
              aria-hidden
              className="absolute inset-[18%] rounded-[30%] bg-[#5fb0da]/25"
              initial={{ scale: 0.8, opacity: 0.9 }}
              animate={{ scale: 1.9, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          ) : null}
        </AnimatePresence>
        {busy
          ? [0, 1].map((i) => (
              <motion.span
                key={i}
                aria-hidden
                className="absolute inset-[18%] rounded-[30%] border-2 border-[#3d93c2]"
                initial={{ scale: 0.9, opacity: 0.7 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.55, ease: "easeOut" }}
              />
            ))
          : null}
        <motion.div
          className="relative grid size-[62%] place-items-center overflow-hidden rounded-[30%] bg-ink shadow-[0_24px_50px_-18px_rgba(31,29,26,0.75)] ring-1 ring-white/10"
          animate={{ scale: busy ? 1.07 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          {/* Light sweep across the core while busy */}
          {busy ? (
            <motion.span
              aria-hidden
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
              initial={{ x: "-120%" }}
              animate={{ x: "220%" }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            />
          ) : null}
          <Image src={siteConfig.logo} alt="" width={64} height={64} className="relative h-auto w-[50%]" />
          <span className="absolute bottom-[12%] flex gap-1">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={cn("h-1 w-1 rounded-full", busy ? "animate-pulse bg-[#5fb0da]" : "bg-white/25")}
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </span>
        </motion.div>
      </div>

      {/* Processing log: right of the hub on phones, under the label on larger screens */}
      <ul className="absolute left-full ml-4 w-28 space-y-1 md:static md:order-3 md:mt-3 md:ml-0 md:h-[54px] md:w-48" aria-live="polite">
        <AnimatePresence>
          {lines.map((line) => (
            <motion.li
              key={line}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="flex items-center gap-1.5 text-[10.5px] font-medium text-ink/75 md:justify-center"
            >
              {line.includes("encrypted") ? <Lock className="h-3 w-3 shrink-0 text-orange-500" /> : <Check className="h-3 w-3 shrink-0 text-orange-500" />}
              {line}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

/* ── Devices ── */

function ScreenFlash({ n, className }: { n: number | null; className: string }) {
  return (
    <AnimatePresence>
      {n !== null ? (
        <motion.span
          key={n}
          aria-hidden
          className={cn("pointer-events-none absolute inset-0 z-20 ring-2 ring-[#5fb0da]", className)}
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      ) : null}
    </AnimatePresence>
  );
}

/**
 * MacBook Air proportions: aluminium lid edge, thin black bezel with a notch,
 * a 16:10 screen showing macOS (menu bar, wallpaper, app window), then the
 * hinge and the base with its thumb cut-out.
 */
function LaptopFrame({
  frameRef,
  flash,
  children,
}: {
  frameRef: React.RefObject<HTMLDivElement | null>;
  flash: number | null;
  children: React.ReactNode;
}) {
  return (
    <div className="ui-true relative">
      {/* Lid */}
      <div
        ref={frameRef}
        className="relative rounded-[15px] bg-[linear-gradient(180deg,#dcd9d3,#a7a299)] p-[1.5px] shadow-[0_36px_60px_-34px_rgba(31,29,26,0.6)]"
      >
        <div className="relative rounded-[13.5px] bg-[#0a0a0b] p-[7px]">
          {/* Notch with camera */}
          <span className="absolute top-[7px] left-1/2 z-30 flex h-[9px] w-[15%] -translate-x-1/2 items-center justify-center rounded-b-[5px] bg-[#0a0a0b]">
            <span className="h-[3.5px] w-[3.5px] rounded-full bg-[#1d2733] ring-[0.5px] ring-[#3a4757]" />
          </span>
          <div
            className="relative aspect-[16/10] overflow-hidden rounded-[6px]"
            style={{
              background:
                "radial-gradient(120% 90% at 15% 0%, #b5def2 0%, transparent 55%), radial-gradient(110% 100% at 100% 100%, #0f445a 0%, transparent 62%), linear-gradient(135deg, #d6eaf5 0%, #5fb0da 55%, #17607f 100%)",
            }}
          >
            {/* macOS menu bar */}
            <div className="relative z-10 flex h-[15px] items-center justify-between bg-white/30 px-2.5 text-[7.5px] font-semibold text-slate-900/85 backdrop-blur-md">
              <span className="flex items-center gap-2.5">
                <span className="font-bold">Connect</span>
                <span className="font-medium">File</span>
                <span className="font-medium">Edit</span>
                <span className="font-medium">View</span>
                <span className="hidden font-medium sm:inline">Window</span>
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Wifi className="h-2 w-2" strokeWidth={3} />
                <span>Mon 10:30</span>
              </span>
            </div>
            {/* App window */}
            <div className="absolute inset-x-[3.5%] top-[21px] bottom-[4.5%] flex flex-col overflow-hidden rounded-[7px] bg-white shadow-[0_18px_40px_-12px_rgba(9,42,55,0.55)] ring-1 ring-black/10">
              <div className="flex h-[22px] shrink-0 items-center gap-1 border-b border-slate-100 bg-[#f6f7f9] px-2">
                <span className="h-[7px] w-[7px] rounded-full bg-[#ff5f57]" />
                <span className="h-[7px] w-[7px] rounded-full bg-[#febc2e]" />
                <span className="h-[7px] w-[7px] rounded-full bg-[#28c840]" />
                <span className="mx-auto flex h-[14px] w-[46%] items-center justify-center gap-1 rounded-[4px] bg-white text-[8.5px] font-medium text-slate-400 ring-1 ring-slate-200/70">
                  <Lock className="h-2 w-2" />
                  connect.empayro.com
                </span>
              </div>
              <div className="flex min-h-0 flex-1 flex-col">{children}</div>
            </div>
          </div>
        </div>
        <ScreenFlash n={flash} className="rounded-[15px]" />
      </div>
      {/* Hinge + base */}
      <div className="relative mx-[6%] h-[3px] bg-[linear-gradient(180deg,#2a2826,#6d6962)]" />
      <div className="relative -mx-[7%] h-[10px] rounded-t-[2px] rounded-b-[12px] bg-[linear-gradient(180deg,#eeebe5_0%,#d3cec5_45%,#a39d93_100%)] shadow-[0_16px_24px_-12px_rgba(31,29,26,0.55)]">
        <span className="absolute top-0 left-1/2 h-[4px] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-[linear-gradient(180deg,#bdb7ad,#d3cec5)]" />
      </div>
    </div>
  );
}

/**
 * iPhone Pro proportions (71.6 × 146.6 mm): titanium band, thin black bezel,
 * Dynamic Island, side buttons. Everything scales with the phone's width (cqw).
 */
function PhoneFrame({
  frameRef,
  flash,
  children,
}: {
  frameRef: React.RefObject<HTMLDivElement | null>;
  flash: number | null;
  children: React.ReactNode;
}) {
  const btn = "absolute w-[1.3cqw] bg-[linear-gradient(90deg,#3a3835,#6f6b65,#3a3835)]";
  return (
    <div className="@container">
      <div
        ref={frameRef}
        className="ui-true relative aspect-[71.6/146.6] rounded-[17.5cqw] p-[1.2cqw] shadow-[0_50px_90px_-40px_rgba(31,29,26,0.75),0_4px_10px_rgba(31,29,26,0.12)]"
        style={{ background: "linear-gradient(150deg,#a29e97 0%,#55524d 14%,#2c2a28 48%,#4f4c47 84%,#a8a49d 100%)" }}
      >
        {/* Side buttons: action, volume up/down, power */}
        <span className={cn(btn, "top-[17%] -left-[1cqw] h-[5%] rounded-l-[1cqw]")} />
        <span className={cn(btn, "top-[25.5%] -left-[1cqw] h-[9%] rounded-l-[1cqw]")} />
        <span className={cn(btn, "top-[36.5%] -left-[1cqw] h-[9%] rounded-l-[1cqw]")} />
        <span className={cn(btn, "top-[29%] -right-[1cqw] h-[14%] rounded-r-[1cqw]")} />

        <div className="relative h-full rounded-[16.3cqw] bg-black p-[2.7cqw] ring-1 ring-white/10">
          <div className="relative flex h-full flex-col overflow-hidden rounded-[13.6cqw] bg-white">
            {/* Status bar */}
            <div className="relative flex h-[12.5cqw] shrink-0 items-center justify-between px-[8cqw] pt-[1cqw] text-[11px] font-semibold text-slate-900">
              <span>9:41</span>
              <span className="flex items-center gap-[4px]">
                <Wifi className="h-3 w-3" strokeWidth={2.6} />
                <span className="relative ml-px flex h-[10px] w-[20px] items-center rounded-[3px] border border-slate-900/40 p-[1.5px]">
                  <span className="h-full w-[78%] rounded-[1.5px] bg-slate-900" />
                  <span className="absolute -right-[3px] h-[4px] w-[1.5px] rounded-r-sm bg-slate-900/40" />
                </span>
              </span>
            </div>
            {/* Dynamic Island */}
            <span className="absolute top-[2.6cqw] left-1/2 z-30 flex h-[9.4cqw] w-[31cqw] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-[2.6cqw]">
              <span className="h-[3cqw] w-[3cqw] rounded-full bg-[#121826] ring-1 ring-[#24304a]" />
            </span>
            {children}
            <div className="mx-auto mt-[1.5cqw] mb-[2.2cqw] h-[1.5cqw] w-[36%] shrink-0 rounded-full bg-slate-900" />
          </div>
        </div>
        <ScreenFlash n={flash} className="rounded-[17.5cqw]" />
      </div>
    </div>
  );
}

function DeviceCaption({ person, device }: { person: (typeof PEOPLE)[Side]; device: string }) {
  return (
    <p className="mt-5 flex items-center justify-center gap-2 text-[9.5px] font-semibold tracking-[0.16em] whitespace-nowrap text-ink/55 uppercase lg:text-[10px] lg:tracking-[0.22em]">
      <span className="h-px w-5 bg-current opacity-50" />
      {person.first} · {device}
      <span className="h-px w-5 bg-current opacity-50" />
    </p>
  );
}

function Avatar({ person, size = 28 }: { person: (typeof PEOPLE)[Side]; size?: number }) {
  return (
    <span
      className="relative grid shrink-0 place-items-center rounded-full text-[11px] font-bold text-white"
      style={{ width: size, height: size, background: person.color }}
    >
      {person.initial}
      <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" />
    </span>
  );
}

function ChatScreen({
  side,
  compact = false,
  log,
  composer,
  typingFrom,
  toast,
  sendPulse,
}: {
  side: Side;
  compact?: boolean;
  log: Record<number, Status>;
  composer: { side: Side; text: string; file?: Msg["file"] } | null;
  typingFrom: Side | null;
  toast: { side: Side; title: string; text: string; n: number } | null;
  sendPulse: { side: Side; n: number } | null;
}) {
  const peer = PEOPLE[other(side)];
  const peerTyping = typingFrom === other(side);
  const draft = composer?.side === side ? composer : null;
  const visible = SCRIPT.filter((m) => {
    const st = log[m.id];
    if (!st) return false;
    return m.side === side || st !== "sent";
  });

  return (
    <div className="relative flex min-h-0 flex-1 flex-col bg-white font-[family-name:var(--font-poppins)]">
      {/* Header */}
      <div className="flex shrink-0 items-center gap-2.5 border-b border-slate-100 px-3 py-2">
        <Avatar person={peer} size={compact ? 26 : 30} />
        <div className="min-w-0">
          <p className="truncate text-[12px] leading-tight font-semibold text-slate-900">{peer.name}</p>
          <p className={cn("text-[10px] leading-tight", peerTyping ? "font-medium text-[#17607f]" : "text-emerald-600")}>
            {peerTyping ? "typing…" : `Online · ${peer.role}`}
          </p>
        </div>
      </div>

      {/* Incoming notification */}
      <AnimatePresence>
        {toast && toast.side === side ? (
          <motion.div
            key={toast.n}
            initial={{ y: -40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -30, opacity: 0, transition: { duration: 0.25 } }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="absolute inset-x-2 top-1.5 z-10 flex items-center gap-2 rounded-xl bg-[#1f1d1a]/95 px-2.5 py-2 text-white shadow-lg backdrop-blur"
          >
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-white/10">
              <Image src={siteConfig.logo} alt="" width={20} height={20} className="h-3.5 w-3.5" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] leading-tight font-semibold">{toast.title}</span>
              <span className="block truncate text-[10px] leading-tight text-white/70">{toast.text}</span>
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Messages */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden bg-[#f6f7f9] px-3 py-3 [mask-image:linear-gradient(180deg,transparent_0,#000_28px)]">
        <span className="mx-auto mb-auto rounded-full bg-white px-2.5 py-0.5 text-[9.5px] font-medium text-slate-400 shadow-sm">Today</span>
        <AnimatePresence initial={false}>
          {visible.map((m) => {
            const mine = m.side === side;
            const st = log[m.id];
            return (
              <motion.div
                key={m.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                style={{ originX: mine ? 1 : 0, originY: 1 }}
                className={cn(
                  "max-w-[82%] rounded-2xl px-3 py-2 text-[11.5px] leading-snug shadow-sm",
                  mine
                    ? "self-end rounded-br-md bg-gradient-to-br from-[#17607f] to-[#1f7a9e] text-white"
                    : "self-start rounded-bl-md border border-slate-200/80 bg-white text-slate-800",
                )}
              >
                {m.file ? (
                  <span className="flex items-center gap-2">
                    <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg", mine ? "bg-white/15" : "bg-red-50 text-red-500")}>
                      <FileText className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate font-semibold">{m.file.name}</span>
                      <span className={cn("block text-[9.5px]", mine ? "text-white/70" : "text-slate-400")}>PDF · {m.file.size}</span>
                    </span>
                  </span>
                ) : (
                  m.text
                )}
                <span className={cn("mt-0.5 flex items-center justify-end gap-1 text-[9px]", mine ? "text-white/70" : "text-slate-400")}>
                  {timeFor(m.id)}
                  {mine ? (
                    st === "seen" ? (
                      <CheckCheck className="h-3 w-3 text-[#b5def2]" />
                    ) : st === "delivered" ? (
                      <CheckCheck className="h-3 w-3" />
                    ) : (
                      <Check className="h-3 w-3" />
                    )
                  ) : null}
                </span>
              </motion.div>
            );
          })}
          {peerTyping ? (
            <motion.div
              key="typing"
              layout
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.15 } }}
              className="flex items-center gap-1 self-start rounded-2xl rounded-bl-md border border-slate-200/80 bg-white px-3 py-2.5 shadow-sm"
            >
              {[0, 1, 2].map((i) => (
                <span key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Composer */}
      <div className="flex shrink-0 items-center gap-2 border-t border-slate-100 px-2.5 py-2">
        <Paperclip className={cn("h-4 w-4 shrink-0", draft?.file ? "text-[#17607f]" : "text-slate-400")} />
        <div className="flex min-h-[30px] min-w-0 flex-1 items-center rounded-full bg-[#f1f3f6] px-3 text-[11.5px]">
          {draft?.file ? (
            <span className="flex min-w-0 items-center gap-1.5 text-slate-700">
              <FileText className="h-3.5 w-3.5 shrink-0 text-red-500" />
              <span className="truncate">{draft.file.name}</span>
            </span>
          ) : draft?.text ? (
            <span className="truncate text-slate-800">
              {draft.text}
              <span className="ml-px inline-block h-3 w-px translate-y-0.5 animate-pulse bg-slate-800" />
            </span>
          ) : (
            <span className="truncate text-slate-400">Message {peer.first}</span>
          )}
        </div>
        {!compact ? <Smile className="h-4 w-4 shrink-0 text-slate-400" /> : null}
        <motion.span
          key={sendPulse?.side === side ? sendPulse.n : "idle"}
          initial={sendPulse?.side === side ? { scale: 0.7 } : false}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 14 }}
          className={cn(
            "grid h-7 w-7 shrink-0 place-items-center rounded-full text-white transition-colors",
            draft ? "bg-[#17607f]" : "bg-slate-300",
          )}
        >
          <Send className="h-3.5 w-3.5 -translate-x-px translate-y-px" />
        </motion.span>
      </div>
    </div>
  );
}
