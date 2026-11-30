import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-border/80 bg-white/90 shadow-[var(--shadow-soft)] backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
