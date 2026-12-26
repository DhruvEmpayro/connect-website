import { CHAT_RETENTION_RELEASED, E2E_ANSWER, E2E_RELEASED } from "@/config/release";

export type FaqItem = { id: string; question: string; answer: string };
export type FaqTopic = { id: string; title: string; items: FaqItem[] };

/**
 * The FAQ page. Answers are checked against the Connect apps and backend; prices stay on the
 * Pricing page, which reads them live.
 */
export const faqTopics: FaqTopic[] = [
  {
    id: "getting-started",
    title: "Getting started",
    items: [
      {
        id: "what-is-connect",
        question: "What is Empayro Connect?",
        answer: "It is one app for your company’s chats, calls, meetings, and files. Your team talks in private or group chats, starts a call from the same chat, and finds every file later, without using personal messaging apps.",
      },
      {
        id: "who-is-it-for",
        question: "Who is Connect for?",
        answer: "Companies and teams that want work conversations in a place the company controls. Everyone joins with a company account, so it is not meant for personal use.",
      },
      {
        id: "how-to-start",
        question: "How do we start using Connect?",
        answer: "Contact us and choose a plan. We set up your company’s workspace, your administrator adds the team, and each person signs in on the web, desktop, or phone.",
      },
      {
        id: "add-team",
        question: "How do I add my team?",
        answer: "Your administrator can add people one by one, or fill in an Excel template and invite many people together. Connect checks the file first and shows any mistakes before invites go out.",
      },
      {
        id: "need-empayro",
        question: "Do we need other EMPAYRO products to use Connect?",
        answer: "No. Connect works on its own. If your company also uses EMPAYRO for HR and payroll, one sign-in opens both.",
      },
    ],
  },
  {
    id: "messaging",
    title: "Messaging",
    items: [
      {
        id: "dm-groups",
        question: "What can I do in a chat?",
        answer: "Message one person or a group, react with emoji, @mention people, and send voice notes, files, and code snippets. You can see who is online, who is typing, and who has seen your message.",
      },
      {
        id: "threads",
        question: "How do we keep a busy group easy to follow?",
        answer: "Reply in a thread. The replies open in a side panel, so the main chat stays clear, and the Threads tab lists every thread you are part of.",
      },
      {
        id: "edit-delete",
        question: "Can I edit or delete a message I sent?",
        answer: "Yes, within the time your administrator allows. The limit can be from 30 minutes to 24 hours, or there can be no limit. Private chats and groups can have different rules.",
      },
      {
        id: "polls",
        question: "Can we run a poll?",
        answer: "Yes, in any group. Write a question, add the choices, and people vote in the chat.",
      },
      {
        id: "broadcast",
        question: "How do I send one update to many people?",
        answer: "Use a broadcast list. Up to 100 people get your update as a private message. They cannot see who else received it, and their replies come only to you.",
      },
      {
        id: "group-permissions",
        question: "Can we control who posts in a group?",
        answer: "Yes. You can let only hosts post, which suits announcements, or stop one member from posting. Group admins can be given their own rights, such as adding people or creating polls.",
      },
      {
        id: "improve-ai",
        question: "What does Improve with AI do?",
        answer: "It rewrites your message to be clearer or more professional before you send it. It works only when you choose it, and it is part of the plan with AI.",
      },
    ],
  },
  {
    id: "calls",
    title: "Voice and video calls",
    items: [
      {
        id: "voice-video",
        question: "How do I start a call?",
        answer: "Open the chat or group and press Connect. The call rings on the other person’s web, desktop, and phone app. You do not need to send a link.",
      },
      {
        id: "screen-share",
        question: "Can I share my screen?",
        answer: "Yes. Share your whole screen or one window, draw on it, and let others draw too if you want. Screen sharing depends on your plan.",
      },
      {
        id: "call-quality",
        question: "What if my place is noisy or my internet drops?",
        answer: "Connect filters out background noise such as keyboards and fans. If your internet drops, it brings you back into the same call.",
      },
      {
        id: "missed-call",
        question: "What happens if I miss a call?",
        answer: "You get a notification, and the call appears in your call history. You can call back from there.",
      },
      {
        id: "recording",
        question: "Does Connect record calls?",
        answer: "No. Connect does not record your calls or meetings. Messages and files shared during a call stay in the chat.",
      },
    ],
  },
  {
    id: "meetings",
    title: "Meetings",
    items: [
      {
        id: "schedule-meetings",
        question: "How do I schedule a meeting?",
        answer: "Add the details, choose the people, and review. Connect sends the invites, shows who accepted or declined, and reminds everyone 10 minutes before the start.",
      },
      {
        id: "meeting-limits",
        question: "How long can a meeting be, and how many people can join?",
        answer: "A scheduled meeting can last up to 60 minutes with up to 100 people, including the host and outside guests. If you booked less than 60 minutes, the host can add time during the meeting.",
      },
      {
        id: "guests",
        question: "Can clients or people outside our company join?",
        answer: "Yes. Invite them by email. They confirm a one-time code sent to that email, then wait until the host starts the meeting. They do not need a Connect account.",
      },
      {
        id: "meeting-chat",
        question: "Can I see the meeting chat later?",
        answer: "Yes. Open the past meeting to read everything that was written in its chat.",
      },
    ],
  },
  {
    id: "files",
    title: "Files and search",
    items: [
      {
        id: "file-share",
        question: "How large can my files be?",
        answer: "You can send up to 5 files in one message, 1 GB in total. They upload in the background, so you can keep chatting.",
      },
      {
        id: "file-preview",
        question: "Do I have to download a file to see it?",
        answer: "No. Images, videos, audio, PDFs, spreadsheets, and Word files open inside Connect.",
      },
      {
        id: "find-files",
        question: "How do I find an old message or file?",
        answer: "Search by word, person, chat, or date. The Files page also lists files from all your chats in one place.",
      },
      {
        id: "view-once",
        question: "Can I send a photo that opens only once?",
        answer: "Yes. Send a photo, video, or audio as view once. Each person can open it one time, and it is deleted after everyone has seen it, or after 14 days.",
      },
    ],
  },
  {
    id: "daily-work",
    title: "Reminders and to-dos",
    items: [
      {
        id: "reminders",
        question: "Can Connect remind me to reply to a message?",
        answer: "Yes. Choose Remind me on the message and pick a time. The notification takes you back to that message.",
      },
      {
        id: "scheduled-messages",
        question: "Can I write a message now and send it later?",
        answer: "Yes. Use the arrow beside Send and choose a time. Until then, you can edit it, send it now, or cancel it.",
      },
      {
        id: "todos",
        question: "Can my manager or teammates see my to-dos?",
        answer: "No. To-dos and reminders are personal, so your teammates do not see them in Connect.",
      },
      {
        id: "dnd",
        question: "How do I stop notifications for a while?",
        answer: "Turn on Do Not Disturb, and Connect pauses notifications on all your devices. You can also mute only one chat.",
      },
    ],
  },
  {
    id: "admin",
    title: "Admin controls",
    items: [
      {
        id: "admin-permissions",
        question: "What can administrators control?",
        answer: "Who can create or delete groups, who can invite outside guests, how long messages can be edited, and whether read receipts are shown. They can also require two-factor sign-in for everyone.",
      },
      {
        id: "admin-platforms",
        question: "Can we limit where people sign in?",
        answer: "Yes. Allow or block web, desktop, and phone for each person, and set how many devices they can use on each one.",
      },
      {
        id: "employee-leaves",
        question: "What happens when someone leaves the company?",
        answer: "Your administrator removes their access, and they can no longer open the workspace. Messages they sent stay in the chats for the rest of the team.",
      },
    ],
  },
  {
    id: "security",
    title: "Security and privacy",
    items: [
      {
        id: "encryption",
        question: E2E_RELEASED ? "Is Connect end-to-end encrypted?" : "Are our messages encrypted?",
        answer: E2E_RELEASED
          ? E2E_ANSWER
          : "Yes. Messages are encrypted while they travel, and message text is stored encrypted with AES-256-GCM. Connect’s servers hold the keys so they can deliver messages and show notifications.",
      },
      ...(E2E_RELEASED
        ? [
            {
              id: "chat-backup",
              question: "How do I get my encrypted chats on a new device?",
              answer: "Your chat backup is locked with a password or a 64-digit key that only you know. Enter it on the new device to restore your messages. If you forget it and lose all your devices, nobody can restore them, not even us.",
            },
          ]
        : []),
      {
        id: "data-separate",
        question: "Is our data kept apart from other companies?",
        answer: "Yes. Every company has its own database, and each sign-in works only for its own company. Files are stored on Amazon Web Services in Mumbai, India.",
      },
      {
        id: "sign-in-safety",
        question: "How is my account protected?",
        answer: "Your company can turn on two-factor sign-in, so you enter a code from an authenticator app after your password. You can also see every device that is signed in to your account and sign out any of them.",
      },
      {
        id: "ads",
        question: "Do you sell our data or show ads?",
        answer: "No. We do not sell your data, show ads, or use your messages for advertising.",
      },
      {
        id: "history",
        question: "How long are messages kept?",
        answer: CHAT_RETENTION_RELEASED
          ? "For 90 days. After that, messages, their files, and call history are deleted for good."
          : "While your company’s plan is active, or until you or an administrator delete them.",
      },
    ],
  },
  {
    id: "pricing",
    title: "Plans and payment",
    items: [
      {
        id: "plans",
        question: "Which plan should we choose?",
        answer: "The basic plan covers chat, voice calls, and files. Higher plans add features such as screen sharing, group management, and AI. The Pricing page compares them side by side.",
      },
      {
        id: "price",
        question: "How is the price calculated?",
        answer: "You pay per user, each month or for a full year. The yearly price is lower. Each plan has a minimum number of users, which you can see on the Pricing page.",
      },
      {
        id: "gst",
        question: "Does the price include GST?",
        answer: "No. GST and other taxes are added to the price.",
      },
      {
        id: "refund",
        question: "Can we get a refund?",
        answer: "No. Fees are paid in advance and are not refundable, so we suggest you see a demo first.",
      },
      {
        id: "enterprise",
        question: "Do you have a plan for large companies?",
        answer: "Yes. Tell us your team size and what you need, and we will prepare an Enterprise plan with its own price.",
      },
    ],
  },
  {
    id: "apps",
    title: "Apps and devices",
    items: [
      {
        id: "platforms",
        question: "Which devices does Connect work on?",
        answer: "Any modern web browser, Windows computers, and Android and iOS phones. On a Mac, use Connect in your browser.",
      },
      {
        id: "sync",
        question: "Can I use my phone and computer together?",
        answer: "Yes. Your chats stay the same on both, and a call stops ringing everywhere once you answer it. Your administrator may limit the number of devices.",
      },
      {
        id: "personalize",
        question: "Can I change how Connect looks?",
        answer: "Yes. Choose chat colours and a wallpaper, or use your own photo.",
      },
    ],
  },
  {
    id: "support",
    title: "Help and support",
    items: [
      {
        id: "forgot-password",
        question: "I forgot my password. What should I do?",
        answer: "Choose Forgot password on the sign-in page and follow the email. If you cannot open your work email, ask your administrator.",
      },
      {
        id: "lost-phone",
        question: "I lost my phone. How do I protect my account?",
        answer: "Sign in on another device, open Settings, and sign out the lost phone. If you used it for sign-in codes, enter one of your recovery codes instead.",
      },
      {
        id: "demo",
        question: "Can we see Connect before we buy?",
        answer: "Yes. Ask for a demo on the Contact Us page, and choose a date and time that suits you. We will show you Connect with examples from your kind of work.",
      },
      {
        id: "support-contact",
        question: "How do we get help?",
        answer: "Email sales@empayro.com or use the Contact Us page. Super Admins and HR Admins can also raise a ticket inside Connect and follow its progress.",
      },
    ],
  },
];

export const faqItems = faqTopics.flatMap((topic) => topic.items);
