import { Icon } from "@iconify/react";
import { AnimatePresence, useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { useLoopClock } from "./CallPreJoinVisual";
import { DialogButton, ModalShell, Toast } from "./MeetingHostDialogs";
import { CreateForm, PageHeader, TodoCard, Toolbar } from "./TodoParts";
import { span } from "./inkPath";

const MAX = 400;
const NOTE = [
  { text: "Send the revised quote to Acme" },
  { text: "Update the pricing sheet", step: true },
  { text: "Attach the final deck", step: true },
  { text: "Email it to Meera for sign-off", step: true },
];
const TOTAL_CHARS = NOTE.reduce((n, l) => n + l.text.length, 0);

const EXISTING = [
  { id: "slides", lines: [{ text: "Prepare all-hands slides" }], reminder: "Fri, 10:00 AM", created: "Yesterday, 4:12 PM" },
  { id: "pr", lines: [{ text: "Review Priya's design PR" }], reminder: "Tomorrow, 11:30 AM", created: "Yesterday, 2:40 PM" },
  { id: "venue", lines: [{ text: "Book the venue for the offsite" }], created: "Dec 18, 9:05 AM" },
  { id: "payroll", lines: [{ text: "Share the Q3 payroll sheet with finance" }], reminder: "Wed, 3:00 PM", created: "Dec 17, 5:20 PM" },
  { id: "laptop", lines: [{ text: "Order two laptops for new joiners" }], created: "Dec 16, 11:45 AM" },
];
const DONE = 2;

/* Milliseconds into the loop: open "New To-do", type a note, create it and watch it land in the list. */
const AT = { hoverNew: 1300, open: 2200, typeFrom: 3000, typeTo: 6600, hoverCreate: 7200, creating: 7900, created: 8700, toastEnd: 10500 };
const CYCLE = 13000;
const STILL = AT.created + 900;

const between = (t, a, b) => t >= a && t < b;

/** The first `n` typed characters of NOTE, kept as lines (a line shows once it has a character). */
function typedLines(n) {
  let left = n;
  return NOTE.map((l) => {
    const text = l.text.slice(0, Math.max(0, left));
    left -= l.text.length;
    return { ...l, text };
  }).filter((l) => l.text);
}

/** The To-dos page of the Connect app: New To-do, the Create dialog, and the new card in the list. */
export function TodosPageVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;

  const created = t >= AT.created;
  const modalOpen = between(t, AT.open, AT.created);
  const count = Math.floor(span(t, AT.typeFrom, AT.typeTo) * TOTAL_CHARS);
  const lines = count >= TOTAL_CHARS ? NOTE : typedLines(count);
  const typing = between(t, AT.typeFrom, AT.hoverCreate);
  const todos = created ? [{ id: "new", lines: NOTE, created: "Today, 4:02 PM" }, ...EXISTING] : EXISTING;
  const total = todos.length + DONE;
  const pct = Math.round((DONE / total) * 100);

  return (
    <div ref={ref} className="relative flex h-full min-h-0 flex-col gap-3 overflow-hidden bg-white p-4">
      <PageHeader hotNew={between(t, AT.hoverNew, AT.open)} />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-md shadow-slate-200/50">
        <Toolbar total={todos.length} pct={pct} bump={created} />
        <div className="grid min-h-0 flex-1 content-start gap-3 overflow-hidden p-4" style={{ gridTemplateColumns: "1fr 1fr" }}>
          {todos.map((todo) => (
            <TodoCard key={todo.id} todo={todo} fresh={todo.id === "new"} />
          ))}
        </div>
      </div>
      <AnimatePresence>
        {modalOpen ? (
          <ModalShell
            key="create"
            title="Create New To-do"
            width={500}
            footer={
              <>
                <DialogButton>Cancel</DialogButton>
                <DialogButton tone="primary" hotNow={between(t, AT.hoverCreate, AT.creating)} busy={t >= AT.creating}>
                  {t >= AT.creating ? (
                    "Creating..."
                  ) : (
                    <>
                      <Icon icon="mdi:plus" className="text-[14px]" />
                      Create To-do
                    </>
                  )}
                </DialogButton>
              </>
            }
          >
            <CreateForm lines={lines} count={count} max={MAX} typing={typing} />
          </ModalShell>
        ) : null}
        {between(t, AT.created, AT.toastEnd) ? <Toast key="toast" text="To-do created" /> : null}
      </AnimatePresence>
    </div>
  );
}
