"use client";

import { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Pause, Play, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { EASE } from "@/components/motion/tokens";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site";
import { useIsApplePlatform } from "@/hooks/useIsApplePlatform";
import { cn } from "@/lib/utils";

const storeBtnClass =
  "group flex h-[48px] w-full cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-white px-3.5 py-2 text-navy shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300/80 hover:shadow-[0_14px_30px_-14px_rgba(249,115,22,0.35)] active:translate-y-0 active:scale-[0.98] sm:h-[52px]";

function GooglePlayIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path
        d="M3.609 1.814C3.376 2.062 3.24 2.457 3.24 2.977v18.046c0 .52.136.915.37 1.163l.064.062 10.11-10.11v-.276L3.673 1.752l-.064.062z"
        fill="#00A1FF"
      />
      <path
        d="M17.158 15.545l-3.374-3.374v-.276l3.374-3.374.076.044 3.998 2.272c1.141.648 1.141 1.71 0 2.358l-3.998 2.306-.076.044z"
        fill="#FFBD00"
      />
      <path
        d="M13.784 12.171L3.609 22.248c.376.398 1.006.447 1.716.044l11.833-6.721-3.374-3.4z"
        fill="#FF3A44"
      />
      <path
        d="M13.784 11.895l3.374-3.374L5.325 1.799C4.615 1.396 3.985 1.445 3.61 1.843l10.174 10.052z"
        fill="#00F076"
      />
    </svg>
  );
}

function AppleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.7 12.5c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.3-.1-2.6.8-3.3.8-.7 0-1.8-.8-3-.7-1.5.1-2.9.9-3.7 2.2-1.6 2.7-.4 6.8 1.1 9 .8 1.1 1.7 2.3 2.9 2.2 1.2-.1 1.6-.7 3-.7s1.8.7 3 .7 2-.1 2.9-2.3c1.1-1.5 1.5-3 1.5-3.1-.1 0-2.9-1.1-2.9-4.1zM14.2 5.8c.6-.8 1.1-1.9.9-3-.9.1-2 .6-2.6 1.4-.6.7-1.1 1.8-.9 2.9 1 .1 2-.5 2.6-1.3z" />
    </svg>
  );
}

function MicrosoftIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#F25022" d="M1 1h10v10H1z" />
      <path fill="#7FBA00" d="M13 1h10v10H13z" />
      <path fill="#00A4EF" d="M1 13h10v10H1z" />
      <path fill="#FFB900" d="M13 13h10v10H13z" />
    </svg>
  );
}

function StoreBadge({
  href,
  label,
  sublabel,
  icon,
  interactive = true,
  disabledNote,
}: {
  disabledNote?: string;
  href?: string;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  interactive?: boolean;
}) {
  const inner = (
    <span className={storeBtnClass}>
      <span className="flex h-6 w-6 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:h-7 sm:w-7">
        {icon}
      </span>
      <span className="min-w-0 text-left leading-tight">
        <span className="block text-[9px] font-medium tracking-[0.05em] text-muted uppercase sm:text-[10px]">
          {sublabel}
        </span>
        <span className="mt-0.5 block text-[13px] font-semibold tracking-tight text-navy sm:text-[15px]">
          {label}
        </span>
      </span>
    </span>
  );

  const wrapClass = "min-w-[160px] flex-1 sm:w-[186px] sm:flex-none sm:min-w-0";

  if (disabledNote) {
    return (
      <span
        className={cn(wrapClass, "cursor-not-allowed opacity-45 grayscale")}
        aria-disabled="true"
        title={disabledNote}
        aria-label={`${label} — ${disabledNote}`}
      >
        <span className="pointer-events-none block">{inner}</span>
      </span>
    );
  }

  if (interactive && href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} — Empayro Connect`}
        className={wrapClass}
      >
        {inner}
      </a>
    );
  }

  return (
    <span className={wrapClass} role="img" aria-label={label}>
      {inner}
    </span>
  );
}

export function ConnectPlatformVideo() {
  const { stores } = siteConfig;
  const isApple = useIsApplePlatform();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });
  const frameScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const frameY = useTransform(scrollYProgress, [0, 1], [28, 0]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-shell relative overflow-hidden bg-gradient-to-b from-secondary/35 via-white to-white"
    >
      {/* Subtle warm radial background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 45% at 50% 35%, rgba(249,115,22,0.12), transparent 60%)",
        }}
      />

      <Container className="relative z-10">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200/80 bg-orange-50/90 px-3.5 py-1 text-xs font-semibold tracking-[0.14em] text-orange-600 uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Everywhere You Work
          </span>
          <h2 className="heading-display mt-4 text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            Stay Connected with Your Team,{" "}
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
              Wherever You Are
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Chat, call, share screens, and join meetings on the go—with Empayro
            Connect across mobile, desktop, and web in one secure workspace.
          </p>
        </Reveal>

        {/* Store Badges */}
        <Reveal
          delay={0.08}
          className="mt-7 flex flex-wrap items-stretch justify-center gap-2.5 sm:mt-8 sm:gap-3"
        >
          <StoreBadge
            href={stores.googlePlay}
            sublabel="GET IT ON"
            label="Google Play"
            icon={<GooglePlayIcon className="h-5 w-5 sm:h-6 sm:w-6" />}
          />
          <StoreBadge
            href={stores.appStore || undefined}
            interactive={Boolean(stores.appStore)}
            sublabel="Download on the"
            label="App Store"
            icon={<AppleIcon className="h-5 w-5 text-navy sm:h-6 sm:w-6" />}
          />
          <StoreBadge
            href={stores.microsoft}
            sublabel="Get it from"
            label="Microsoft Store"
            disabledNote={isApple ? "Windows only — not available on Mac" : undefined}
            icon={<MicrosoftIcon className="h-5 w-5 sm:h-6 sm:w-6" />}
          />
        </Reveal>

        {/* Scroll-Animated Cinema Video Showcase */}
        <motion.div
          style={reduce ? undefined : { scale: frameScale, y: frameY }}
          className="relative mx-auto mt-8 max-w-6xl sm:mt-10 lg:mt-12"
        >
          {/* Ambient glow behind frame */}
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-orange-500/20 via-amber-400/15 to-transparent blur-3xl"
          />

          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-zinc-950 p-1 shadow-[0_40px_90px_-30px_rgba(9,9,11,0.45)] sm:rounded-[1.75rem] sm:p-1.5">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/70 to-transparent"
            />

            <div className="relative overflow-hidden rounded-xl bg-zinc-900 sm:rounded-[1.45rem]">
              {/* Interactive Play/Pause Control */}
              <motion.button
                type="button"
                onClick={togglePlayback}
                whileHover={reduce ? undefined : { scale: 1.06 }}
                whileTap={reduce ? undefined : { scale: 0.95 }}
                transition={{ duration: 0.18, ease: EASE }}
                aria-label={paused ? "Play demo video" : "Pause demo video"}
                className="absolute right-3 bottom-3 z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-zinc-950/80 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:border-orange-400/60 hover:bg-zinc-900"
              >
                {paused ? (
                  <>
                    <Play className="h-3.5 w-3.5 fill-orange-400 text-orange-400" />
                    Play
                  </>
                ) : (
                  <>
                    <Pause className="h-3.5 w-3.5 text-orange-400" />
                    Pause
                  </>
                )}
              </motion.button>

              <video
                ref={videoRef}
                src="/videos/Connect.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="aspect-video max-h-[640px] w-full object-cover"
                aria-label="Empayro Connect platform demo on mobile and desktop"
              />
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
