"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { burstAt, clamp, drawAt, liftAt } from "@/components/home/finalCtaTimeline";

/** The logo's own colours, from its red end to its blue end. */
const COLOURS = ["#ea0404", "#ff6600", "#f2d20f", "#3adf1e", "#5cd8fd", "#0d6be0"];
const SPARKS = Array.from({ length: 90 }, (_, i) => ({ angle: i * 2.39996, reach: 0.35 + ((i * 37) % 65) / 100, size: 1 + (i % 4) * 0.7 }));

/*
 * The middle line of the logo's ribbon: red end → left ring → diagonal → right ring → blue end.
 * Units are half the logo's width, with 0,0 in the centre. Both ends run a little past the logo's own.
 */
const RIBBON = "M-.115 -.173L-.148 -.211C-.235 -.312 -.350 -.382 -.489 -.382A.382 .382 0 1 0 -.198 .245L.190 -.238A.382 .382 0 1 1 .489 .382C.330 .382 .255 .300 .157 .188L.122 .147";
/** A little wider than the ribbon, so its edges come from the logo and not from this line. */
const REVEAL = 0.3;
/** The typing dots inside the right ring. */
const DOTS = { x: [0.385, 0.495, 0.605], r: 0.035, colour: "#339edb" };
/** The glow picture is the logo with a quarter of its width added on every side. */
const GLOW = { w: 3, h: 2.023 };

/** The real Connect logo. It bursts out of one point, grows from its middle to both ends, and then "types" with its three dots. */
export function ConnectLoop({ progress, still }: { progress: MotionValue<number>; still: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const layer = document.createElement("canvas");
    const paint = layer.getContext("2d");
    if (!paint) return;

    const ribbon = new Path2D(RIBBON);
    const guide = document.createElementNS("http://www.w3.org/2000/svg", "path");
    guide.setAttribute("d", RIBBON);
    const length = guide.getTotalLength();

    let frame = 0;
    let [w, h, size, dpr] = [0, 0, 0, 1];
    let blank = false;

    /** The logo uncovered up to `drawn`, on its own layer. */
    const uncover = (drawn: number) => {
      const [lw, lh] = [layer.width, layer.height];
      paint.globalCompositeOperation = "source-over";
      paint.setTransform(1, 0, 0, 1, 0, 0);
      paint.clearRect(0, 0, lw, lh);
      paint.setTransform(lw / 2, 0, 0, lw / 2, lw / 2, lh / 2);
      paint.lineWidth = REVEAL;
      // Flat ends: anything longer would uncover bits of the ribbon next to it.
      paint.lineCap = "butt";
      paint.setLineDash(drawn < 1 ? [length * drawn, length * 2] : []);
      paint.lineDashOffset = (-length * (1 - drawn)) / 2;
      paint.stroke(ribbon);
      paint.setTransform(1, 0, 0, 1, 0, 0);
      paint.globalCompositeOperation = "source-in";
      paint.drawImage(mark, 0, 0, lw, lh);
    };

    let uncovered = -1;
    const draw = (now: number) => {
      if (!still) frame = requestAnimationFrame(draw);
      const p = progress.get();
      const [drawn, burst] = [drawAt(p), burstAt(p)];
      if (burst <= 0 && blank) return;
      blank = burst <= 0;

      const time = still ? 0 : now / 1000;
      const [cx, cy] = [w / 2, h * (0.5 - 0.21 * liftAt(p))];
      ctx.clearRect(0, 0, w, h);
      drawBurst(ctx, burst, cx, cy, Math.hypot(w, h) / 2);
      if (!drawn || !mark.complete || !glow.complete || !mark.naturalWidth) return;

      if (drawn !== uncovered) uncover(drawn);
      uncovered = drawn;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(size, size);
      // The glow comes with the finished logo, so it never gives away the part still to be drawn.
      ctx.globalAlpha = clamp((drawn - 0.8) / 0.2) * (0.42 + 0.1 * Math.sin(time * 1.6));
      ctx.drawImage(glow, -GLOW.w / 2, -GLOW.h / 2, GLOW.w, GLOW.h);
      ctx.globalAlpha = 1;
      const tall = layer.height / layer.width;
      ctx.drawImage(layer, -1, -tall, 2, 2 * tall);

      if (drawn < 1) {
        // A bright tip at each growing end.
        const reach = 0.05 + 0.17 * Math.min(1, drawn * 6) * Math.min(1, (1 - drawn) * 8);
        for (const end of [(1 - drawn) / 2, (1 + drawn) / 2]) {
          const { x, y } = guide.getPointAtLength(length * end);
          const tip = ctx.createRadialGradient(x, y, 0, x, y, reach);
          tip.addColorStop(0, "rgba(255,255,255,0.85)");
          tip.addColorStop(1, "rgba(255,255,255,0)");
          ctx.fillStyle = tip;
          ctx.fillRect(x - reach, y - reach, reach * 2, reach * 2);
        }
      } else if (!still) drawShine(time);

      DOTS.x.forEach((x, i) => {
        const pop = clamp((drawn - 0.8 - i * 0.05) / 0.1);
        const hop = Math.max(0, Math.sin(time * 4.2 - i * 0.75)) * 0.045;
        ctx.fillStyle = DOTS.colour;
        ctx.beginPath();
        ctx.arc(x, -hop, DOTS.r * pop, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    };

    /** A soft streak of light gliding from the red end to the blue end. */
    const drawShine = (time: number) => {
      const head = ((time * 0.28) % 1.5) * length;
      ctx.strokeStyle = "#fff";
      ctx.lineCap = "round";
      ctx.lineWidth = 0.05;
      ctx.globalAlpha = 0.1 * Math.max(0, Math.sin(clamp(head / length) * Math.PI));
      for (let k = 1; k <= 5; k++) {
        ctx.setLineDash([k * 0.09, length * 3]);
        ctx.lineDashOffset = k * 0.045 - head;
        ctx.stroke(ribbon);
      }
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    };

    const refresh = () => {
      uncovered = -1;
      blank = false;
      if (still) draw(0);
    };
    const load = (src: string) => {
      const image = new Image();
      image.onload = refresh;
      image.src = src;
      return image;
    };
    const mark = load("/images/connect-mark.webp");
    const glow = load("/images/connect-mark-glow.webp");

    const resize = new ResizeObserver(() => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      [w, h] = [canvas.clientWidth, canvas.clientHeight];
      size = Math.min(w * 0.36, h * 0.215);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layer.width = Math.round(size * 2 * dpr);
      layer.height = Math.round((layer.width * 988) / 1932);
      refresh();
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
      mark.onload = glow.onload = null;
    };
  }, [progress, still]);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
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
    ctx.strokeStyle = COLOURS[i % COLOURS.length];
    ctx.lineWidth = size;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * tail, cy + Math.sin(angle) * tail);
    ctx.lineTo(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r);
    ctx.stroke();
  });
  ctx.globalAlpha = 1;
}
