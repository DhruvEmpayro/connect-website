import { cn } from "@/lib/utils";

const DIGITS = Array.from({ length: 10 }, (_, d) => d);

/** A price whose digits roll to the next value, like a mileage counter. */
export function RollingPrice({ price, className }: { price: string; className?: string }) {
  const letters = Array.from(price);
  return (
    <span className={cn("inline-flex leading-[1.1] tabular-nums", className)}>
      <span className="sr-only">{price}</span>
      {letters.map((letter, i) =>
        /\d/.test(letter) ? (
          // Counted from the right, so 99 → 100 keeps the last digits in place.
          <span key={letters.length - i} aria-hidden className="h-[1.1em] overflow-hidden">
            <span className="block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]" style={{ transform: `translateY(-${Number(letter) * 10}%)`, transitionDelay: `${i * 60}ms` }}>
              {DIGITS.map((d) => (
                <span key={d} className="block">
                  {d}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={letters.length - i} aria-hidden>
            {letter}
          </span>
        ),
      )}
    </span>
  );
}
