"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Face, FileChip, full, PEOPLE } from "../../connect/appKit";
import type { BoardProps } from "../../messaging/boardKit";
import { Bubble, Dim } from "../../messaging/screens/chatParts";
import { Box, Btn, DateTile, DayGroup, Field, FormPage, Ic, MeetCard, MeetPage, Modal, Pop, SPRING, Toast, Told, type Meeting } from "./meetParts";
import { Invited, List } from "./planScreens";

const { arjun, priya, neha } = PEOPLE;

const OWNER = "Arjun Nair (You)";
const DEMO: Meeting = { title: "Client demo", time: "2:30 PM", min: 45, host: OWNER, agenda: "See the new build, answer their questions", people: [["Priya Shah", "yes"], ["Neha Patel", "wait"], ["Rahul Mehta", "mail"]] };
const YEAR: Meeting = { title: "Year plan", time: "10:00 AM", min: 60, host: OWNER, agenda: "Goals for next year", people: [["Kabir Khan", "yes"], ["Meera Iyer", "wait"]] };
export const CHANGE_TIMES = [1900, 2300, 2100, 2400, 2500, 2300, 2300, 3300] as const;
/** A meeting gets a new time, then a new host; another one is cancelled. */
export function ChangeScreen({ step }: BoardProps) {
  const handed = step >= 5;
  const gone = step === 7;
  const demo: Meeting = { ...DEMO, time: step >= 3 ? "4:00 PM" : "2:30 PM", host: handed ? "Priya Shah" : OWNER, people: handed ? [["Arjun Nair", "yes", true], ["Neha Patel", "wait"], ["Rahul Mehta", "mail"]] : DEMO.people };
  return (
    <Told guide={["Change the time", "Hand it over", "Or cancel it"]} at={step < 3 ? 0 : step < 5 ? 1 : 2}>
      {step === 1 || step === 2 ? (
        <FormPage edit at={step === 1 ? 0 : 2} foot={step === 1 ? <Btn press>Next <Ic i="mdi:arrow-right" size={19} /></Btn> : <Btn icon="mdi:content-save-outline" press>Save changes</Btn>}>
          <div className="flex gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              {step === 1 ? (
                <>
                  <Box title="About the meeting">
                    <Field label="Title">Client demo</Field>
                    <span className="mt-3 mb-1 block text-[14px] font-medium">Description</span>
                    <span className="block h-[56px] rounded-md border border-gray-300 px-3 py-2 text-[15.5px]">See the new build, answer their questions</span>
                  </Box>
                  <Box title="Date & time">
                    <span className="flex gap-3">
                      <Field label="Date" icon="mdi:calendar-outline">22 Dec 2026</Field>
                      <Field label="Time" icon="mdi:clock-outline" live><Pop on delay={0.4}><b className="text-[#0068b8]">4:00 PM</b></Pop></Field>
                      <Field label="Duration" icon="mdi:timer-outline">45 minutes</Field>
                    </span>
                  </Box>
                </>
              ) : (
                <>
                  <Box className="[background:linear-gradient(135deg,#eef7fe,#fff)]">
                    <span className="flex gap-4">
                      <DateTile big />
                      <span className="leading-snug">
                        <span className="block text-[21px] font-semibold">Client demo</span>
                        <span className="mt-1 flex items-center gap-1.5 text-[15.5px] font-medium"><Ic i="mdi:clock-outline" size={18} className="text-[#0068b8]" /> Tuesday, 22 December 2026 · <b className="text-[#0068b8]">4:00 PM – 4:45 PM</b></span>
                      </span>
                    </span>
                  </Box>
                  <Invited count={3} review />
                </>
              )}
            </div>
            <Box title={step === 1 ? "Preview" : "Ready to save"} className="w-[300px] self-start">
              {(step === 1 ? ["Client demo", "4:00 PM – 4:45 PM", "3 invited · you are the host"] : ["Title added", "22 Dec at 4:00 PM (IST)", "3 people invited"]).map((text) => (
                <span key={text} className="mt-1.5 flex items-center gap-2 text-[15.5px]"><Ic i="mdi:check-circle" size={20} className="text-emerald-600" /> {text}</span>
              ))}
              <span className="mt-3 flex gap-2 rounded-xl bg-gray-50 px-3 py-2 text-[14px] leading-snug text-slate-700"><Ic i="mdi:bell-ring-outline" size={19} className="text-[#0068b8]" /> Everyone invited is told about the change.</span>
            </Box>
          </div>
        </FormPage>
      ) : (
        <MeetPage
          view="Upcoming"
          upcoming={gone ? 1 : 2}
          over={
            <>
              <Toast on={step === 3}>Meeting updated — participants notified</Toast>
              <Toast on={step === 5}>Priya Shah is now the host</Toast>
              <Toast on={gone}>Meeting cancelled</Toast>
              <Modal on={step === 4} title="Hand over meeting" foot={<><Btn kind="line">Cancel</Btn><Btn press={step === 4}>Make host</Btn></>}>
                They become the host of <b>Client demo</b>: they can edit or cancel it and host its call. You stay in the meeting as a participant.
                {[priya, neha].map((who, i) => (
                  <span key={who.name} className={cn("mt-2 flex items-center gap-3 rounded-xl border px-3 py-2", i ? "border-slate-200" : "border-[#0068b8] bg-[#eaf5fe]")}>
                    <Face who={who} size={42} />
                    <span className="flex-1 leading-tight"><b className="block text-[16px] font-semibold text-slate-900">{full(who)}</b><span className="text-[14px]">{i ? "Hasn't answered yet" : "Accepted"}</span></span>
                    <Ic i={i ? "mdi:radiobox-blank" : "mdi:radiobox-marked"} size={24} className={i ? "text-slate-400" : "text-[#0068b8]"} />
                  </span>
                ))}
              </Modal>
              <Modal on={step === 6} title="Cancel meeting?" foot={<><Btn kind="line">Keep meeting</Btn><Btn kind="red" press={step === 6}>Cancel meeting</Btn></>}>
                <span className="block text-[17px]">Are you sure you want to cancel <b>“Year plan”</b>?</span>
                <span className="mt-2 block text-[15px] text-slate-600">All invited members will receive a notification that this meeting has been cancelled. This cannot be undone.</span>
              </Modal>
            </>
          }
        >
          <List filter="All Upcoming">
            <DayGroup day="Tomorrow" count={gone ? 1 : 2}>
              <span className="grid grid-cols-2 items-start gap-4">
                <MeetCard meeting={demo} open foot={handed ? undefined : <><span className="flex-1" /><Btn kind="line" small icon="mdi:pencil-outline" press={step === 0}>Edit</Btn><Btn kind="soft" small icon="mdi:account-switch-outline" press={step === 3}>Hand over</Btn><Btn kind="red" small icon="mdi:close-circle-outline">Cancel</Btn></>}>
                  {handed ? <Waits /> : null}
                </MeetCard>
                <motion.span initial={false} animate={gone ? { opacity: 0, scale: 0.9 } : { opacity: 1, scale: 1 }} transition={{ delay: gone ? 1.5 : 0, duration: 0.4 }}>
                <MeetCard meeting={gone ? { ...YEAR, kind: "cancelled" } : YEAR} open foot={gone ? undefined : <><span className="flex-1" /><Btn kind="line" small icon="mdi:pencil-outline">Edit</Btn><Btn kind="soft" small icon="mdi:account-switch-outline">Hand over</Btn><Btn kind="red" small icon="mdi:close-circle-outline" press={step === 5}>Cancel</Btn></>}>
                  {gone ? <span className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-gray-100 px-3 py-2 text-[14.5px] font-semibold text-gray-700"><Ic i="mdi:calendar-remove-outline" size={19} /> You cancelled this meeting</span> : null}
                </MeetCard>
                </motion.span>
              </span>
            </DayGroup>
          </List>
        </MeetPage>
      )}
    </Told>
  );
}

const Waits = () => (
  <span className="flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-[14.5px] font-medium text-[#0068b8]">
    <Ic i="mdi:account-clock-outline" size={19} /> Waiting for the host to start this meeting
  </span>
);

const HELD: Meeting = { title: "Client demo", kind: "ended", time: "2:31 PM – 3:12 PM", min: 41, host: OWNER, agenda: "See the new build, answer their questions", people: [["Priya Shah", "in"], ["Neha Patel", "in"], ["Rahul Mehta", "in"]] };
export const PAST_TIMES = [1900, 2300, 2300, 3600] as const;
/** A meeting that is over: its real times on the card, and its chat in the drawer. */
export function PastScreen({ step }: BoardProps) {
  const drawer = step >= 2;
  return (
    <Told guide={["Open a past meeting", "See when it really ran", "Read its chat"]} at={Math.min(step, 2)}>
      <MeetPage
        view="Past"
        upcoming={2}
        over={
          <>
            <Dim on={drawer} />
            <motion.div initial={false} animate={{ x: drawer ? 0 : 520 }} transition={SPRING} className="absolute inset-y-0 right-0 z-30 flex w-[480px] flex-col bg-[#fff] shadow-2xl">
              <span className="flex h-[52px] shrink-0 items-center justify-between border-b border-gray-200 px-4 text-[17px] font-semibold text-[#0068b8]">
                Meeting chat <Ic i="mdi:close" size={23} className="text-slate-600" />
              </span>
              <span className="flex shrink-0 items-center gap-3 border-b border-gray-200 bg-gray-50 px-4 py-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e1f0fc] text-[#0068b8]"><Ic i="mdi:video-outline" size={25} /></span>
                <span className="leading-tight">
                  <span className="flex items-center gap-2 text-[16.5px] font-semibold">Client demo <span className="rounded-full bg-gray-200 px-2 text-[13px] text-gray-700">Ended</span></span>
                  <span className="mt-0.5 block text-[14px] text-slate-600">Tue, Dec 22 · 2:30 PM · 45 min · Host: Arjun Nair</span>
                </span>
              </span>
              <div className="flex min-h-0 flex-1 flex-col justify-end gap-3 overflow-hidden bg-slate-50 p-4">
                {drawer ? (
                  <>
                    <Bubble who={neha} time="2:42 PM">Here is the link: <u className="text-[#0068b8]">connect.example/build</u></Bubble>
                    <Bubble who={arjun} me time="2:43 PM">We will make it blue today 👍</Bubble>
                    <Pop on={step === 3} from="below"><Bubble who={priya} time="3:10 PM">My notes from today<FileChip name="Client demo notes.pdf" size="640 KB" /></Bubble></Pop>
                  </>
                ) : null}
              </div>
              <span className="flex h-[54px] shrink-0 items-center justify-between border-t border-gray-200 px-4 text-[14.5px] text-slate-600">
                3 chat messages <Btn kind="line" small>Close</Btn>
              </span>
            </motion.div>
          </>
        }
      >
        <List past filter="All Past">
          <DayGroup day="Yesterday" count={2}>
            <span className="grid grid-cols-2 items-start gap-4">
              <MeetCard zoom={1.04} meeting={HELD} open={step >= 1} press={step === 0} foot={<Btn kind="line" small icon="mdi:message-text-outline" press={step === 1}>Meeting chat</Btn>} />
              <MeetCard zoom={1.04} meeting={{ title: "Design review", kind: "ended", time: "11:01 AM – 11:28 AM", min: 27, host: "Priya Shah" }} />
            </span>
          </DayGroup>
        </List>
      </MeetPage>
    </Told>
  );
}
