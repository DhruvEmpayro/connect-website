import { E2E_ANSWER, E2E_RELEASED } from "@/config/release";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category: FaqCategory;
};

export type FaqCategory =
  | "General"
  | "Messaging"
  | "Voice & Video"
  | "Meetings"
  | "File Sharing"
  | "Security"
  | "Pricing"
  | "Account & Support";

export const faqCategories: FaqCategory[] = [
  "General",
  "Messaging",
  "Voice & Video",
  "Meetings",
  "File Sharing",
  "Security",
  "Pricing",
  "Account & Support",
];

export const faqItems: FaqItem[] = [
  {
    id: "what-is-connect",
    category: "General",
    question: "What is Empayro Connect?",
    answer:
      "Empayro Connect is a workplace communication and collaboration platform for organizations. It brings together direct and group messaging, threads, voice and video calls, scheduled meetings, shared files, drafts, to-dos, and reminders in one workspace.",
  },
  {
    id: "who-is-it-for",
    category: "General",
    question: "Who is Connect designed for?",
    answer:
      "Connect is for companies and teams that want their conversations, calls, meetings, and files in one workspace the company controls. You can use it on its own or alongside other EMPAYRO products, on the web, Windows, iOS, and Android.",
  },
  {
    id: "dm-groups",
    category: "Messaging",
    question: "Does Connect support direct messages, groups, and polls?",
    answer:
      "Yes. Message people one-to-one or in groups, with live presence, typing indicators, emoji reactions, and @mentions. Groups can also run polls, and broadcast lists send one update privately to up to 100 people.",
  },
  {
    id: "group-permissions",
    category: "Messaging",
    question: "Can we control who posts in a group?",
    answer:
      "Yes. You can make a group host-only, which works well for announcements, or turn off posting for individual members. Group admins can also be given specific rights, such as adding members, editing group info, or creating polls.",
  },
  {
    id: "threads",
    category: "Messaging",
    question: "How does Connect keep busy conversations organized?",
    answer:
      "Threads keep replies together, so the main chat stays easy to follow. Drafts save automatically, and you can schedule messages, set reminders on them, or use Improve with AI to make your wording clearer or more professional.",
  },
  {
    id: "voice-video",
    category: "Voice & Video",
    question: "Can I start voice or video calls from chat?",
    answer:
      "Yes. Start a one-to-one or group call straight from the conversation, then share your screen, chat, and send files without leaving the call.",
  },
  {
    id: "group-calls",
    category: "Voice & Video",
    question: "Does Connect support group video calls?",
    answer:
      "Yes. Group calls and meetings support video, screen sharing, raise hand, reactions, and host controls. Availability depends on your plan.",
  },
  {
    id: "schedule-meetings",
    category: "Meetings",
    question: "How does meeting scheduling and guest access work?",
    answer:
      "Schedule a meeting in Connect, invite teammates, and add outside guests by email. You can track RSVPs, and guests confirm a one-time passcode (OTP) sent to their email before the host lets them in.",
  },
  {
    id: "meeting-limits",
    category: "Meetings",
    question: "How long can a meeting be, and how many people can join?",
    answer:
      "A scheduled meeting can last up to 60 minutes and include up to 100 people. If you booked a shorter slot, the host can add time while the meeting is live. Everyone invited gets a reminder 10 minutes before it starts.",
  },
  {
    id: "file-share",
    category: "File Sharing",
    question: "How do teams share and find files?",
    answer:
      "Share documents, images, audio, and video directly in a conversation — up to 5 files and 1 GB per message. Files are stored securely on AWS S3, open in an in-app preview, and are easy to find with search and filters.",
  },
  ...(E2E_RELEASED
    ? [
        {
          id: "end-to-end-encryption",
          category: "Security" as const,
          question: "Is Connect end-to-end encrypted?",
          answer: E2E_ANSWER,
        },
        {
          id: "chat-backup",
          category: "Security" as const,
          question: "How do I get my encrypted chats back on a new device?",
          answer:
            "Your chat backup is locked with a password or a 64-digit key that only you know. Enter it on the new device to restore your messages. If you forget it and lose all your devices, your messages can't be restored — not even by us.",
        },
      ]
    : []),
  {
    id: "security-practices",
    category: "Security",
    question: "How does Connect isolate and protect company data?",
    answer:
      "Each organization’s data is stored in its own isolated database, and every session is tied to that organization. Admins control which platforms people can use, how long messages can be edited or deleted (from 30 minutes to 24 hours), and read receipts. View-once media expires after 14 days, and Chat Lock on iOS and Android protects chats with a PIN or biometrics.",
  },
  {
    id: "pricing-placeholders",
    category: "Pricing",
    question: "What plans are available for Empayro Connect?",
    answer:
      "The Pricing page lists every current Connect plan with its features and a side-by-side comparison. For a tailored plan or commercial terms, email sales@empayro.com.",
  },
  {
    id: "demo",
    category: "Account & Support",
    question: "How can I request a demo or walkthrough?",
    answer:
      "Use the Contact Us page or email sales@empayro.com with a few details about your team, and we will arrange a personalized walkthrough of Connect.",
  },
  {
    id: "support-contact",
    category: "Account & Support",
    question: "How do I contact the team?",
    answer:
      "Use the Contact Us form or email sales@empayro.com with product questions, onboarding requests, or enterprise enquiries. Super Admins and HR Admins can also raise and track support tickets inside Connect.",
  },
];
