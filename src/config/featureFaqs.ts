import type { FeatureDetailSlug } from "@/config/features";
import { E2E_ANSWER, E2E_RELEASED } from "@/config/release";

export type Faq = { question: string; answer: string };

/** Exactly five questions per feature page (the tuple type enforces the count). */
type FiveFaqs = [Faq, Faq, Faq, Faq, Faq];

export const featureFaqs: Record<FeatureDetailSlug, FiveFaqs> = {
  messaging: [
    {
      question: "Can I create private and group conversations?",
      answer:
        "Yes. Message any teammate one-to-one, or create groups for teams, projects, and departments — with typing indicators, presence, and seen receipts in both.",
    },
    {
      question: "Do threads support mentions?",
      answer:
        "Yes. Reply in a thread side panel, @mention people inside it, and follow every thread you're part of from the Threads tab with unread reply badges.",
    },
    {
      question: "Do broadcasts create a group chat?",
      answer:
        "No. A broadcast list delivers your message privately to up to 100 people, and any reply comes back to you one-to-one — nobody sees who else received it.",
    },
    {
      question: "Does Connect support polls and snippets?",
      answer:
        "Yes. Groups can run polls and see who voted, and anyone can share a code or text snippet as a message, with a title and automatic language detection.",
    },
    {
      question: "Are my messages encrypted?",
      answer: E2E_RELEASED
        ? E2E_ANSWER
        : "Messages travel over encrypted connections, and message content is stored encrypted with AES-256-GCM inside your organization's isolated workspace.",
    },
  ],
  "voice-video": [
    {
      question: "Can I share my screen during a direct call?",
      answer:
        "Yes. Share your screen in any call and draw on it to point at exactly what matters. You can let others in the call draw too.",
    },
    {
      question: "Can I check my camera and mic before joining?",
      answer:
        "Yes. The pre-join screen shows a camera preview and lets you pick your camera, microphone, and speaker before you enter the call.",
    },
    {
      question: "Is noise suppression something I need to turn on?",
      answer:
        "No. Noise suppression runs on every call automatically, filtering out keyboards, fans, and background chatter.",
    },
    {
      question: "What happens if I miss a call?",
      answer:
        "You get a missed-call notification, and the call appears in your call history with a one-tap call back.",
    },
    {
      question: "What if my internet drops during a call?",
      answer:
        "A live signal indicator shows connection quality, and if the line drops Connect reconnects automatically — you don't need to rejoin.",
    },
  ],
  "group-calls": [
    {
      question: "Do group calls support reactions?",
      answer:
        "Yes. Participants can send floating reactions and raise a hand to speak without interrupting whoever is talking.",
    },
    {
      question: "Can I start a call straight from a group chat?",
      answer:
        "Yes. Launch a voice or video call from the group's conversation and members receive an incoming call.",
    },
    {
      question: "What can the host control?",
      answer:
        "Hosts approve join requests, remove participants, end the call for everyone, and hand host duties over to someone else.",
    },
    {
      question: "Is there chat inside a group call?",
      answer:
        "Yes. The in-call chat drawer keeps links and notes shared during the call, and a people list shows who is in the call.",
    },
    {
      question: "Can someone present their screen to the group?",
      answer:
        "Yes. Share a screen with the whole call and draw on it while everyone watches. The presenter decides whether others can draw too.",
    },
  ],
  meetings: [
    {
      question: "Can external guests join meetings?",
      answer:
        "Yes. Invite outside guests by email. They verify with a one-time code (OTP) and wait in a lobby until the host admits them.",
    },
    {
      question: "How do I schedule a meeting?",
      answer:
        "Use the three-step wizard — Details, Participants, Review. Add a title, agenda, date, time, and duration (up to 60 minutes), then invite teammates and outside guests — up to 100 people in all. Everyone gets a reminder 10 minutes before the start.",
    },
    {
      question: "Can I see who is attending?",
      answer:
        "Yes. Invitees accept or decline, and every meeting card shows live RSVP counts in both calendar and list views.",
    },
    {
      question: "What if the organizer can't attend?",
      answer:
        "The organizer can transfer the meeting host to a teammate, or edit or cancel the meeting at any time.",
    },
    {
      question: "Can admins control who invites outside guests?",
      answer:
        "Yes. Inviting outside guests by email when scheduling a meeting is a permission admins can turn on or off per member.",
    },
  ],
  "file-sharing": [
    {
      question: "Can I preview files inside Connect?",
      answer:
        "Yes. Open images, videos, and documents in-app without downloading them first.",
    },
    {
      question: "Can I send several files at once?",
      answer:
        "Yes. Drag and drop up to 5 files (1 GB in total) at once; they upload in the background with live progress while you keep chatting.",
    },
    {
      question: "How do I find an old file?",
      answer:
        "Open the Files hub or the chat's Files & links panel, or search with filters such as sender, chat, attachment, and date range.",
    },
    {
      question: "Can I edit an image before sending it?",
      answer:
        "Yes. Crop, rotate, and draw on images in the attachment review screen before you send.",
    },
    {
      question: "Can I download several attachments at once?",
      answer:
        "Yes. When a message has several files, Download all saves them together as a single ZIP.",
    },
  ],
  productivity: [
    {
      question: "Are drafts saved automatically?",
      answer:
        "Yes. Connect saves unfinished messages automatically for every conversation, so nothing you were typing is lost.",
    },
    {
      question: "Can I schedule a message for later?",
      answer:
        "Yes. Schedule any message to send at the right time, then edit it or send it now from the Scheduled tab.",
    },
    {
      question: "Can I remind myself about a specific message?",
      answer:
        "Yes. Use Remind me on any message and Connect brings it back with a notification when it's due.",
    },
    {
      question: "Does Connect have a to-do list?",
      answer:
        "Yes. Keep personal to-dos with due dates, status, and reminders right next to your chats. To follow up on a specific message, use Remind me on that message.",
    },
    {
      question: "Can I archive conversations?",
      answer:
        "Yes. Archive quiet chats, favorite the ones you use daily, and keep important messages handy with pins and saved messages.",
    },
  ],
  settings: [
    {
      question: "Does Do Not Disturb work on my phone too?",
      answer:
        "Yes. Turning on Do Not Disturb pauses push notifications on all of your signed-in devices.",
    },
    {
      question: "Can I set a custom chat wallpaper?",
      answer:
        "Yes. Pick a colour or pattern, or upload your own image, then adjust dimming from 0% (clear) to 80% (high contrast).",
    },
    {
      question: "Can admins limit who creates groups?",
      answer:
        "Yes. Group creation, group deletion, and inviting outside guests can be turned on or off per member.",
    },
    {
      question: "Can we restrict the number of devices per person?",
      answer:
        "Yes. Admins set login limits for browser, desktop app, and mobile, and choose which platforms each member can use.",
    },
    {
      question: "Can sent messages be edited forever?",
      answer:
        "Only if you allow it. Admins set separate edit and delete windows for direct messages and for group chats.",
    },
  ],
};
