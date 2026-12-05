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
    question: "What is EMPAYRO Connect?",
    answer:
      "EMPAYRO Connect is a workplace communication and collaboration platform built for organizations—uniting direct and group messaging, threads, voice and video calls, scheduled meetings, shared files, drafts, tasks, and reminders in one workspace.",
  },
  {
    id: "who-is-it-for",
    category: "General",
    question: "Who is Connect designed for?",
    answer:
      "Connect is built for companies and teams using EMPAYRO who want business conversations, calls, meetings, and shared files inside a company-controlled workspace across web, desktop, and mobile (iOS and Android).",
  },
  {
    id: "dm-groups",
    category: "Messaging",
    question: "Does Connect support direct messages, groups, and polls?",
    answer:
      "Yes. Teams can message one-to-one or in group channels with live online/away status, typing indicators, emoji reactions, @mentions, polls, and organization broadcasts.",
  },
  {
    id: "threads",
    category: "Messaging",
    question: "Can conversations stay organized with threads and scheduling?",
    answer:
      "Yes. Inline message threads keep replies organized, while drafts, scheduled messages, message reminders, and AI chat rephrase (Connect AI) help teams communicate clearly.",
  },
  {
    id: "voice-video",
    category: "Voice & Video",
    question: "Can I start voice or video calls from chat?",
    answer:
      "Yes. 1-to-1 voice calls are included in Connect, while 1-to-1 video calls, screen sharing, and group voice calls are available in Connect Pro and Connect AI. Calls run over LiveKit real-time media rooms with in-call chat and file sharing.",
  },
  {
    id: "group-calls",
    category: "Voice & Video",
    question: "Are multi-user group video calls available?",
    answer:
      "Yes. Group video calls and group meetings are included in Connect AI, supporting multi-participant video sessions, screen sharing, and host controls.",
  },
  {
    id: "schedule-meetings",
    category: "Meetings",
    question: "How does meeting scheduling and guest access work?",
    answer:
      "Connect supports 1-to-1 meetings (Connect Pro+) and group meetings (Connect AI) with in-app scheduling, RSVP tracking, and external guest email invitations verified via one-time passcode (OTP).",
  },
  {
    id: "file-share",
    category: "File Sharing",
    question: "How do teams share and find files?",
    answer:
      "Teams can share documents, images, audio, and video files (Connect Pro+) directly inside conversations. Files are stored securely via AWS S3 and can be previewed in-app or found using search and filters.",
  },
  {
    id: "security-practices",
    category: "Security",
    question: "How does Connect isolate and protect company data?",
    answer:
      "Each organization’s Connect data is stored in an isolated tenant database with tenant-bound authentication. Admins can manage platform access (web, desktop, mobile), message edit/delete windows (0.5–24 hours), read receipts, and view-once media expiry. Mobile Chat Lock (PIN/biometric) is also available on Connect Pro and Connect AI.",
  },
  {
    id: "pricing-placeholders",
    category: "Pricing",
    question: "What plans are available for EMPAYRO Connect?",
    answer:
      "Connect is offered in three tiers—Connect, Connect Pro, and Connect AI—with full feature comparison on the Pricing page. Company owners can also customize plan access in Empayro Business, or contact sales@empayro.com for commercial terms.",
  },
  {
    id: "demo",
    category: "Account & Support",
    question: "How can I request a demo or walkthrough?",
    answer:
      "Use the Contact Us page or email sales@empayro.com with your team details, and our team will schedule a personalized Connect walkthrough.",
  },
  {
    id: "support-contact",
    category: "Account & Support",
    question: "How do I contact the team?",
    answer:
      "You can reach us anytime through the Contact Us form or by emailing sales@empayro.com for product questions, onboarding, or enterprise inquiries.",
  },
];
