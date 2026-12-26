"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { legalText } from "./legalText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type LegalSection = {
  id: string;
  title: string;
  /** The section in one plain sentence. */
  short: string;
  content: ReactNode;
};

/** The plain-words line of a section. A marker runs over it when it is reached. */
export function Marked({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <p className="text-lg leading-relaxed font-medium text-navy">
      <motion.span
        className="bg-[linear-gradient(#cfe6f1,#cfe6f1)] bg-no-repeat box-decoration-clone px-1 py-0.5"
        initial={{ backgroundSize: reduce ? "100% 100%" : "0% 100%" }}
        whileInView={{ backgroundSize: "100% 100%" }}
        viewport={{ once: true, margin: "0px 0px -22% 0px" }}
        transition={{ duration: reduce ? 0 : 1.1, ease: [0.5, 0, 0.2, 1] }}
      >
        {children}
      </motion.span>
    </p>
  );
}

export function H3({ children }: { children: ReactNode }) {
  return <h3 className="pt-2 text-base font-semibold text-navy">{children}</h3>;
}

/** A table on wide screens; on phones every row is a small block with its labels. */
export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-[#fff]">
      <table className="block w-full text-left text-sm sm:table">
        <thead className="hidden border-b border-border text-navy sm:table-header-group">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-5 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block divide-y divide-border sm:table-row-group">
          {rows.map(([first, ...rest]) => (
            <tr key={first} className="block space-y-2 px-5 py-4 sm:table-row sm:p-0">
              <td className="block align-top font-semibold break-words text-navy sm:table-cell sm:px-5 sm:py-3.5">{first}</td>
              {rest.map((cell, i) => (
                <td key={head[i + 1]} className="block align-top text-zinc-600 sm:table-cell sm:px-5 sm:py-3.5">
                  <span className="font-medium text-navy sm:hidden">{head[i + 1]}: </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Mailto() {
  return (
    <a href="mailto:sales@empayro.com" className={legalText.link}>
      sales@empayro.com
    </a>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border border-border bg-[#fff] p-5 text-sm leading-relaxed text-zinc-700">{children}</div>;
}
