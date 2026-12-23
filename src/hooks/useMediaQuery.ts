"use client";

import { useEffect, useLayoutEffect, useState } from "react";

// Layout effect on the client so the real answer is known before the first paint.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** False on the server and during hydration. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useIsoLayoutEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}
