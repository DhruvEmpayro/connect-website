"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";
import { fieldBase } from "@/components/forms/Field";
import type { Option } from "@/config/contact";
import { cn } from "@/lib/utils";

/** Typed letters within this time are one search ("he" → "Healthcare"). */
const TYPING_PAUSE_MS = 600;

/**
 * Drop-down list. Focus stays on the button, and the arrow keys, Home, End, and typed letters move
 * through the options; Enter, Space, or Tab picks one and Escape closes (WAI-ARIA "select-only combobox").
 */
export function Select({
  id,
  value,
  options,
  placeholder,
  invalid,
  required,
  describedBy,
  onChange,
}: {
  id: string;
  value: string;
  options: Option[];
  placeholder: string;
  invalid?: boolean;
  required?: boolean;
  /** Id of the error message under the field. */
  describedBy?: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const listId = useId();
  const optionId = (i: number) => `${listId}-${i}`;
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  // Keeps the active option in view. Scrolls the list only, never the page.
  useEffect(() => {
    const list = listRef.current;
    const row = list?.children[active] as HTMLElement | undefined;
    if (!open || !list || !row) return;
    if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop;
    else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight;
  }, [open, active]);

  const last = options.length - 1;
  const show = (index = options.findIndex((o) => o.value === value)) => {
    setActive(Math.min(last, Math.max(0, index)));
    setOpen(true);
  };
  const pick = (index: number) => {
    if (options[index]) onChange(options[index].value);
    setOpen(false);
  };

  /** The next option that starts with the typed letters; one letter pressed again goes on to the next match. */
  const search = (key: string) => {
    const now = Date.now();
    const text = (now - typed.current.at < TYPING_PAUSE_MS ? typed.current.text : "") + key.toLowerCase();
    typed.current = { text, at: now };
    const same = [...text].every((letter) => letter === text[0]);
    const query = same ? text[0] : text;
    const from = open ? active + (same ? 1 : 0) : 0;
    const found = options.map((_, i) => (from + i) % options.length).find((i) => options[i].label.toLowerCase().startsWith(query));
    if (found !== undefined) show(found);
    else if (!open) show();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey) return;
    const typing = Date.now() - typed.current.at < TYPING_PAUSE_MS && typed.current.text !== "";
    if (e.key.length === 1 && (e.key !== " " || (open && typing))) search(e.key);
    else if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") show();
      else if (e.key === "Home") show(0);
      else if (e.key === "End") show(last);
      else return;
    } else if (e.key === "ArrowUp" && e.altKey) pick(active);
    else if (e.key === "ArrowDown") setActive((i) => Math.min(last, i + 1));
    else if (e.key === "ArrowUp") setActive((i) => Math.max(0, i - 1));
    else if (e.key === "Home") setActive(0);
    else if (e.key === "End") setActive(last);
    else if (e.key === "Enter" || e.key === " ") pick(active);
    else if (e.key === "Escape") setOpen(false);
    else if (e.key === "Tab") {
      pick(active);
      return; // and let the focus move on
    } else return;
    e.preventDefault();
  };

  return (
    <div ref={ref} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-invalid={Boolean(invalid)}
        aria-required={required}
        aria-describedby={describedBy}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={cn(fieldBase, "flex cursor-pointer items-center justify-between text-left", invalid ? "border-red-400" : "border-border")}
      >
        <span className={cn("truncate", !selected && "text-zinc-500")}>{selected?.label ?? placeholder}</span>
        <ChevronDown aria-hidden className={cn("h-4 w-4 shrink-0 text-zinc-500 transition-transform", open && "rotate-180 text-orange-500")} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            data-lenis-prevent
            // Pressing the list or its scroll bar must not take the focus from the button, which would close it.
            onMouseDown={(e) => e.preventDefault()}
            className="absolute z-30 mt-1.5 max-h-64 w-full overflow-y-auto rounded-xl border border-border bg-white p-1.5 shadow-[0_20px_50px_-15px_rgba(9,9,11,0.25)]"
          >
            {options.map((o, i) => (
              <li
                key={o.value}
                id={optionId(i)}
                role="option"
                aria-selected={o.value === value}
                onClick={() => pick(i)}
                onPointerMove={() => setActive(i)}
                className={cn(
                  "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors",
                  i === active && "bg-orange-50 ring-1 ring-orange-300 ring-inset",
                  o.value === value ? "font-semibold text-orange-700" : "text-zinc-700",
                )}
              >
                {o.label}
                {o.value === value ? <Check aria-hidden className="h-4 w-4" /> : null}
              </li>
            ))}
          </motion.ul>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
