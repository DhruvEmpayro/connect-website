import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const LINES = [
  { words: ["Unite", "your", "team."], className: "text-ink" },
  { words: ["One", "connected", "workspace."], className: "mt-1 text-ink/45" },
];

/** Where letter `k` starts, and when it leaves. `.hero-letter` in globals.css flies it home once the splash lifts. */
function flight(k: number) {
  const angle = k * 2.4;
  return {
    "--from": `translate3d(${Math.round(Math.cos(angle) * 420)}px, ${Math.round(Math.sin(angle) * 260)}px, ${((k * 137) % 500) - 100}px) rotateX(${((k * 97) % 360) - 180}deg) rotateY(${((k * 61) % 360) - 180}deg) rotateZ(${((k * 43) % 180) - 90}deg)`,
    animationDelay: `${100 + k * 18}ms`,
  };
}

/** Letters fly in from all around, tumbling, and lock into the headline. */
export function HeroHeadline() {
  const words = LINES.flatMap((line) => line.words);
  const lettersBefore = (word: string) => words.slice(0, words.indexOf(word)).join("").length;
  return (
    <h1 className="heading-display text-4xl leading-[1.08] font-bold sm:text-6xl lg:text-7xl xl:text-[5.5rem] lg:[@media(max-height:740px)]:text-6xl">
      <span className="sr-only">Unite your team. One connected workspace.</span>
      <span aria-hidden className="block">
        {LINES.map(({ words: line, className }) => (
          <span key={line[0]} className={cn("flex flex-wrap justify-center gap-x-[0.28em]", className)}>
            {line.map((word) => (
              <span key={word} className="inline-block whitespace-nowrap">
                {[...word].map((letter, i) => (
                  <span
                    key={i}
                    className="hero-letter"
                    style={
                      {
                        ...flight(lettersBefore(word) + i),
                        // "connected" runs from petrol to sky, letter by letter.
                        color: word === "connected" ? `color-mix(in srgb, #3d93c2 ${i * 12.5}%, #17607f)` : undefined,
                      } as CSSProperties
                    }
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
