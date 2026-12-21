import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { Av } from "./ConnectBento";
import { HostTag } from "./callDrawerParts";

const rowIcon = "text-[13px]";

/** One row of the call's People list. `canRemove` is the host's "Remove from meeting" button. */
function PersonRow({ p, hand, canRemove, removeHot, tight }) {
  const raised = p.raises && hand;
  return (
    <li className={`flex items-center gap-2.5 px-3 ${tight ? "py-1" : "py-2"}`}>
      <Av name={p.name} size="h-8 w-8 text-[12px]" />
      <div className="min-w-0 flex-1">
        <div className="flex min-w-0 items-center gap-1.5">
          <p className="truncate text-[12.5px] font-medium text-white">
            {p.name}
            {p.self ? " (You)" : ""}
          </p>
          {p.host ? <HostTag /> : null}
        </div>
        <p className="truncate text-[10.5px] text-white/50">
          {p.host ? "Meeting host" : p.guest ? "Guest" : "In Connect"}
          {raised ? " · Hand raised" : ""}
        </p>
      </div>
      <div className="flex h-7 shrink-0 items-center gap-0.5">
        {raised ? (
          <span
            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f9ab00] text-zinc-800"
            title="Hand raised"
          >
            <Icon icon="mdi:hand-back-left" className={rowIcon} />
          </span>
        ) : null}
        <span
          className={`flex h-7 w-7 items-center justify-center ${p.self ? "text-white/75" : "text-white/90"}`}
        >
          <Icon
            icon={
              p.self
                ? "material-symbols:videocam-outline-rounded"
                : "material-symbols:videocam-off-outline-rounded"
            }
            className="text-[15px]"
          />
        </span>
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full ${p.muted ? "bg-[#ea4335] text-white" : "text-white/75"}`}
        >
          <Icon
            icon={
              p.muted
                ? "material-symbols:mic-off-outline-rounded"
                : "material-symbols:mic-outline-rounded"
            }
            className={rowIcon}
          />
        </span>
        {canRemove && !p.self ? (
          <span
            title="Remove from meeting"
            className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors duration-200 ${
              removeHot === p.name ? "bg-white/15 text-white" : "text-white/75"
            }`}
          >
            <Icon
              icon="material-symbols:person-cancel-outline-rounded"
              className="text-[16px]"
            />
          </span>
        ) : null}
      </div>
    </li>
  );
}

/** Floating People card of the full-screen call; `children` (e.g. invite requests) sit under the list. */
export function PeopleDrawer({
  people,
  hand = false,
  canRemove = false,
  removeHot = null,
  compact = false,
  children = null,
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex justify-end p-3 pb-[68px]">
      <motion.aside
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 24 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="flex max-h-full w-[300px] flex-col overflow-hidden rounded-3xl border border-[#3c4043] bg-[#292a2d] text-white shadow-[0_8px_40px_rgba(0,0,0,0.55)]"
        style={{ backgroundColor: "#292a2d" }}
        aria-hidden
      >
        <div className="flex shrink-0 items-center gap-1.5 border-b border-[#3c4043] px-3 pb-2.5 pt-3">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/80"
            title="Close people"
          >
            <Icon icon="mdi:close" className="text-[19px]" />
          </span>
          <h3 className="text-[19px] font-normal tracking-tight">People</h3>
        </div>
        {compact ? null : (
          <div className="shrink-0 space-y-2.5 px-3 pb-3 pt-2.5">
            <div className="flex items-center gap-2 rounded-xl border border-[#3c4043] bg-[#1F242C] px-3 py-1.5 text-[11px] text-white/40">
              <Icon icon="mdi:magnify" className="text-[15px]" />
              Search for people
            </div>
            <span className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-1.5 text-[11px] font-bold text-white shadow-sm">
              <Icon icon="mdi:account-plus-outline" className="text-[15px]" />
              Add people
            </span>
          </div>
        )}
        <div
          className={`min-h-0 flex-1 overflow-hidden px-3 pb-3 ${compact ? "pt-3" : ""}`}
        >
          {compact ? null : (
            <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-white/40">
              In the Meeting
            </p>
          )}
          <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#1F242C]">
            <div className="flex items-center justify-between gap-2 px-3 py-2 text-[12.5px]">
              <span className="font-medium">Contributors</span>
              <span className="flex items-center gap-1.5 text-white/60">
                {people.length}
                <Icon icon="mdi:chevron-up" className="text-[18px]" />
              </span>
            </div>
            <ul className="border-t border-white/[0.06]">
              {people.map((p) => (
                <PersonRow
                  key={p.name}
                  p={p}
                  hand={hand}
                  canRemove={canRemove}
                  removeHot={removeHot}
                  tight={compact}
                />
              ))}
            </ul>
          </div>
          {children}
        </div>
      </motion.aside>
    </div>
  );
}
