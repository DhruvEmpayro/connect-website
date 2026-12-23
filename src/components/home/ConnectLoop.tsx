"use client";

import { useEffect, useRef } from "react";
import { FileText, MessageCircle, Phone, Search, Video } from "lucide-react";
import type { MotionValue } from "framer-motion";
import { burstAt, clamp, drawAt, liftAt, loopPoint } from "@/components/home/finalCtaTimeline";

const RAINBOW = ["#e8372c", "#f58220", "#fdc323", "#4cb848", "#1fb5c9", "#2f7de1"];
/** An odd number, so two of them never meet at the crossing. */
const RIDERS = [MessageCircle, Phone, Video, FileText, Search];
const STEPS = 160;
/** Ribbon width, as a share of half the loop's width. */
const THICK = 0.15;
const SPARKS = Array.from({ length: 90 }, (_, i) => ({ angle: i * 2.39996, reach: 0.35 + ((i * 37) % 65) / 100, size: 1 + (i % 4) * 0.7 }));

/** The rainbow ∞ of the Connect logo. It bursts out of one point, draws itself, then carries messages, calls and files round. */
export function ConnectLoop({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const riders = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let frame = 0;
    let [w, h, dpr] = [0, 0, 1];
    let blank = false;
    let finished: HTMLCanvasElement | null = null;

    const draw = (now: number) => {
      if (!still) frame = requestAnimationFrame(draw);
      const p = progress.get();
      const [drawn, burst] = [drawAt(p), burstAt(p)];
      if (burst <= 0 && blank) return;
      blank = burst <= 0;

      const time = still ? 0 : now / 1000;
      const size = Math.min(w * 0.37, h * 0.24);
      const [cx, cy] = [w / 2, h * (0.5 - 0.21 * liftAt(p))];
      ctx.clearRect(0, 0, w, h);
      drawBurst(ctx, burst, cx, cy, Math.hypot(w, h) / 2);

      ctx.save();
      ctx.translate(cx, cy);
      if (drawn >= 1) {
        // The finished ribbon is painted once and reused, which keeps the endless ride light.
        finished ??= paintOnce(size, dpr);
        const side = finished.width / dpr;
        ctx.drawImage(finished, -side / 2, -side / 2, side, side);
      } else if (drawn > 0) {
        drawRibbon(ctx, size, drawn, 5);
      }
      if (drawn > 0) drawLights(ctx, size, drawn, time);
      ctx.restore();

      const ride = clamp((drawn - 0.9) / 0.1);
      riders.current.forEach((rider, i) => {
        if (!rider) return;
        const { x, y } = loopPoint((time * 0.055 + i / RIDERS.length + 0.04) % 1);
        rider.style.transform = `translate(${cx + x * size}px, ${cy + y * size}px) translate(-50%, -50%) scale(${ride})`;
      });
    };

    const resize = new ResizeObserver(() => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      [w, h] = [canvas.clientWidth, canvas.clientHeight];
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      finished = null;
      blank = false;
      if (still) draw(0);
    });
    resize.observe(canvas);
    // Nothing is drawn while the section is off screen.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(draw);
    });
    seen.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
    };
  }, [progress, still]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {RIDERS.map((Icon, i) => (
        <span
          key={i}
          ref={(el) => {
            riders.current[i] = el;
          }}
          className="absolute top-0 left-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#fff] text-[#17607f] shadow-[0_6px_18px_rgba(0,0,0,0.45)] sm:h-11 sm:w-11"
          style={{ transform: "scale(0)" }}
        >
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
      ))}
    </div>
  );
}

function trace(ctx: CanvasRenderingContext2D, size: number, from: number, to: number) {
  ctx.beginPath();
  const n = Math.max(1, Math.ceil((to - from) * STEPS));
  for (let i = 0; i <= n; i++) {
    const { x, y } = loopPoint(from + ((to - from) * i) / n);
    ctx.lineTo(x * size, y * size);
  }
}

/** The ribbon around 0,0 up to `drawn`, with a glow built from `glow` soft strokes. */
function drawRibbon(ctx: CanvasRenderingContext2D, size: number, drawn: number, glow: number) {
  const thick = size * THICK;
  const colour = ctx.createLinearGradient(-size, 0, size, 0);
  RAINBOW.forEach((c, i) => colour.addColorStop(i / (RAINBOW.length - 1), c));
  const stroke = (style: string | CanvasGradient, width: number, from: number, to: number) => {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    trace(ctx, size, from, to);
    ctx.stroke();
  };

  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  stroke(colour, thick, 0, drawn);
  if (drawn > 0.56) {
    // The strand that passes on top drops a soft shadow on the ribbon below it.
    ctx.lineCap = "butt";
    ctx.globalCompositeOperation = "source-atop";
    for (let k = 1; k <= 8; k++) stroke("rgba(10,20,25,0.09)", thick * (1 + k * 0.11), 0.45, 0.55);
    ctx.globalCompositeOperation = "source-over";
    stroke(colour, thick, 0.44, 0.56);
    ctx.lineCap = "round";
  }
  ctx.globalCompositeOperation = "destination-over";
  ctx.globalAlpha = 0.32 / glow;
  for (let k = 1; k <= glow; k++) stroke(colour, thick * (1 + (k / glow) * 3.4), 0, drawn);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}

function paintOnce(size: number, dpr: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.ceil(size * 2.8 * dpr);
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.setTransform(dpr, 0, 0, dpr, canvas.width / 2, canvas.height / 2);
    drawRibbon(ctx, size, 1, 24);
  }
  return canvas;
}

/** Three streaks of light running along the ribbon. */
function drawLights(ctx: CanvasRenderingContext2D, size: number, drawn: number, time: number) {
  ctx.lineCap = "butt";
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = size * THICK * 0.22;
  for (let i = 0; i < 3; i++) {
    const head = (time * 0.16 + i / 3) % 1;
    for (let k = 0; k < 10; k++) {
      const t = head - k * 0.008;
      if (t < 0 || t > drawn) continue;
      ctx.globalAlpha = 0.65 * (1 - k / 10);
      trace(ctx, size, t - 0.008, t);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

/** Flash, two shock rings and sparks, thrown out as everything becomes one point. */
function drawBurst(ctx: CanvasRenderingContext2D, k: number, cx: number, cy: number, reach: number) {
  if (k <= 0 || k >= 1) return;
  const out = 1 - (1 - k) ** 3;
  const fade = (1 - k) ** 1.5;

  const flash = ctx.createRadialGradient(cx, cy, 0, cx, cy, reach * 0.5);
  flash.addColorStop(0, `rgba(255,250,235,${fade})`);
  flash.addColorStop(0.25, `rgba(125,200,240,${fade * 0.45})`);
  flash.addColorStop(1, "rgba(125,200,240,0)");
  ctx.fillStyle = flash;
  ctx.fillRect(cx - reach, cy - reach, reach * 2, reach * 2);

  ctx.lineCap = "round";
  ctx.strokeStyle = "#fff";
  for (const ring of [1, 0.6]) {
    ctx.globalAlpha = fade * 0.7 * ring;
    ctx.lineWidth = 1 + 9 * fade * ring;
    ctx.beginPath();
    ctx.arc(cx, cy, out * reach * ring, 0, Math.PI * 2);
    ctx.stroke();
  }
  SPARKS.forEach(({ angle, reach: far, size }, i) => {
    const r = out * reach * far;
    const tail = r * (1 - 0.22 * fade);
    ctx.globalAlpha = fade;
    ctx.strokeStyle = RAINBOW[i % RAINBOW.length];
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * tail, cy + Math.sin(angle) * tail);
    ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
}
