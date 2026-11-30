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
      "EMPAYRO Connect is a professional business communication and team collaboration platform that brings messaging, voice and video meetings, file sharing, and workplace productivity tools into one connected workspace.",
  },
  {
    id: "who-is-it-for",
    category: "General",
    question: "Who is Connect designed for?",
    answer:
      "Connect is built for organizations that need reliable workplace messaging, meetings, and collaboration without stitching together disconnected consumer chat tools.",
  },
  {
    id: "dm-groups",
    category: "Messaging",
    question: "Does Connect support direct messages and group channels?",
    answer:
      "Yes. Teams can communicate through one-to-one messaging and group channels with typing indicators and live online/offline status.",
  },
  {
    id: "threads",
    category: "Messaging",
    question: "Can conversations stay organized with threads?",
    answer:
      "Yes. Inline message threads, unread badges, and @mentions help keep topic-based discussions organized.",
  },
  {
    id: "voice-video",
    category: "Voice & Video",
    question: "Can I start voice or video calls from chat?",
    answer:
      "Yes. Direct Voice & Video Connect supports one-to-one audio and video calls with screen sharing, in-call chat, file sharing during calls, and noise suppression.",
  },
  {
    id: "group-calls",
    category: "Voice & Video",
    question: "Are multi-user group calls available?",
    answer:
      "Yes. Group Connect Calls support multi-user sessions, simultaneous screen sharing, live reactions, and participant controls.",
  },
  {
    id: "schedule-meetings",
    category: "Meetings",
    question: "How does meeting scheduling work?",
    answer:
      "Connect includes in-app calendar scheduling, meeting links, RSVP management, and external guest invitations through email.",
  },
  {
    id: "file-share",
    category: "File Sharing",
    question: "How do teams share and find files?",
    answer:
      "Teams can drag and drop files into conversations, preview them in-app, archive shared assets, and search with full-text plus user, date, and media filters.",
  },
  {
    id: "security-practices",
    category: "Security",
    question: "How does Connect approach security?",
    answer:
      "Connect is designed around secure communication practices, access control, authentication, and careful handling of shared files. Specific certifications are only claimed when independently verified.",
  },
  {
    id: "pricing-placeholders",
    category: "Pricing",
    question: "Where can I find current pricing?",
    answer:
      "Plan structure is available on the Pricing page. Exact subscription amounts are configurable placeholders until official commercial packaging is published. Contact sales for current terms.",
  },
  {
    id: "demo",
    category: "Account & Support",
    question: "How can I request a demo?",
    answer:
      "Use the Request a Demo page to share your details and preferred timing. Our team can follow up to schedule a walkthrough.",
  },
  {
    id: "support-contact",
    category: "Account & Support",
    question: "How do I contact the team?",
    answer:
      "Use the Contact Us form for product questions, sales conversations, or general inquiries. Phone numbers and office addresses are published only when officially available.",
  },
];
