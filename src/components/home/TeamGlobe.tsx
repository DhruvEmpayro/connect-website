"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { Laptop, Monitor, Smartphone } from "lucide-react";
import { createEarth } from "@/components/home/earthRenderer";
import { toVec, turn } from "@/components/home/globe";
import { createMessages } from "@/components/home/globeMessages";
import { Face } from "@/components/home/whyConnectKit";

const TEAM = [
  { name: "Riya", city: "Mumbai", on: "On mobile", icon: Smartphone, at: toVec(19, 73) },
  { name: "Aman", city: "London", on: "On the web", icon: Laptop, at: toVec(51.5, 0) },
  { name: "Neha", city: "New York", on: "On desktop", icon: Monitor, at: toVec(40.7, -74) },
  { name: "Karan", city: "Singapore", on: "On mobile", icon: Smartphone, at: toVec(1.3, 104) },
  { name: "Priya", city: "Tokyo", on: "On the web", icon: Laptop, at: toVec(35.7, 139.7) },
  { name: "Sam", city: "San Francisco", on: "On desktop", icon: Monitor, at: toVec(37.8, -122.4) },
];
const drawMessages = createMessages(
  TEAM.map(({ at }) => at),
  [[0, 1], [0, 3], [0, 4], [1, 2], [2, 5], [3, 4], [5, 4], [1, 3]],
);

const smooth = (v: number) => v * v * (3 - 2 * v);

/**
 * The Earth with messages flying between teammates. It rises from the bottom of the stage and
 * turns with scroll; as `dive` goes 0 → 1 the camera flies into it. Drawn only while on screen.
 */
export function TeamGlobe({ progress, dive }: { progress: MotionValue<number>; dive: MotionValue<number> }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const earthRef = useRef<HTMLCanvasElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const box = boxRef.current;
    const earthCanvas = earthRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!box || !earthCanvas || !canvas || !ctx) return;

    const earth = createEarth(earthCanvas);
    let grain = 1; // Earth pixels per CSS pixel
    let w = 0;
    let h = 0;
    let frame = 0;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const d = smooth(dive.get());
      ctx.clearRect(0, 0, w, h);
      box.style.opacity = String(1 - Math.max(0, d - 0.55) / 0.45);
      if (d >= 1) return;

      const radius = Math.min(w * 0.95, h * 0.58) * (1 + d * 2);
      const cx = w / 2;
      const cy = h * (1 - d * 0.45);
      // Starts over the Atlantic and has India in front by the time the camera dives in.
      const lon = -15 + Math.sin(now / 3500) * 5 + progress.get() * 180;
      const lat = -14 + d * 34;
      const view = turn(lon, lat);

      if (earth) {
        earth.draw(cx * grain, cy * grain, radius * grain, lon, lat, 1 - d * 0.75);
      } else {
        ctx.fillStyle = "#1c4f7a";
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      drawMessages(ctx, { view, cx, cy, radius }, now);

      TEAM.forEach(({ at }, i) => {
        const chip = chipRefs.current[i];
        if (!chip) return;
        const [x, y, z] = view(at);
        chip.style.opacity = String(Math.min(1, Math.max(0, z - 0.08) * 5) * (1 - Math.min(1, d * 2.5)));
        chip.style.transform = `translate(${cx + x * radius}px, ${cy - y * radius}px) translate(-50%, -100%) scale(${0.75 + z * 0.3})`;
      });
    };

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = box.clientWidth;
      h = box.clientHeight;
      // The Earth is worked out pixel by pixel, so its count is capped for modest graphics chips.
      grain = Math.min(dpr, Math.sqrt(1.25e6 / (w * h)));
      earthCanvas.width = w * grain;
      earthCanvas.height = h * grain;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    ro.observe(box);
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    io.observe(box);
    // The photo is fetched shortly before the globe comes into view.
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        loader.disconnect();
        const size = box.clientWidth < 768 ? 2048 : 4096;
        earth?.load(`/images/earth/earth-${size}.webp`).catch(() => {}); // stays a plain blue planet
      },
      { rootMargin: "200% 0px" },
    );
    loader.observe(box);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      loader.disconnect();
    };
  }, [progress, dive]);

  return (
    <div ref={boxRef} aria-hidden className="pointer-events-none absolute inset-0">
      <canvas ref={earthRef} className="absolute inset-0 h-full w-full" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {TEAM.map(({ name, city, on, icon: Icon }, i) => (
        <div
          key={name}
          ref={(el) => {
            chipRefs.current[i] = el;
          }}
          className="absolute top-0 left-0 origin-bottom pb-3 opacity-0"
        >
          <div className="flex items-center gap-2 rounded-2xl border border-border bg-white py-2 pr-3.5 pl-2 whitespace-nowrap shadow-[var(--shadow-lift)]">
            <Face name={name} />
            <div>
              <p className="text-[13px] leading-tight font-semibold text-navy sm:text-sm">
                {name}, {city}
              </p>
              <p className="flex items-center gap-1 text-xs text-muted">
                <Icon className="h-3 w-3" /> {on}
              </p>
            </div>
          </div>
          <span className="absolute bottom-0 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-white bg-emerald-500 shadow" />
        </div>
      ))}
    </div>
  );
}
