"use client";

import { motion } from "framer-motion";
import { Building2, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, DemoFrame, useLoop } from "./primitives";

/* ── Member permissions table ── */
export function PermissionsDemo() {
  const { ref, step } = useLoop(4, 1300, 2400);
  const cols = ["Create group", "Delete group", "Invite guests", "Manage employees"];
  const rows = [
    { name: "Priya Shah", type: "Employee", base: [true, true, true, true] },
    { name: "Dev Patel", type: "Employee", base: [true, false, false, false] },
    { name: "Rahul (Guest)", type: "Guest", base: [false, false, false, false] },
  ];
  // Animate admin granting Dev permissions one by one
  const devGranted = (c: number) => c === 0 || (c >= 1 && c <= step);
  return (
    <div ref={ref}>
      <DemoFrame title="Member Permissions" bodyClassName="min-h-[260px]">
        <div className="overflow-hidden rounded-xl border border-slate-200 text-[11px]">
          <div className="grid grid-cols-[1.4fr_repeat(4,1fr)] bg-slate-50 px-2.5 py-2 font-semibold text-slate-500">
            <span>Member</span>
            {cols.map((c) => <span key={c} className="text-center leading-tight">{c}</span>)}
          </div>
          {rows.map((r, ri) => (
            <div key={r.name} className={cn("grid grid-cols-[1.4fr_repeat(4,1fr)] items-center border-t border-slate-100 px-2.5 py-2", ri === 1 && "bg-sky-500/10")}>
              <span className="flex min-w-0 items-center gap-1.5">
                <Avatar name={r.name} i={ri + 1} size="sm" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{r.name}</span>
                  <span className="text-[9px] text-slate-400">{r.type}</span>
                </span>
              </span>
              {cols.map((c, ci) => {
                const on = ri === 1 ? devGranted(ci) : r.base[ci];
                return (
                  <span key={c} className="flex justify-center">
                    <motion.span
                      key={`${on}`}
                      initial={{ scale: 0.6 }}
                      animate={{ scale: 1 }}
                      className={cn("inline-flex h-5 w-5 items-center justify-center rounded-md", on ? "bg-emerald-500/20 text-emerald-600" : "bg-slate-50 text-zinc-600")}
                    >
                      {on ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                    </motion.span>
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] text-slate-600">
          <Building2 className="h-3.5 w-3.5 text-[#0078d4]" /> Give access to other group companies · Super Admins reach every company
        </div>
      </DemoFrame>
    </div>
  );
}
