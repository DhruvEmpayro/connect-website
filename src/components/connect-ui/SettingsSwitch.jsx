"use client";

export function Switch({ on, onToggle, label, delay = 0, reduce, muted = false }) {
  const timing = { transitionDelay: reduce ? "0ms" : `${delay}ms` };
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={!onToggle}
      onClick={onToggle}
      className={`relative block h-[20px] w-[36px] shrink-0 rounded-full outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sky-300 ${
        onToggle ? "cursor-pointer" : "cursor-default"
      } ${on ? (muted ? "bg-[#0078d4]/55" : "bg-[#0078d4]") : "bg-slate-200"}`}
      style={timing}
    >
      <span
        className={`absolute top-[3px] h-[14px] w-[14px] rounded-full bg-white shadow-xs transition-[left] duration-300 ${on ? "left-[19px]" : "left-[3px]"}`}
        style={timing}
      />
    </button>
  );
}
