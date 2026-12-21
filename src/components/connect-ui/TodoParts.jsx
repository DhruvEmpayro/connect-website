import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

/* Pieces of Connect's To-dos page, drawn after TodoItem, TodoMeta, TodoActions and TodoModal in Connect-Frontend. */

const CHIP = "inline-flex items-center gap-1 whitespace-nowrap rounded-lg border px-2 py-0.5 text-[10.5px] font-medium shadow-2xs";
const hot = "scale-105 ring-2 ring-[#0078d4]/40";

/** A to-do's description: paragraphs and numbered steps, as the chat editor saves them. */
export function RichLines({ lines, caret = false }) {
  const steps = lines.filter((l) => l.step);
  const first = lines.find((l) => !l.step);
  const mark = <span className="ml-px inline-block h-[15px] w-px translate-y-[3px] animate-pulse bg-slate-700" />;
  const caretInSteps = caret && steps.length > 0;
  return (
    <div className="text-[12.5px] leading-6 text-slate-800">
      {first ? (
        <p>
          {first.text}
          {caret && !caretInSteps ? mark : null}
        </p>
      ) : null}
      {steps.length ? (
        <ol className="pl-5" style={{ listStyleType: "decimal" }}>
          {steps.map((l, i) => (
            <li key={i}>
              {l.text}
              {caretInSteps && i === steps.length - 1 ? mark : null}
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}

const ActionBtn = ({ icon, tone }) => (
  <span className={`inline-flex h-7 w-7 items-center justify-center rounded-lg border shadow-2xs ${tone}`}>
    <Icon icon={icon} className="text-[14px]" />
  </span>
);

export function TodoCard({ todo, fresh = false }) {
  return (
    <motion.article
      layout
      initial={fresh ? { opacity: 0, scale: 0.8, y: -16 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ boxShadow: fresh ? "0 0 0 3px rgba(14,165,233,0.25)" : "0 0 0 0 rgba(14,165,233,0)" }}
      className="flex min-h-[112px] flex-col rounded-2xl border border-amber-300 bg-white p-3.5 text-left transition-shadow duration-700"
    >
      <div
        className="min-h-0 flex-1 overflow-hidden"
        style={{
          maxHeight: "4.5rem",
          ...(todo.lines.length > 3 ? { WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)", maskImage: "linear-gradient(to bottom, #000 55%, transparent 100%)" } : {}),
        }}
      >
        <RichLines lines={todo.lines} />
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          {todo.reminder ? (
            <span className={`${CHIP} border-amber-200 bg-amber-50 text-amber-800`}>
              <Icon icon="mdi:bell-ring-outline" className="text-[12px] text-amber-600" />
              {todo.reminder}
            </span>
          ) : null}
          <span className={`${CHIP} border-slate-200/90 bg-slate-50/90 text-slate-600`}>
            <Icon icon="mdi:calendar-outline" className="text-[12px] text-slate-500" />
            {todo.created}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <ActionBtn icon="mdi:check-bold" tone="border-emerald-200/90 bg-emerald-50/70 text-emerald-600" />
          <ActionBtn icon={todo.reminder ? "mdi:bell-ring-outline" : "mdi:bell-outline"} tone={todo.reminder ? "border-amber-300 bg-amber-50 text-amber-600" : "border-slate-200/80 bg-white text-slate-500"} />
          <ActionBtn icon="mdi:pencil-outline" tone="border-slate-200/80 bg-white text-slate-500" />
          <ActionBtn icon="mdi:trash-can-outline" tone="border-slate-200/80 bg-white text-slate-500" />
        </div>
      </div>
    </motion.article>
  );
}

export function PageHeader({ hotNew }) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 pb-3">
      <div className="min-w-0">
        <h3 className="truncate text-[19px] font-semibold tracking-tight text-slate-900">My To-dos</h3>
        <p className="mt-0.5 truncate text-[11.5px] text-slate-500">Manage your personal action items and daily task checklist.</p>
      </div>
      <span
        className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#0078d4] px-3.5 text-[12px] font-semibold text-white shadow-sm transition-all duration-200 ${hotNew ? hot : ""}`}
      >
        <Icon icon="mdi:plus" className="text-[17px]" />
        New To-do
      </span>
    </div>
  );
}

const ToolBtn = ({ icon, active = false }) => (
  <span className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${active ? "bg-sky-50 text-[#0078d4]" : "text-slate-400"}`}>
    <Icon icon={icon} className="text-[17px]" />
  </span>
);

export function Toolbar({ total, pct, bump }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 border-b border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
      <motion.span
        key={total}
        initial={bump ? { scale: 1.18 } : false}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 12 }}
        className="inline-flex h-8 items-center rounded-lg border border-sky-200 bg-sky-50 px-3 text-[12px] font-bold tabular-nums text-sky-700"
      >
        Total To-dos: {total}
      </motion.span>
      <span className="ml-auto flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-2.5 py-1 shadow-2xs">
        <span className="flex flex-col gap-0.5">
          <span className="flex items-center justify-between gap-2 text-[10px] font-semibold text-slate-600">
            Progress <span className="text-sky-700">{pct}%</span>
          </span>
          <span className="block h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
            <span className="block h-full rounded-full transition-[width] duration-700" style={{ width: `${pct}%`, background: "linear-gradient(to right, #0ea5e9, #10b981)" }} />
          </span>
        </span>
      </span>
      <span className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] font-medium text-slate-600">
        <Icon icon="mdi:filter-variant" className="text-[15px]" />
        Filter by
      </span>
      <span className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5">
        <ToolBtn icon="mdi:view-grid-outline" active />
        <ToolBtn icon="mdi:view-agenda-outline" />
      </span>
      <span className="flex h-8 w-36 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[11.5px] text-slate-400">
        <Icon icon="mdi:magnify" className="text-[15px]" />
        Search to-dos...
      </span>
    </div>
  );
}

/** The "Create New To-do" form: description with a live counter and the chat editor's action row. */
export function CreateForm({ lines, count, max, typing }) {
  return (
    <div className="font-sans">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-[12px] font-semibold text-slate-800">
          Description<span className="ml-0.5 font-bold text-rose-500">*</span>
        </span>
        <span className={`rounded-md px-2 py-0.5 text-[10px] font-semibold tabular-nums ${count ? "bg-slate-100 text-slate-700" : "text-slate-400"}`}>
          {count} / {max}
        </span>
      </div>
      <div
        className={`flex min-h-[176px] flex-col overflow-hidden rounded-xl border shadow-2xs transition-[border-color,box-shadow] duration-200 ${
          typing ? "border-sky-500 ring-2 ring-sky-500/20" : "border-slate-300/90"
        }`}
      >
        <div className="flex-1 px-3.5 py-3">
          {count ? (
            <RichLines lines={lines} caret={typing} />
          ) : (
            <p className="text-[12.5px] leading-6 text-slate-400">Add relevant notes, links, numbered steps, or formatting...</p>
          )}
        </div>
        <div className="flex items-center gap-0.5 border-t border-slate-100 px-1.5 py-1">
          <ToolBtn icon="mdi:format-letter-case" />
          <ToolBtn icon="mdi:emoticon-outline" />
          <ToolBtn icon="mdi:creation" active />
        </div>
      </div>
    </div>
  );
}