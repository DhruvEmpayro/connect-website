"use client";

import { useCallback, useEffect, useRef } from "react";
import { useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { heroScenes } from "@/components/features/detail/hero/heroScenes";
import { HERO_VIEW } from "@/components/features/detail/hero/sceneKit";
import { createFigureRenderer, type FigureRenderer } from "@/components/ui/jumperRenderer";
import type { FeatureDetailSlug } from "@/config/features";
import { cn } from "@/lib/utils";

/** The 3D scene of a feature page's opening. It repeats while it is in view; with reduced motion it is one still picture. */
export function HeroScene({ slug, className }: { slug: FeatureDetailSlug; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<FigureRenderer | null>(null);
  const time = useRef(0);
  const visible = useInView(canvas);
  const reduce = useReducedMotion();
  const scene = heroScenes[slug];

  const draw = useCallback(() => {
    renderer.current?.draw(scene.at(reduce ? scene.still : (time.current / scene.long) % 1));
  }, [reduce, scene]);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const engine = (renderer.current = createFigureRenderer(element, { ...HERO_VIEW, ...scene.view }, 32));
    if (!engine) return;
    const observer = new ResizeObserver(() => {
      const width = Math.round(element.clientWidth * Math.min(2, Math.max(1.5, window.devicePixelRatio)));
      element.width = width;
      element.height = Math.round((width * HERO_VIEW.height) / HERO_VIEW.width);
      draw();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      engine.dispose();
      renderer.current = null;
    };
  }, [draw, scene]);

  useAnimationFrame((_, delta) => {
    if (reduce || !visible) return;
    time.current += Math.min(delta, 50) / 1000;
    draw();
  });

  return <canvas ref={canvas} aria-hidden className={cn("block aspect-[320/256] w-full", className)} />;
}
