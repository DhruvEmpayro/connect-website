"use client";

import { useEffect, useState } from "react";

/** The id of the section being read: the last one whose top has passed `line` px from the top of the screen. */
export function useActiveSection(ids: string, line = 220) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const update = () => {
      const list = ids.split(" ").filter((id) => document.getElementById(id));
      const passed = list.filter((id) => document.getElementById(id)!.getBoundingClientRect().top <= line);
      setActive(passed.at(-1) ?? list[0] ?? "");
    };
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids, line]);
  return active;
}
