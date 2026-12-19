"use client";

import { Icon } from "@iconify/react";

/*
 * Connect's Chrome-style tab strip (Connect-Frontend ChatChromeTabs / ChatChromeTab):
 * the active tab is a white tab whose concave ears merge into the panel below it.
 * Needs a white panel directly underneath. Bar and ear styles live in connectUi.css (.cl-chrome, .cl-ear).
 */
export function ChromeTabStrip({ tabs, value, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="cl-chrome flex shrink-0 items-end gap-0.5 overflow-hidden px-3 pt-2">
      {tabs.map((t, i) => {
        const on = value === t.id;
        const dividerHidden = i === 0 || on || tabs[i - 1].id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={on}
            onClick={() => onChange(t.id)}
            className={`cl-ctab group relative flex h-[42px] min-w-[8.6rem] flex-none cursor-pointer items-center gap-2 rounded-t-xl px-4 pb-0.5 transition-colors duration-150 ${
              on ? "z-[3] bg-white text-[#005a9e] shadow-[0_-2px_8px_rgba(15,23,42,0.04)]" : "text-slate-600 hover:text-[#0076db]"
            }`}
          >
            {dividerHidden ? null : <span className="absolute -left-px bottom-[11px] top-[11px] w-px bg-slate-900/10" aria-hidden />}
            <Icon
              icon={t.icon}
              className={`text-[17px] transition-colors duration-150 ${on ? "text-sky-600" : "text-slate-500 group-hover:text-[#0076db]"}`}
              aria-hidden
            />
            <span className={`whitespace-nowrap text-[13.5px] ${on ? "font-semibold" : "font-medium"}`}>{t.label}</span>
            {on ? (
              <>
                <span className="cl-ear cl-ear-l" aria-hidden />
                <span className="cl-ear cl-ear-r" aria-hidden />
              </>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
