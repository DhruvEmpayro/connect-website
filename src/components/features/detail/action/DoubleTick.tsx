/** Two whole ticks side by side. In the icon set's own double tick the second one is cut short. */
export function DoubleTick({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 24" className={className} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
      <path d="m2 13 5 5L17 7" />
      <path d="m15 13 5 5L30 7" />
    </svg>
  );
}
