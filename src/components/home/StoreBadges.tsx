"use client";

import { siteConfig } from "@/config/site";
import { useIsApplePlatform } from "@/hooks/useIsApplePlatform";
import { cn } from "@/lib/utils";

const storeBtnClass =
  "group flex h-[48px] w-full cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-white px-3.5 py-2 max-[374px]:gap-2 max-[374px]:px-2.5 text-navy shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300/80 hover:shadow-[0_14px_30px_-14px_rgba(31,29,26,0.35)] active:translate-y-0 active:scale-[0.98] sm:h-[52px]";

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
        <span className="block text-[9px] font-medium tracking-[0.05em] whitespace-nowrap text-muted uppercase max-[374px]:text-[8px] max-[374px]:tracking-normal sm:text-[10px]">
          {sublabel}
        </span>
        <span className="mt-0.5 block text-[13px] font-semibold tracking-tight text-navy sm:text-[15px]">
          {label}
        </span>
      </span>
    </span>
  );

  const wrapClass = "min-w-[136px] flex-1 sm:w-[186px] sm:flex-none sm:min-w-0";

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

export function StoreBadges() {
  const { stores } = siteConfig;
  const isApple = useIsApplePlatform();

  return (
    <div className="flex flex-wrap items-stretch justify-center gap-2.5 max-[374px]:gap-2 sm:gap-3">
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
    </div>
  );
}
