import { Icon } from "@iconify/react";
import { useInView } from "framer-motion";
import { useShown } from "./ConnectBento";
import { useLoopClock } from "./CallPreJoinVisual";
import {
  Bubble,
  Composer,
  DocPreview,
  EncryptionPipe,
  FILE,
  FileCard,
  LockBadge,
  PaneShell,
  ProgressNote,
  Spinner,
  StepChip,
  scramble,
} from "./EncryptedFileParts";
import { span } from "./inkPath";

/* Milliseconds into the loop: attach and send, encrypt on the device, cross the isolated workspace, decrypt on the other side. */
const AT = {
  attach: 500,
  sendHover: 1500,
  send: 1900,
  encryptEnd: 3600,
  flowEnd: 5400,
  arrive: 5400,
  decryptFrom: 6000,
  decryptEnd: 7600,
  preview: 8200,
  seen: 8800,
};
const CYCLE = 11800;
const STILL = AT.preview + 800;
const LEN = Array.from(FILE.name).length;

const stepState = (t, from, to) => (t >= to ? "done" : t >= from ? "active" : "idle");

/** A file sent in Connect: encrypted on the sender's device, stored in the isolated workspace, decrypted only for the person it was sent to. */
export function EncryptedFileVisual() {
  const [ref, show, reduce] = useShown(0.3);
  const onScreen = useInView(ref, { amount: 0.2 });
  const ms = useLoopClock(show && onScreen && !reduce);
  const t = reduce ? STILL : ms % CYCLE;

  const encrypting = t >= AT.send && t < AT.encryptEnd;
  const decrypting = t >= AT.decryptFrom && t < AT.decryptEnd;
  const opened = t >= AT.decryptEnd;
  const done = Math.floor(span(t, AT.decryptFrom, AT.decryptEnd) * LEN);
  const tick = Math.floor(t / 100);

  const sender = (
    <PaneShell name="Rahul Mehta" composer={<Composer hotSend={t >= AT.sendHover && t < AT.send} />}>
      <Bubble mine>Sending the Q3 numbers now</Bubble>
      {t >= AT.attach && t < AT.send ? (
        <div className="rounded-xl border border-dashed border-sky-300 bg-white p-1.5">
          <FileCard name={FILE.name} size={FILE.size} trailing={<Icon icon="mdi:close" className="text-[14px] text-slate-400" />} />
        </div>
      ) : null}
      {t >= AT.send ? (
        <Bubble mine wide>
          <FileCard
            name={FILE.name}
            size={FILE.size}
            trailing={encrypting ? <Spinner /> : <LockBadge />}
            note={
              encrypting ? (
                <ProgressNote pct={span(t, AT.send, AT.encryptEnd)} text="Encrypting on your device…" />
              ) : (
                <p className="mt-1.5 flex items-center gap-1 text-[9.5px] font-medium text-emerald-700">
                  <Icon icon="mdi:shield-check" className="text-[12px]" />
                  Encrypted · only Rahul can open it
                </p>
              )
            }
          />
          <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-white/80">
            2:41 PM
            <Icon icon={t >= AT.arrive ? "mdi:check-all" : "mdi:check"} className={`text-[12px] ${t >= AT.seen ? "text-sky-200" : ""}`} />
          </span>
        </Bubble>
      ) : null}
    </PaneShell>
  );

  const receiver = (
    <PaneShell name="Priya Shah" composer={<Composer hotSend={false} />}>
      <Bubble>Sending the Q3 numbers now</Bubble>
      {t >= AT.arrive ? (
        <Bubble wide>
          <FileCard
            name={opened ? FILE.name : scramble(FILE.name, done, tick)}
            size={FILE.size}
            mono={!opened}
            trailing={opened ? <LockBadge open /> : <Spinner />}
            note={
              opened ? (
                <p className="mt-1.5 flex items-center gap-1 text-[9.5px] font-medium text-sky-700">
                  <Icon icon="mdi:shield-check" className="text-[12px]" />
                  Decrypted with your key
                </p>
              ) : (
                <p className="mt-1.5 flex items-center gap-1 text-[9.5px] font-medium text-amber-600">
                  <Icon icon="mdi:key-variant" className={`text-[12px] ${decrypting ? "animate-pulse" : ""}`} />
                  {decrypting ? "Unlocking with your key…" : "Loading…"}
                </p>
              )
            }
          />
          {t >= AT.preview ? <DocPreview /> : null}
        </Bubble>
      ) : null}
    </PaneShell>
  );

  return (
    <div ref={ref} className="flex h-full min-h-0 flex-col gap-2.5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5">
      <div className="flex shrink-0 items-center justify-center gap-2 text-[10.5px] font-medium text-slate-500">
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-0.5 text-[9.5px] font-semibold text-emerald-300">
          <Icon icon="mdi:shield-lock" className="text-[11px]" />
          AES-256-GCM
        </span>
        <span>Stored in your isolated workspace</span>
      </div>
      <div className="grid min-h-0 flex-1 gap-2" style={{ gridTemplateColumns: "1fr 60px 1fr" }}>
        {sender}
        <EncryptionPipe t={t} flowFrom={AT.encryptEnd} flowTo={AT.flowEnd} />
        {receiver}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <StepChip icon="mdi:lock-outline" text="Encrypted on device" state={stepState(t, AT.send, AT.encryptEnd)} />
        <StepChip icon="mdi:database-lock-outline" text="Isolated storage" state={stepState(t, AT.encryptEnd, AT.arrive)} />
        <StepChip icon="mdi:lock-open-outline" text="Opened only by Rahul" state={stepState(t, AT.decryptFrom, AT.decryptEnd)} />
      </div>
    </div>
  );
}
