"use client";

import { Icon } from "@iconify/react";
import { ActionButton } from "./SecurityParts";
import { ScrollingCards, SettingsPage, useSettingsClock } from "./SettingsPage";

/*
 * Settings → Plan & Billing (the plan, more users, autopay, invoices), drawn after Connect-Frontend's
 * ConnectPlanPanel, ConnectBuyUsersCard and ConnectAutopayCard. Without amounts: prices come from the backend only.
 */

const AT = { add: 1200, step: 350, press: 3400, busy: 3900, paid: 5000, toInvoices: 7300, hover: 8700, load: 9200, loaded: 10200 };
const CYCLE = 13500;
const PAID = 25;
const MORE = 5;

const INVOICES = [
  { number: "INV-1042", date: "25 Dec 2026", title: "5 more users", fresh: true },
  { number: "INV-1018", date: "1 Apr 2026", title: "Connect plan, yearly" },
  { number: "INV-0986", date: "1 Apr 2025", title: "Connect plan, yearly" },
];

function Card({ icon, title, subtitle, right = null, children }) {
  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-start justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <div className="flex items-start gap-3">
          <Icon icon={icon} className="mt-0.5 shrink-0 text-[20px] text-[#0078d4]" aria-hidden />
          <div>
            <h3 className="text-[14px] font-semibold text-slate-800">{title}</h3>
            <p className="mt-0.5 text-[12px] text-slate-500">{subtitle}</p>
          </div>
        </div>
        {right}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

function Fact({ label, value, hint }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5">
      <p className="text-[10.5px] font-medium uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-0.5 text-[14px] font-semibold text-slate-900">{value}</p>
      <p className="mt-0.5 text-[11.5px] text-slate-500">{hint}</p>
    </div>
  );
}

function ActivePill() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
      <Icon icon="mdi:check-circle-outline" className="text-[14px]" aria-hidden /> Active
    </span>
  );
}

function BuyUsers({ t }) {
  const count = Math.min(MORE, 1 + Math.max(0, Math.floor((t - AT.add) / AT.step)));
  const adding = t >= AT.add && count < MORE;
  const busy = t >= AT.busy && t < AT.paid;
  return (
    <Card icon="mdi:account-multiple-plus-outline" title="Buy more users" subtitle="Pay for the rest of this period and add them at once.">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="mb-1 text-[10.5px] font-medium uppercase tracking-wide text-slate-500">Users to add</p>
          <div className="inline-flex items-center rounded-md border border-gray-300 text-[14px] text-gray-700">
            <span className="flex h-9 w-9 items-center justify-center">−</span>
            <span className="flex h-9 w-12 items-center justify-center border-x border-gray-300 font-semibold tabular-nums">{count}</span>
            <span className={`flex h-9 w-9 items-center justify-center transition-colors ${adding ? "bg-sky-100 text-[#0078d4]" : ""}`}>+</span>
          </div>
        </div>
        <ActionButton hotNow={t >= AT.press && t < AT.busy} busy={busy} disabled={t >= AT.paid}>
          {busy ? "Opening payment…" : "Pay"}
        </ActionButton>
      </div>
      <p className={`mt-3 flex items-start gap-1.5 rounded-lg px-3 py-2 text-[12px] ${t >= AT.paid ? "bg-emerald-50 text-emerald-900" : "bg-slate-50 text-slate-500"}`}>
        <Icon icon={t >= AT.paid ? "mdi:check-circle-outline" : "mdi:information-outline"} className="mt-px shrink-0 text-[16px]" aria-hidden />
        {t >= AT.paid ? `Payment received. Your company can now have ${PAID + MORE} users.` : `Users ${PAID} → ${PAID + count}`}
      </p>
    </Card>
  );
}

function Invoices({ t }) {
  return (
    <Card icon="mdi:file-document-multiple-outline" title="Invoices" subtitle="Every bill for your Connect plan, upgrades and extra users. Download the GST invoice.">
      <ul className="-my-2 divide-y divide-slate-100">
        {INVOICES.filter((inv) => !inv.fresh || t >= AT.paid).map((inv) => {
          const busy = inv.fresh && t >= AT.load && t < AT.loaded;
          return (
            <li key={inv.number} className="flex items-center gap-4 py-2.5 text-[13px]">
              <span className="w-28 shrink-0">
                <span className="block font-medium text-slate-900">{inv.number}</span>
                <span className="block text-[11.5px] text-slate-500">{inv.date}</span>
              </span>
              <span className="min-w-0 flex-1 truncate text-slate-700">{inv.title}</span>
              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 ring-1 ring-emerald-200">Paid</span>
              <ActionButton tone="outline" hotNow={inv.fresh && t >= AT.hover && t < AT.load} busy={busy}>
                {busy ? null : <Icon icon="mdi:download" className="text-[16px]" aria-hidden />}
                {busy ? "Downloading…" : "Download"}
              </ActionButton>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/** Five users are added and paid for, then the invoice for them is downloaded. */
export function PlanBillingVisual() {
  const [ref, t, reduce] = useSettingsClock(CYCLE, AT.paid + 1000);
  return (
    <SettingsPage pageRef={ref} tab="plan" title="Plan & Billing" subtitle="Your Connect plan, upgrades & invoices" toast={t >= AT.loaded && t < AT.loaded + 1700 ? "Invoice downloaded" : null}>
      <ScrollingCards stage={t >= AT.toInvoices ? 2 : 0} reduce={reduce}>
        <Card icon="mdi:package-variant-closed" title="EMPAYRO Connect" subtitle="Your company's Connect plan" right={<ActivePill />}>
          <div className="grid grid-cols-3 gap-2.5">
            <Fact label="Billing cycle" value="Yearly" hint="Upgrade any time" />
            <Fact label="Valid until" value="31 Mar 2027" hint="96 days left" />
            <Fact label="Users" value={`${PAID} of ${t >= AT.paid ? PAID + MORE : PAID}`} hint={t >= AT.paid ? `${MORE} free places` : "No free places"} />
          </div>
        </Card>
        <div className="grid grid-cols-2 gap-4">
          <BuyUsers t={t} />
          <Card icon="mdi:bank-transfer" title="Autopay (e-mandate)" subtitle="Each bill is paid on its own. You are told before every debit." right={<ActivePill />}>
            <div className="grid grid-cols-2 gap-2.5">
              <Fact label="Pays with" value="UPI" hint="Or bank account, card" />
              <Fact label="Last debit" value="Paid" hint="1 Apr 2026" />
            </div>
          </Card>
        </div>
        <Invoices t={t} />
      </ScrollingCards>
    </SettingsPage>
  );
}
