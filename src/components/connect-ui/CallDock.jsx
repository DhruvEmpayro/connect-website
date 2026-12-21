import { Icon } from "@iconify/react";

const TONES = {
  on: "bg-[#8ab4f8] text-[#202124]",
  amber: "bg-amber-300 text-amber-900",
  red: "bg-[#ea4335] text-white",
};

/** The call dock: round control buttons ending in Leave call. `tone` highlights a toggled-on control. */
export function CallDock({ items }) {
  return (
    <div className="mt-2 flex items-center justify-center gap-2" aria-hidden>
      {items.map((c) => (
        <span
          key={c.label}
          title={c.label}
          className={`flex h-8 w-8 items-center justify-center rounded-full ${TONES[c.tone] || "bg-[#3c4043] text-white"}`}
        >
          <Icon icon={c.icon} className="text-[16px]" />
        </span>
      ))}
      <span title="Leave call" className="ml-1 flex h-8 w-12 items-center justify-center rounded-full bg-[#ea4335] text-white">
        <Icon icon="mdi:phone-hangup" className="text-[17px]" />
      </span>
    </div>
  );
}
