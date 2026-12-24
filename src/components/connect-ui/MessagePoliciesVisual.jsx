"use client";

import { MessagePoliciesPanel } from "./MessagePoliciesPanel";
import { SaveButton, SettingsPage, useSettingsClock } from "./SettingsPage";

/* Settings → Message Policies: the admin limits direct messages to 4 hours, hides group read receipts and saves. */

const AT = { dirty: 1400, preset: 3000, receipts: 4500, press: 5900, busy: 6400, saved: 7200 };
const CYCLE = 11000;

export function MessagePoliciesVisual() {
  const [ref, t, reduce] = useSettingsClock(CYCLE, AT.saved + 2600);
  const values = {
    limits: { group: { on: true, hours: "24" }, direct: { on: t >= AT.dirty, hours: t >= AT.preset ? "4" : "24" } },
    receipts: { group: t < AT.receipts, direct: true },
  };

  return (
    <SettingsPage
      pageRef={ref}
      tab="policies"
      title="Message Policies"
      subtitle="Edit/delete time limits"
      action={<SaveButton t={t} at={AT} />}
      toast={t >= AT.saved && t < AT.saved + 2000 ? "Message policies updated" : null}
    >
      <div className="min-h-0 flex-1 overflow-hidden px-5 py-4">
        <MessagePoliciesPanel bare values={values} settled reduce={reduce} />
      </div>
    </SettingsPage>
  );
}
