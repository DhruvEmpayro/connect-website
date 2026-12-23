"use client";

import { useEffect, useRef } from "react";
import { FileText, Hash, Phone, ShieldCheck, Video } from "lucide-react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { doorAt, enterAt, lockAt, LOCKS } from "@/components/home/securityLocks";
import { createVault, project, VIEW } from "@/components/home/vaultRenderer";
import { cn } from "@/lib/utils";

/** Corners of the safe, clockwise from the top left. */
const CORNERS = [[-1, 1], [1, 1], [1, -1], [-1, -1]];

/** Start points as shares of the screen, measured from the middle of the vault. */
const ITEMS = [
  { x: -34, y: -12, icon: Hash, text: "client-acme", phone: true },
  { x: 33, y: -16, icon: FileText, text: "Proposal_Final.pdf", phone: true },
  { x: -29, y: 14, icon: Phone, text: "Team call, 24 min", phone: true },
  { x: 30, y: 13, icon: null, text: "Can we ship it on Friday?", phone: true },
  { x: -41, y: 5, icon: null, text: "Sharing the client's new brief", phone: false },
  { x: 41, y: 2, icon: Video, text: "Weekly review", phone: false },
  { x: -24, y: -25, icon: FileText, text: "Q3_Budget.xlsx", phone: false },
];

/** A steel safe, `--d` wide. `progress` runs from open, through closing, to all four locks shut. */
export function SecurityVault({ progress }: { progress: MotionValue<number> }) {
  const safe = useTransform(progress, (p) => lockAt(p, LOCKS.length - 1));
  const shield = useTransform(progress, () => {
    const { x, y } = project(1, 0, 0, 0.31);
    return `translate(calc(${x} * var(--d) - 50%), calc(${y} * var(--d) - 50%))`;
  });

  return (
    <div aria-hidden className="relative h-[var(--d)] w-[var(--d)] shrink-0">
      <motion.div
        className="absolute inset-[2%] rounded-[18%] shadow-[0_0_70px_14px_rgba(16,185,129,0.6)]"
        style={{ opacity: safe }}
      />
      <div className="absolute inset-x-[-4%] -bottom-[11%] h-[12%] rounded-[50%] bg-[#1a2328]/45 blur-xl" />
      <Safe progress={progress} />
      {LOCKS.map(({ title, icon }, i) => (
        <Lamp key={title} icon={icon} index={i} progress={progress} />
      ))}
      <motion.div className="absolute top-1/2 left-1/2 h-[13.5%] w-[13.5%] rounded-full bg-emerald-600" style={{ opacity: safe, transform: shield }}>
        <ShieldCheck className="absolute top-[18%] left-[18%] h-[64%] w-[64%] text-[#fff]" strokeWidth={1.8} />
      </motion.div>
      {ITEMS.map((item, i) => (
        <Item key={item.text} item={item} index={i} progress={progress} />
      ))}
    </div>
  );
}

/** The 3D safe. It is built while the browser is idle and redrawn only when something moves. */
function Safe({ progress }: { progress: MotionValue<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let draw: Awaited<ReturnType<typeof createVault>> = null;
    let frame = 0;
    let gone = false;

    const render = () => {
      const p = progress.get();
      const bars = LOCKS.map((_, i) => lockAt(p, i));
      draw?.({ door: doorAt(p), wheel: bars.reduce((sum, k) => sum - k * 1.6, 0), bars });
    };
    const request = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    };
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      render();
    });
    const build = async () => {
      const ready = await createVault(canvas);
      if (gone) return;
      draw = ready;
      ro.observe(canvas);
    };
    // Early, while the visitor is still at the top of the page. Safari has no idle callback.
    const timer = setTimeout(() => {
      if (window.requestIdleCallback) window.requestIdleCallback(() => !gone && void build(), { timeout: 3000 });
      else void build();
    }, 1500);
    const stop = progress.on("change", request);
    return () => {
      gone = true;
      stop();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      ro.disconnect();
    };
  }, [progress]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
      style={{ width: `${VIEW.width * 100}%`, height: `${VIEW.height * 100}%` }}
    />
  );
}

/** The light on a corner of the safe: it turns green as that lock shuts. */
function Lamp({ icon: Icon, index, progress }: { icon: (typeof LOCKS)[number]["icon"]; index: number; progress: MotionValue<number> }) {
  const on = useTransform(progress, (p) => lockAt(p, index));
  const transform = useTransform(progress, (p) => {
    const [cx, cy] = CORNERS[index];
    const { x, y } = project(doorAt(p), cx * 0.765, cy * 0.765, 0.085);
    const pop = 1 + Math.sin(lockAt(p, index) * Math.PI) * 0.3;
    return `translate(calc(${x} * var(--d) - 50%), calc(${y} * var(--d) - 50%)) scale(${pop})`;
  });

  return (
    <motion.div className="absolute top-1/2 left-1/2 h-[11.5%] w-[11.5%]" style={{ transform }}>
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#3a4d57] to-[#16222a] shadow-[inset_0_2px_5px_rgba(0,0,0,0.6)]" />
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-700 shadow-[0_0_18px_rgba(16,185,129,0.8)]"
        style={{ opacity: on }}
      />
      <Icon className="absolute top-1/4 left-1/4 h-1/2 w-1/2 text-[#fff]" />
    </motion.div>
  );
}

/** A chat, file or call that flies from the edge of the screen into the vault. */
function Item({ item, index, progress }: { item: (typeof ITEMS)[number]; index: number; progress: MotionValue<number> }) {
  const { x, y, icon: Icon, text, phone } = item;
  const transform = useTransform(progress, (p) => {
    const k = enterAt(p, index);
    const lift = Math.sin(k * Math.PI) * -9;
    return `translate(-50%, -50%) translate(${x * (1 - k)}vw, ${y * (1 - k) + lift}svh) rotate(${(x > 0 ? 7 : -7) * (1 - k)}deg) scale(${1 - k * 0.88})`;
  });
  const opacity = useTransform(progress, (p) => 1 - Math.max(0, enterAt(p, index) - 0.85) / 0.15);

  return (
    <motion.div className={cn("absolute top-1/2 left-1/2", !phone && "hidden lg:block")} style={{ transform, opacity }}>
      <div className="flex items-center gap-2 rounded-2xl border border-border bg-white px-3 py-2 text-xs font-semibold whitespace-nowrap text-navy shadow-[var(--shadow-lift)] sm:px-4 sm:py-3 sm:text-sm">
        {Icon ? <Icon className="h-4 w-4 text-orange-500" /> : null}
        {text}
      </div>
    </motion.div>
  );
}
