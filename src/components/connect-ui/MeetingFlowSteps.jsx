"use client";

import { Icon } from "@iconify/react";
import { Av } from "./ConnectBento";
import { Card, Caret, DateTile, FieldBox, InvitedSection } from "./MeetingFlowParts";
import { COMPANY, GUEST, MEETING, typed } from "./meetingFlowData";

/* Step 1: what the meeting is about, and when. A live preview sits on the right. */
export function DetailsStep({ elapsed }) {
  const title = typed(MEETING.title, elapsed, 300);
  const agenda = typed(MEETING.agenda, elapsed, 1700, 22);
  const whenSet = elapsed >= 2800;
  const titleTyping = elapsed >= 300 && title.length < MEETING.title.length;
  const agendaTyping = elapsed >= 1700 && agenda.length < MEETING.agenda.length;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)_250px] items-start gap-4">
      <div className="min-w-0 space-y-3">
        <Card title="About the meeting">
          <FieldBox label="Title" value={title} placeholder="e.g. Product Sync & Architecture" focus={titleTyping} counter={`${title.length}/80`} />
          <div className="mt-3">
            <FieldBox label="Description" value={agenda} placeholder="Optional agenda: topics, links, what to prepare" focus={agendaTyping} tall />
          </div>
        </Card>
        <Card title="Date & time">
          <div className="grid grid-cols-3 gap-3">
            <FieldBox label="Date" icon="mdi:calendar-outline" value={whenSet ? MEETING.date : ""} placeholder="Select date" focus={elapsed >= 2400 && !whenSet} />
            <FieldBox label="Time" icon="mdi:clock-outline" value={whenSet ? MEETING.time : ""} placeholder="Select time" />
            <FieldBox label="Duration" icon="mdi:timer-outline" value={whenSet ? MEETING.duration : ""} placeholder="Duration" />
          </div>
        </Card>
      </div>

      <aside aria-label="Meeting preview" className="rounded-2xl border border-gray-200 bg-white p-4 shadow-2xs">
        <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          <Icon icon="mdi:eye-outline" className="text-[14px]" aria-hidden />
          Preview
        </p>
        <div className="flex items-start gap-3">
          <DateTile filled={whenSet} />
          <div className="min-w-0 flex-1">
            <p className={`break-words text-[14.5px] font-semibold leading-snug ${title ? "text-gray-900" : "text-gray-300"}`}>{title || "Meeting title"}</p>
            <p className="mt-1 text-[12.5px] text-gray-700">{whenSet ? MEETING.range : "Pick a time"}</p>
            {whenSet ? (
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-semibold text-[#0f4c81]">
                <Icon icon="mdi:timer-outline" className="text-[12px]" aria-hidden />
                {MEETING.duration}
              </span>
            ) : null}
          </div>
        </div>
        <div className="mt-3.5 border-t border-gray-100 pt-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">Agenda</p>
          <p className={`mt-1 line-clamp-3 text-[12.5px] leading-snug ${agenda ? "text-gray-700" : "text-gray-300"}`}>{agenda || "No agenda yet"}</p>
        </div>
        <p className="mt-3 flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 text-[12px] text-slate-500">
          <Icon icon="mdi:account-group-outline" className="text-[16px] text-[#0f4c81]" aria-hidden />
          Participants come next
        </p>
      </aside>
    </div>
  );
}

function PersonRow({ person, added }) {
  return (
    <li
      className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 transition-colors duration-300 ${
        added ? "border-[#0f4c81]/40 bg-sky-50/70" : "border-gray-200"
      }`}
    >
      <span className="relative shrink-0">
        <Av name={person.name} size="h-8 w-8 text-[12px]" />
        {added ? (
          <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#0f4c81] text-white ring-2 ring-white">
            <Icon icon="mdi:check" className="text-[11px]" aria-hidden />
          </span>
        ) : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium text-gray-900">{person.name}</span>
        <span className="block truncate text-[11.5px] text-slate-500">{person.sub}</span>
      </span>
      <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${added ? "bg-[#0f4c81] text-white" : "bg-gray-100 text-slate-500"}`}>
        {added ? "Added" : "Add"}
      </span>
    </li>
  );
}

function GuestInput({ value, placeholder, typing }) {
  return (
    <span className={`flex h-9 items-center rounded-lg border bg-white px-2.5 text-[12.5px] ${typing ? "border-[#0078d4] ring-1 ring-[#0078d4]/40" : "border-gray-300"}`}>
      <span className={`truncate ${value ? "text-slate-800" : "text-gray-400"}`}>{value || placeholder}</span>
      {typing ? <Caret /> : null}
    </span>
  );
}

/* Step 2: company members tapped in, an outside guest added by email. */
export function PeopleStep({ elapsed }) {
  const picked = COMPANY.filter((_, i) => (i === 0 ? elapsed >= 700 : i === 1 ? elapsed >= 1300 : false));
  const guestAdded = elapsed >= 2900;
  const first = guestAdded ? "" : typed(GUEST.first, elapsed, 1800, 70);
  const last = guestAdded ? "" : typed(GUEST.last, elapsed, 2100, 70);
  const email = guestAdded ? "" : typed(GUEST.email, elapsed, 2400, 35);
  const guests = guestAdded ? [GUEST] : [];

  return (
    <div className="space-y-3">
      <InvitedSection company={picked} guests={guests} />
      <div className="grid grid-cols-[minmax(0,1fr)_260px] items-start gap-3">
        <Card className="!p-3">
          <div className="mb-2.5 flex items-center gap-2">
            <Icon icon="mdi:account-group-outline" className="text-[18px] text-[#0f4c81]" aria-hidden />
            <h3 className="text-[13.5px] font-semibold text-gray-900">Company members</h3>
            <span className="ml-auto flex rounded-lg bg-gray-100 p-0.5 text-[11.5px] font-semibold">
              <span className="rounded-md bg-white px-2 py-0.5 text-[#0f4c81] shadow-2xs">Everyone</span>
              <span className="px-2 py-0.5 text-slate-500">Selected{picked.length ? ` (${picked.length})` : ""}</span>
            </span>
          </div>
          <ul className="space-y-1.5">
            {COMPANY.map((p) => (
              <PersonRow key={p.name} person={p} added={picked.includes(p)} />
            ))}
          </ul>
        </Card>
        <Card className="!p-3">
          <div className="mb-2.5 flex items-center gap-2">
            <Icon icon="mdi:email-fast-outline" className="text-[18px] text-amber-600" aria-hidden />
            <h3 className="text-[13.5px] font-semibold text-gray-900">Outside guests</h3>
            {guests.length ? <span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">{guests.length}</span> : null}
          </div>
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <GuestInput value={first} placeholder="First name" typing={elapsed >= 1800 && first.length < GUEST.first.length && !guestAdded} />
              <GuestInput value={last} placeholder="Last name" typing={elapsed >= 2100 && last.length < GUEST.last.length && !guestAdded} />
            </div>
            <GuestInput value={email} placeholder="guest@example.com" typing={elapsed >= 2400 && email.length < GUEST.email.length && !guestAdded} />
            <span className="flex h-9 items-center justify-center gap-1 rounded-lg bg-sky-50 text-[12.5px] font-semibold text-[#0f4c81]">
              <Icon icon="mdi:plus" className="text-[16px]" aria-hidden />
              Add guest
            </span>
            <p className="flex items-start gap-1.5 text-[11px] leading-snug text-slate-500">
              <Icon icon="mdi:shield-key-outline" className="mt-px shrink-0 text-[13px]" aria-hidden />
              They get an email with their own link and confirm with a one-time code (OTP).
            </p>
          </div>
          {guests.length ? (
            <div className="mt-2.5 flex items-center gap-2 border-t border-gray-100 pt-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-100 text-[11px] font-bold text-amber-900">A</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-medium text-gray-900">{GUEST.name}</span>
                <span className="block truncate text-[11px] text-slate-500">{GUEST.email}</span>
              </span>
            </div>
          ) : null}
        </Card>
      </div>
    </div>
  );
}

const NEXT = [
  { icon: "mdi:bell-ring-outline", text: "Teammates get an invite and a notification in Connect." },
  { icon: "mdi:email-fast-outline", text: "Guests get an email with their own join link and OTP." },
  { icon: "mdi:calendar-edit", text: "Edit or cancel any time before it starts." },
];

const CHECKS = [
  { at: 300, text: "Title added" },
  { at: 700, text: `${MEETING.date} at ${MEETING.time} (IST)` },
  { at: 1100, text: "3 people invited" },
];

function Change() {
  return (
    <span className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[12px] font-semibold text-[#0f4c81]">
      <Icon icon="mdi:pencil-outline" className="text-[14px]" aria-hidden />
      Change
    </span>
  );
}

/* Step 3: the meeting as everyone will see it, with what happens after Schedule. */
export function ReviewStep({ elapsed }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_250px] items-start gap-4">
      <div className="min-w-0 space-y-3">
        <section className="rounded-2xl border border-gray-200 bg-gradient-to-br from-sky-50/70 to-white p-4">
          <div className="flex gap-4">
            <DateTile big />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[17px] font-semibold leading-tight text-gray-900">{MEETING.title}</h3>
                <Change />
              </div>
              <p className="mt-2 flex items-start gap-1.5 text-[13px] font-medium text-gray-700">
                <Icon icon="mdi:clock-outline" className="mt-0.5 shrink-0 text-[16px] text-[#0f4c81]" aria-hidden />
                <span>
                  {MEETING.longDate} · {MEETING.range}
                </span>
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-[12px] text-slate-500">
                <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0f4c81] ring-1 ring-[#0f4c81]/15">{MEETING.duration}</span>
                Asia/Kolkata (IST)
              </p>
            </div>
          </div>
        </section>
        <Card title="Agenda" action={<Change />}>
          <p className="text-[13px] text-gray-800">{MEETING.agenda}</p>
        </Card>
        <InvitedSection company={COMPANY.slice(0, 2)} guests={[GUEST]} readOnly action={<Change />} />
      </div>

      <aside className="space-y-3">
        <Card title="Ready to send">
          <ul className="space-y-2">
            {CHECKS.map((c) => (
              <li key={c.text} className="flex items-center gap-2 text-[13px]">
                <Icon
                  icon={elapsed >= c.at ? "mdi:check-circle" : "mdi:circle-outline"}
                  className={`shrink-0 text-[18px] transition-colors duration-300 ${elapsed >= c.at ? "text-emerald-600" : "text-gray-300"}`}
                  aria-hidden
                />
                <span className="text-gray-800">{c.text}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card title="What happens next">
          <ol className="space-y-2.5">
            {NEXT.map((n) => (
              <li key={n.text} className="flex items-start gap-2 text-[12px] leading-snug text-gray-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#0f4c81]">
                  <Icon icon={n.icon} className="text-[13px]" aria-hidden />
                </span>
                <span className="pt-0.5">{n.text}</span>
              </li>
            ))}
          </ol>
        </Card>
      </aside>
    </div>
  );
}
