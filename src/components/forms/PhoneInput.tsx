"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Check, ChevronDown, Search } from "lucide-react";
import { fieldBase } from "@/components/forms/Field";
import { COUNTRIES, countryName, cutPhone, dialCode, dropCode, examplePhone, formatPhone, isTooLong, phoneError, readFullNumber, type CountryCode } from "@/lib/phone";
import { cn } from "@/lib/utils";

const count = (text: string) => text.replace(/\D/g, "").length;

const Flag = ({ country }: { country: CountryCode }) => <Icon icon={`circle-flags:${country.toLowerCase()}`} className="h-5 w-5 shrink-0 rounded-full bg-ink/10" aria-hidden />;

/** Phone number with its country code. It takes no more digits than a number has in the chosen country. The number is formatted for the chosen country; a pasted "+44 …" picks the country itself. */
export function PhoneInput({ id, value, country, invalid, required, describedBy, onChange, onBlur }: { id: string; value: string; country: CountryCode; invalid: boolean; required?: boolean; describedBy?: string; onChange: (phone: string, country: CountryCode) => void; onBlur: () => void }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const valid = !!value && !phoneError(value, country);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  const type = (raw: string, atEnd: boolean) => {
    let text = raw.replace(/[^\d\s+()-]/g, "");
    // Indian mobiles never start with 0; people only dial it in front.
    if (country === "IN") text = text.replace(/^[\s()-]*0+/, "");
    const full = readFullNumber(text);
    if (full) return onChange(full.phone, full.country);
    if (count(text) >= count(value) && isTooLong(text, country)) {
      // One more key on a full number does nothing, also in the middle. A pasted text is cut.
      if (isTooLong(`${value}0`, country) && count(text) === count(value) + 1) return;
      text = cutPhone(dropCode(text, country), country);
    }
    // Only while adding at the end: reformatting an edit in the middle would move the cursor.
    onChange(atEnd && text.length > value.length ? formatPhone(text, country) : text, country);
  };

  return (
    <div ref={wrapRef} className="relative">
      <div className={cn(fieldBase, "flex items-center pr-0! pl-0! focus-within:border-orange-500 focus-within:shadow-[0_0_0_4px_rgba(31,29,26,0.15)]", invalid ? "border-red-400" : "border-border")}>
        <button
          ref={buttonRef}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Country code: ${countryName(country)} ${dialCode(country)}`}
          onClick={() => setOpen((o) => !o)}
          className="focus-ring flex h-full shrink-0 cursor-pointer items-center gap-2 rounded-l-xl border-r border-border pr-2.5 pl-3 font-semibold text-navy transition-colors hover:bg-ink/5"
        >
          <Flag country={country} />
          {dialCode(country)}
          <ChevronDown className={cn("h-4 w-4 text-zinc-500 transition-transform", open && "rotate-180")} aria-hidden />
        </button>
        <input
          ref={inputRef}
          id={id}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={32}
          placeholder={examplePhone(country)}
          value={value}
          onChange={(e) => type(e.target.value, e.target.selectionStart === e.target.value.length)}
          onBlur={onBlur}
          aria-invalid={invalid}
          aria-required={required}
          aria-describedby={describedBy}
          className="h-full w-0 min-w-0 flex-1 rounded-r-xl bg-transparent px-3 outline-none placeholder:text-zinc-500"
        />
        <Check className={cn("mr-3 h-4 w-4 shrink-0 text-emerald-600 transition-transform duration-300", valid ? "scale-100" : "scale-0")} strokeWidth={3} aria-hidden />
      </div>
      <AnimatePresence>
        {open ? (
          <CountryList
            country={country}
            onPick={(next) => {
              onChange(value.startsWith("+") ? value : formatPhone(value.replace(/\D/g, ""), next), next);
              setOpen(false);
              inputRef.current?.focus();
            }}
            onClose={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function CountryList({ country, onPick, onClose }: { country: CountryCode; onPick: (country: CountryCode) => void; onClose: () => void }) {
  const uid = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(() => COUNTRIES.findIndex((c) => c.code === country));
  const listRef = useRef<HTMLUListElement>(null);
  const found = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    const digits = q.replace(/^\+/, "");
    const matches = COUNTRIES.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q || c.dial.slice(1).startsWith(digits));
    // The closest first: "India" before "British Indian Ocean Territory", and "+91" or "IN" before longer ones.
    const closeness = (c: (typeof COUNTRIES)[number]) => (c.name.toLowerCase() === q || c.code.toLowerCase() === q || c.dial.slice(1) === digits ? 0 : c.name.toLowerCase().startsWith(q) ? 1 : 2);
    return matches.sort((a, b) => closeness(a) - closeness(b));
  }, [query]);

  // Scrolls the list only, never the page.
  useEffect(() => {
    const list = listRef.current;
    const row = list?.children[active] as HTMLElement | undefined;
    if (!list || !row) return;
    if (row.offsetTop < list.scrollTop || row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = row.offsetTop - list.clientHeight / 2;
  }, [active, found]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown") setActive((a) => Math.min(found.length - 1, a + 1));
    else if (e.key === "ArrowUp") setActive((a) => Math.max(0, a - 1));
    else if (e.key === "Enter" && found[active]) onPick(found[active].code);
    else if (e.key === "Escape") onClose();
    else if (e.key !== "Enter") return;
    e.preventDefault();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.16 }}
      className="absolute inset-x-0 z-30 mt-1.5 rounded-xl border border-border bg-[#fff] p-1.5 shadow-[0_20px_50px_-15px_rgba(9,9,11,0.35)]"
    >
      <label className="relative block">
        <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-zinc-500" aria-hidden />
        <input
          autoFocus
          role="combobox"
          aria-expanded
          aria-controls={`${uid}-list`}
          aria-activedescendant={found[active] ? `${uid}-${found[active].code}` : undefined}
          aria-label="Search country or code"
          placeholder="Search country or code"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          className="h-10 w-full rounded-lg bg-ink/5 pr-3 pl-9 text-base outline-none sm:text-sm"
        />
      </label>
      <ul ref={listRef} id={`${uid}-list`} role="listbox" aria-label="Countries" data-lenis-prevent className="relative mt-1.5 max-h-56 overflow-y-auto">
        {found.map((c, i) => (
          <li
            key={c.code}
            id={`${uid}-${c.code}`}
            role="option"
            aria-selected={c.code === country}
            onClick={() => onPick(c.code)}
            onPointerMove={() => setActive(i)}
            className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm", i === active && "bg-orange-50", c.code === country ? "font-semibold text-orange-700" : "text-zinc-700")}
          >
            <Flag country={c.code} />
            <span className="flex-1 truncate">{c.name}</span>
            <span className="text-muted tabular-nums">{c.dial}</span>
          </li>
        ))}
        {found.length ? null : <li className="px-3 py-4 text-center text-sm text-muted">No country found.</li>}
      </ul>
    </motion.div>
  );
}
