"use client";

import { useEffect, useRef } from "react";

/** Night sky with a faint Milky Way. Painted once, and again when its size changes. */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const paint = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const [w, h] = [canvas.clientWidth, canvas.clientHeight];
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.scale(dpr, dpr);
      let seed = 7;
      const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const spread = () => (random() + random() + random()) / 1.5 - 1; // -1 to 1, mostly near 0

      // The Milky Way crosses from the left edge down to the lower right.
      const band = (t: number, off: number) => [t * w, h * (0.18 + t * 0.5) + off * h * 0.3];
      for (let i = 0; i < 46; i++) {
        const [x, y] = band(random(), spread() * 0.5);
        const r = h * (0.08 + random() * 0.16);
        const cloud = ctx.createRadialGradient(x, y, 0, x, y, r);
        cloud.addColorStop(0, ["rgba(120,130,190,0.05)", "rgba(170,140,150,0.045)", "rgba(90,120,170,0.05)"][i % 3]);
        cloud.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = cloud;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }

      const count = Math.round((w * h) / 420);
      for (let i = 0; i < count; i++) {
        const [x, y] = i % 5 < 3 ? band(random(), spread()) : [random() * w, random() * h];
        const bright = random() ** 7;
        ctx.globalAlpha = 0.16 + random() * 0.3 + bright * 0.54;
        ctx.fillStyle = ["#fff", "#cfdcff", "#ffe9d2"][i % 3];
        ctx.beginPath();
        ctx.arc(x, y, 0.35 + random() * 0.3 + bright * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const ro = new ResizeObserver(paint);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full bg-[#03050a]" />;
}
