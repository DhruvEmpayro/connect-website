import type { FeatureDetailSlug } from "@/config/features";
import { E2E_ANSWER, E2E_RELEASED } from "@/config/release";

export type Faq = { question: string; answer: string };

/** The questions people ask about each feature. Every page has as many as it needs. */
export const featureFaqs: Record<FeatureDetailSlug, Faq[]> = {
  messaging: [
    {
      question: "Can I create private and group conversations?",
      answer: "Yes. Message any teammate one-to-one, or create a group for a team, project, or department. Both show who is typing, who is online, and who has seen your message.",
    },
    {
      question: "How do threads work?",
      answer: "Reply in a thread and it opens in a side panel, so the main chat stays clear. You can @mention people inside it, and the Threads tab lists every thread you are part of, with badges for new replies.",
    },
    {
      question: "Who can see replies to a broadcast?",
      answer: "Only you. A broadcast reaches up to 100 people as a private message to each of them, so nobody sees who else received it, and every reply comes back to you one-to-one.",
    },
    {
      question: "Can I change or delete a message after sending it?",
      answer: "Yes, within the time your admin allows. Direct chats and groups can have different limits, from 30 minutes to 24 hours, or no limit at all.",
    },
    {
      question: "Can I tidy up a long chat list?",
      answer: "Yes. Archive quiet chats, mark the ones you use daily as favorites, and mute busy groups. Important messages can be pinned in the chat or kept in your Saved tab.",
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
      question: "Do I need to send a link to call someone?",
      answer: "No. Open your chat with them and press Connect. The call rings on their desktop, web, and phone, and stops ringing everywhere once they answer.",
    },
    {
      question: "Can I check my camera and mic first?",
      answer: "Yes. Before the call starts you see your camera and choose your camera, microphone, and speaker. You can also blur your background or use your own image.",
    },
    {
      question: "Can I share my screen in a one-to-one call?",
      answer: "Yes. Share your whole screen or one window and draw on it to point at something. The other person can draw too.",
    },
    {
      question: "Do I have to turn on noise suppression?",
      answer: "No. It runs on every call and filters out keyboards, fans, and background noise.",
    },
    {
      question: "What happens if I miss a call?",
      answer: "You get a missed-call notification, and the call appears in your call history, where you can call back from the list.",
    },
    {
      question: "What if my internet drops during a call?",
      answer: "Connect brings you back into the same call by itself. Signal bars show how good your connection is, so you can see a problem coming.",
    },
  ],
  "group-calls": [
    {
      question: "How do I start a group call?",
      answer: "Open the group and press Connect. Members get the call, and anyone who was busy can still join from the group while it is running.",
    },
    {
      question: "What can the host do?",
      answer: "The host approves people that others invite, removes participants, ends the call for everyone, or hands the host role to someone else.",
    },
    {
      question: "Can I add someone who is not in the group?",
      answer: "Yes. Add teammates from the People panel. When someone other than the host invites a person, the host approves it first.",
    },
    {
      question: "What happens when the host leaves?",
      answer: "The host can hand the role to another person and leave, and the call carries on. Or the host can end the call for everyone.",
    },
    {
      question: "Can everyone draw on a shared screen?",
      answer: "Yes. One person shares at a time, and teammates in the call can draw on that screen.",
    },
    {
      question: "Where does the call chat go afterwards?",
      answer: "It stays in the group's conversation, so links and files shared during the call are easy to find later.",
    },
  ],
  meetings: [
    {
      question: "How do I schedule a meeting?",
      answer: "Three steps: add the details, pick the people, and review. Then Connect sends the invites. A meeting can last up to 60 minutes and include up to 100 people.",
    },
    {
      question: "Can people outside our company join?",
      answer: "Yes. Invite them by email. They confirm a one-time code sent to that address, then wait in the lobby until the host starts the meeting.",
    },
    {
      question: "Can I see who is coming?",
      answer: "Yes. Teammates accept or decline, and the meeting card shows each answer. Everyone who has not declined is reminded 10 minutes before the start.",
    },
    {
      question: "What if we need more time?",
      answer: "In the last five minutes, the host can add time, up to 60 minutes in total.",
    },
    {
      question: "What if the host can't attend?",
      answer: "They can hand the meeting over to a teammate, or edit or cancel it.",
    },
    {
      question: "Can I read the meeting chat later?",
      answer: "Yes. Open the past meeting to read everything that was written in its chat.",
    },
    {
      question: "Can admins control who invites outside guests?",
      answer: "Yes. It is a permission that admins turn on or off for each member.",
    },
  ],
  "file-sharing": [
    {
      question: "How many files can I send at once?",
      answer: "Up to 5 files in one message, 1 GB in total. They upload in the background, so you can keep chatting.",
    },
    {
      question: "Which files can I open without downloading?",
      answer: "Images, video, audio, PDFs, spreadsheets, and Word files open right inside Connect.",
    },
    {
      question: "How do I find an old file?",
      answer: "Look in the Files page or the chat's Files & links tab. You can also search by who sent it, which chat it was in, or the date.",
    },
    {
      question: "Can I edit an image before sending it?",
      answer: "Yes. Crop, rotate, or draw on it in the screen that opens before you send.",
    },
    {
      question: "Can I send a photo that opens only once?",
      answer: "Yes. Send a photo, video, or audio clip as view-once, and it can be opened a single time.",
    },
    {
      question: "Can I download all files in a message together?",
      answer: "Yes. Download all saves them as one ZIP file.",
    },
  ],
  productivity: [
    {
      question: "Can I set a reminder on a message?",
      answer: "Yes. Choose Remind me on any message, set the date and time, and add a note if you like. A notification brings you back to that message.",
    },
    {
      question: "What is the difference between a reminder and a to-do?",
      answer: "A reminder brings something back at a set time, often a message. A to-do is an item on your own list that stays there until you complete it, and it can have a reminder too.",
    },
    {
      question: "Can other people see my to-dos?",
      answer: "No. To-dos and reminders are personal, so only you see yours.",
    },
    {
      question: "Can I schedule a message for later?",
      answer: "Yes. Use the arrow beside Send and pick Tomorrow at 9:00 AM or your own time. Until then you can edit it, send it now, or cancel it in the Scheduled tab.",
    },
    {
      question: "Are drafts saved automatically?",
      answer: "Yes. If you leave a message unfinished, it is waiting in that chat when you come back.",
    },
  ],
  settings: [
    {
      question: "Who can change the company rules?",
      answer: "Super Admins set permissions, message rules, and device limits. Members only see and change their own settings.",
    },
    {
      question: "Can admins decide who creates groups?",
      answer: "Yes. Creating groups, deleting groups, and inviting outside guests can each be turned on or off for every member.",
    },
    {
      question: "Can we limit how many devices a person uses?",
      answer: "Yes. Set a separate limit for browsers, the desktop app, and the phone app, and choose which of them people can use at all.",
    },
    {
      question: "Can people edit sent messages forever?",
      answer: "Only if you allow it. Choose from 30 minutes to 24 hours, or no limit, separately for direct chats and groups.",
    },
    {
      question: "How is sign-in protected?",
      answer: "Your company can require a code from an authenticator app at sign-in. Members can set a 6-digit PIN for the desktop app. They can also see every device they are signed in on and sign out the ones they don't use.",
    },
    {
      question: "Does Do Not Disturb work on my phone too?",
      answer: "Yes. Turn it on once and Connect notifications are paused on all your devices.",
    },
    {
      question: "Can I use my own photo as a chat wallpaper?",
      answer: "Yes. Choose a colour, a pattern, or your own photo, and dim it until the text is easy to read.",
    },
  ],
};
