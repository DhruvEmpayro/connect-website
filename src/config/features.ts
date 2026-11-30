export type FeatureId =
  | "messaging"
  | "threads"
  | "groups"
  | "voice-video"
  | "group-calls"
  | "meetings"
  | "drafts"
  | "file-sharing"
  | "rich-messages"
  | "smart-inbox"
  | "call-controls"
  | "workspace";

export type FeatureDetailSlug =
  | "messaging"
  | "voice-video"
  | "group-calls"
  | "meetings"
  | "file-sharing"
  | "productivity";

export type Feature = {
  id: FeatureId;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  points: string[];
  accent: string;
  href: string;
  detailSlug?: FeatureDetailSlug;
  benefits: string[];
  useCases: { title: string; description: string }[];
  whyTeams: string;
  faqs: { question: string; answer: string }[];
  related: FeatureId[];
};

export const features: Feature[] = [
  {
    id: "messaging",
    number: "01",
    title: "Direct & Group Messaging",
    shortTitle: "Messaging",
    summary:
      "One-to-one messaging and group channels with live presence for faster workplace conversations.",
    description:
      "Connect people across teams with private direct messages and organized group channels. Stay aligned with typing indicators, online status, and clear cross-department communication.",
    points: [
      "One-to-one messaging",
      "Group channels",
      "Typing indicators",
      "Live online/offline status",
      "Cross-department communication",
    ],
    accent: "#F28C28",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Reduce email back-and-forth with instant workplace chat",
      "Keep departments aligned in dedicated channels",
      "See who is available before you reach out",
      "Keep conversations searchable and organized",
    ],
    useCases: [
      {
        title: "Leadership updates",
        description:
          "Share announcements in department channels so everyone sees the same message.",
      },
      {
        title: "Project coordination",
        description:
          "Create focused group chats for launches, support queues, and daily standups.",
      },
      {
        title: "Quick decisions",
        description:
          "Use direct messages for private guidance without interrupting the wider team.",
      },
    ],
    whyTeams:
      "Teams need a reliable place to talk in real time without switching between personal chat apps and fragmented inboxes.",
    faqs: [
      {
        question: "Can I create private and group conversations?",
        answer:
          "Yes. EMPAYRO Connect supports one-to-one direct messages and multi-member group channels.",
      },
      {
        question: "Does Connect show when someone is typing or online?",
        answer:
          "Yes. Typing indicators and live online/offline status help teammates know when to engage.",
      },
    ],
    related: ["threads", "groups", "rich-messages"],
  },
  {
    id: "threads",
    number: "02",
    title: "Message Threads & Replies",
    shortTitle: "Threads",
    summary:
      "Keep channels clear with inline threads, mentions, and unread badges for focused discussion.",
    description:
      "Discuss specific topics without cluttering the main conversation. Threads help teams organize replies, track unread activity, and mention the right people at the right time.",
    points: [
      "Inline message threads",
      "Topic-based conversations",
      "Unread message badges",
      "@Mentions",
      "Organized discussions",
    ],
    accent: "#1E5BB8",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Prevent important context from getting buried",
      "Separate side discussions from the main channel flow",
      "Surface unread replies quickly",
      "Notify the right people with @mentions",
    ],
    useCases: [
      {
        title: "Decision threads",
        description:
          "Capture feedback on a proposal in one place while the main channel stays readable.",
      },
      {
        title: "Support follow-ups",
        description:
          "Keep customer-issue discussions nested under the original request.",
      },
    ],
    whyTeams:
      "Busy channels become hard to follow without threading. Organized replies keep collaboration focused.",
    faqs: [
      {
        question: "Do threads support mentions?",
        answer:
          "Yes. You can use @mentions inside threads so the right teammates are notified.",
      },
    ],
    related: ["messaging", "smart-inbox", "rich-messages"],
  },
  {
    id: "groups",
    number: "03",
    title: "Instant Group Generation",
    shortTitle: "Groups",
    summary:
      "Create groups in one click with role-based permissions, pins, and broadcast options.",
    description:
      "Spin up project rooms and department groups quickly. Configure permissions, pin key messages, and collaborate with the right people from day one.",
    points: [
      "One-click group creation",
      "Role-based permissions",
      "Pinned messages",
      "Broadcast groups",
      "Easy team collaboration",
    ],
    accent: "#E85A1C",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Launch collaboration spaces without admin bottlenecks",
      "Control who can manage members and content",
      "Pin critical updates for lasting visibility",
      "Reach wider audiences with broadcast groups",
    ],
    useCases: [
      {
        title: "New project kickoff",
        description:
          "Create a group, invite stakeholders, and pin the project brief immediately.",
      },
      {
        title: "Company-wide notices",
        description:
          "Use broadcast groups for announcements that need broad reach.",
      },
    ],
    whyTeams:
      "Teams move faster when collaboration spaces can be created and governed without friction.",
    faqs: [
      {
        question: "Can group permissions be role-based?",
        answer:
          "Yes. Groups support role-based permissions so admins can manage access appropriately.",
      },
    ],
    related: ["messaging", "threads", "workspace"],
  },
  {
    id: "voice-video",
    number: "04",
    title: "Direct Voice & Video Connect",
    shortTitle: "Voice & Video",
    summary:
      "Start one-to-one audio or video calls with screen sharing, in-call chat, and noise suppression.",
    description:
      "Move from chat to conversation instantly. Direct Connect calls support audio, video, screen sharing, in-call messaging, and file sharing during the call.",
    points: [
      "One-to-one audio calls",
      "One-to-one video calls",
      "Screen sharing",
      "In-call chat",
      "File sharing during calls",
      "Noise suppression",
    ],
    accent: "#E8C547",
    href: "/features/voice-video",
    detailSlug: "voice-video",
    benefits: [
      "Resolve issues faster with face-to-face clarity",
      "Share screens to walk through work together",
      "Keep context in-call with chat and files",
      "Reduce background noise during important discussions",
    ],
    useCases: [
      {
        title: "Pair programming walkthroughs",
        description:
          "Share a screen and talk through code or process changes in real time.",
      },
      {
        title: "Manager 1:1s",
        description:
          "Jump from a direct message into a private audio or video call.",
      },
    ],
    whyTeams:
      "Important conversations often need voice or video without forcing people into a separate meeting tool.",
    faqs: [
      {
        question: "Can I share my screen during a direct call?",
        answer:
          "Yes. Direct voice and video Connect calls support screen sharing, in-call chat, and file sharing.",
      },
    ],
    related: ["group-calls", "call-controls", "meetings"],
  },
  {
    id: "group-calls",
    number: "05",
    title: "Group Connect Calls",
    shortTitle: "Group Calls",
    summary:
      "Host multi-user calls with simultaneous screen sharing, live reactions, and participant controls.",
    description:
      "Bring multiple teammates into a live Connect session. Collaborate with shared screens, reactions, and controls designed for productive team conversations.",
    points: [
      "Multi-user calls",
      "Simultaneous screen sharing",
      "Live reactions",
      "Participant controls",
      "Collaborative meetings",
    ],
    accent: "#F28C28",
    href: "/features/group-calls",
    detailSlug: "group-calls",
    benefits: [
      "Align distributed teams in one live session",
      "Present work with shared screens",
      "Keep energy high with live reactions",
      "Manage participation with host-friendly controls",
    ],
    useCases: [
      {
        title: "Team standups",
        description:
          "Gather the squad for quick updates without leaving the Connect workspace.",
      },
      {
        title: "Design reviews",
        description:
          "Share screens and react live while reviewing concepts together.",
      },
    ],
    whyTeams:
      "Group collaboration needs more than chat. Live calls keep decisions moving when many people need to contribute.",
    faqs: [
      {
        question: "Do group calls support reactions?",
        answer:
          "Yes. Group Connect calls include live reactions and participant controls.",
      },
    ],
    related: ["voice-video", "meetings", "call-controls"],
  },
  {
    id: "meetings",
    number: "06",
    title: "Schedule Meetings",
    shortTitle: "Meetings",
    summary:
      "Plan meetings with in-app calendar tools, meeting links, RSVPs, and guest email invitations.",
    description:
      "Schedule syncs inside Connect with calendar support, shareable meeting links, RSVP tracking, and the ability to invite external guests by email.",
    points: [
      "In-app calendar",
      "Meeting links",
      "RSVP management",
      "External guest invitations through email",
      "Meeting scheduling",
    ],
    accent: "#0F2747",
    href: "/features/meetings",
    detailSlug: "meetings",
    benefits: [
      "Plan meetings without leaving your communication workspace",
      "Share join links instantly",
      "Track who accepted or declined",
      "Include partners and clients via email invitation",
    ],
    useCases: [
      {
        title: "Client check-ins",
        description:
          "Schedule a meeting and invite external stakeholders by email.",
      },
      {
        title: "Weekly planning",
        description:
          "Create recurring syncs and manage RSVPs from the Connect calendar.",
      },
    ],
    whyTeams:
      "Meetings should live next to the conversations that create them, with clear invites and attendance tracking.",
    faqs: [
      {
        question: "Can I invite people outside my organization?",
        answer:
          "Yes. Meetings support external guest invitations through email.",
      },
    ],
    related: ["group-calls", "voice-video", "drafts"],
  },
  {
    id: "drafts",
    number: "07",
    title: "Drafts, Scheduled & Reminder Messages",
    shortTitle: "Drafts & Reminders",
    summary:
      "Never lose progress—save drafts, schedule messages, and set reminders for important follow-ups.",
    description:
      "Write with confidence using automatic drafts, send messages when the timing is right, and set reminders so critical conversations are not forgotten.",
    points: [
      "Automatic drafts",
      "Scheduled messages",
      "Message reminders",
      "Follow-up notifications",
      "Never miss important conversations",
    ],
    accent: "#E8C547",
    href: "/features/productivity",
    detailSlug: "productivity",
    benefits: [
      "Protect unfinished thoughts with auto-saved drafts",
      "Send updates at the right time for every timezone",
      "Create reminders that keep follow-ups visible",
      "Reduce missed commitments across busy days",
    ],
    useCases: [
      {
        title: "After-hours messages",
        description:
          "Schedule a message for morning delivery instead of interrupting the evening.",
      },
      {
        title: "Follow-up discipline",
        description:
          "Set a reminder on a message that still needs a response.",
      },
    ],
    whyTeams:
      "Communication quality improves when people can draft carefully and follow up reliably.",
    faqs: [
      {
        question: "Are drafts saved automatically?",
        answer:
          "Yes. Connect supports automatic drafts so unfinished messages are not lost.",
      },
    ],
    related: ["smart-inbox", "messaging", "workspace"],
  },
  {
    id: "file-sharing",
    number: "08",
    title: "Secure File Sharing & Smart Search",
    shortTitle: "File Sharing",
    summary:
      "Share files with drag-and-drop ease, preview in-app, and find anything with filters and full-text search.",
    description:
      "Move documents through conversations securely. Search across messages and files, filter by people or media type, and preview content without leaving Connect.",
    points: [
      "Drag-and-drop file sharing",
      "Full-text search",
      "User/date/media filters",
      "In-app file previews",
      "File archive",
    ],
    accent: "#F28C28",
    href: "/features/file-sharing",
    detailSlug: "file-sharing",
    benefits: [
      "Share work assets where conversations already happen",
      "Find past files without digging through email",
      "Preview documents quickly",
      "Keep shared media organized in an archive",
    ],
    useCases: [
      {
        title: "Proposal review",
        description:
          "Drop a deck into a channel, preview it in-app, and discuss feedback in thread.",
      },
      {
        title: "Knowledge recovery",
        description:
          "Search by person, date, or media type to recover a shared asset fast.",
      },
    ],
    whyTeams:
      "Files lose value when they are scattered. Connected sharing and search keep work findable.",
    faqs: [
      {
        question: "Can I preview files inside Connect?",
        answer:
          "Yes. Connect supports in-app file previews along with archive and smart search filters.",
      },
    ],
    related: ["smart-inbox", "workspace", "messaging"],
  },
  {
    id: "rich-messages",
    number: "09",
    title: "Reactions, Voice Notes & Rich Messages",
    shortTitle: "Rich Messages",
    summary:
      "Communicate with reactions, voice notes, quotes, formatting, mentions, and link previews.",
    description:
      "Make everyday messaging expressive and clear. React quickly, send voice notes, quote or forward messages, format text, mention teammates, and preview shared links.",
    points: [
      "Emoji reactions",
      "Voice notes",
      "Quote and forward messages",
      "Rich text formatting",
      "Mentions",
      "Link previews",
    ],
    accent: "#E85A1C",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Acknowledge updates without adding noise",
      "Speak when typing is slower",
      "Preserve context when forwarding or quoting",
      "Make long messages easier to scan with formatting",
    ],
    useCases: [
      {
        title: "Fast approvals",
        description:
          "React to a request to confirm receipt while a deeper reply comes later.",
      },
      {
        title: "On-the-go updates",
        description:
          "Send a voice note when walking between meetings.",
      },
    ],
    whyTeams:
      "Modern workplace chat should support tone, speed, and clarity—not only plain text.",
    faqs: [
      {
        question: "Does Connect support voice notes?",
        answer:
          "Yes. You can record and send voice notes alongside reactions, quotes, and rich formatting.",
      },
    ],
    related: ["messaging", "threads", "smart-inbox"],
  },
  {
    id: "smart-inbox",
    number: "10",
    title: "Saved, Pins & Smart Inbox",
    shortTitle: "Smart Inbox",
    summary:
      "Save, pin, favorite, and archive conversations with files, links, and an activity feed.",
    description:
      "Organize what matters. Save messages, pin channel highlights, browse files and links tabs, favorite chats, archive older conversations, and review activity in one place.",
    points: [
      "Saved messages",
      "Pinned messages",
      "Files & Links tabs",
      "Favorites",
      "Archived conversations",
      "Activity feed",
    ],
    accent: "#3BB273",
    href: "/features/productivity",
    detailSlug: "productivity",
    benefits: [
      "Keep important messages one click away",
      "Surface channel essentials with pins",
      "Browse shared files and links without scrolling endlessly",
      "Track mentions and replies in an activity feed",
    ],
    useCases: [
      {
        title: "Personal knowledge base",
        description:
          "Save decisions and instructions you need to revisit later.",
      },
      {
        title: "Channel hygiene",
        description:
          "Archive quiet chats and favorite the ones you use every day.",
      },
    ],
    whyTeams:
      "Information overload is real. Smart organization tools help people focus on actionable work.",
    faqs: [
      {
        question: "Can I archive conversations?",
        answer:
          "Yes. Connect supports archiving conversations along with favorites, pins, and saved messages.",
      },
    ],
    related: ["drafts", "file-sharing", "workspace"],
  },
  {
    id: "call-controls",
    number: "11",
    title: "Call History & Host Controls",
    shortTitle: "Call Controls",
    summary:
      "Review call history, call back quickly, and manage live sessions with host tools including annotation.",
    description:
      "Stay in control of every Connect session. Review history, call people back, end a call for everyone, remove participants, raise hands, hand over hosting, and annotate shared screens on desktop.",
    points: [
      "Call history",
      "Callback functionality",
      "End call for everyone",
      "Remove participants",
      "Raise hand",
      "Host handover",
      "Desktop screen annotation",
    ],
    accent: "#1E5BB8",
    href: "/features/voice-video",
    detailSlug: "voice-video",
    benefits: [
      "Recover missed conversations from call history",
      "Maintain orderly meetings with host controls",
      "Hand hosting to another teammate when needed",
      "Annotate screens during live desktop collaboration",
    ],
    useCases: [
      {
        title: "Missed call recovery",
        description:
          "Open call history and return a call without hunting for contact details.",
      },
      {
        title: "Facilitated workshops",
        description:
          "Use raise hand, host handover, and annotation to guide a live working session.",
      },
    ],
    whyTeams:
      "Live collaboration needs clear facilitation tools so meetings stay productive and respectful of time.",
    faqs: [
      {
        question: "Is screen annotation available?",
        answer:
          "Yes. Desktop screen annotation is available as part of Connect host collaboration tools.",
      },
    ],
    related: ["voice-video", "group-calls", "meetings"],
  },
  {
    id: "workspace",
    number: "12",
    title: "Connect Workspace Beyond Chat",
    shortTitle: "Workspace",
    summary:
      "Extend chat with a files hub, todos, custom status, themes, notifications, and desktop/mobile apps.",
    description:
      "Connect is more than messaging. Use a global files hub, todos with reminders, custom status, themes, notification preferences, and dedicated desktop and mobile applications.",
    points: [
      "Global Files hub",
      "Todos and reminders",
      "Custom status",
      "Themes",
      "Notification preferences",
      "Desktop application",
      "Mobile application",
    ],
    accent: "#F28C28",
    href: "/features/productivity",
    detailSlug: "productivity",
    benefits: [
      "Centralize shared work assets",
      "Turn conversations into follow-up todos",
      "Personalize status, theme, and notifications",
      "Stay connected on desktop and mobile",
    ],
    useCases: [
      {
        title: "Daily work hub",
        description:
          "Check files, todos, and conversations from one Connect workspace.",
      },
      {
        title: "Mobile continuity",
        description:
          "Keep messaging and updates available when away from the desk.",
      },
    ],
    whyTeams:
      "Workplace communication is strongest when chat sits inside a broader productivity workspace.",
    faqs: [
      {
        question: "Does Connect have desktop and mobile apps?",
        answer:
          "Yes. Connect provides dedicated desktop and mobile applications alongside the workspace experience.",
      },
    ],
    related: ["file-sharing", "drafts", "smart-inbox"],
  },
];

export const featureById = Object.fromEntries(
  features.map((feature) => [feature.id, feature]),
) as Record<FeatureId, Feature>;

export const featureDetailPages: Record<
  FeatureDetailSlug,
  {
    title: string;
    headline: string;
    description: string;
    featureIds: FeatureId[];
    mockupVariant: FeatureDetailSlug;
  }
> = {
  messaging: {
    title: "Messaging",
    headline: "Direct messages, groups, and threads that stay organized",
    description:
      "Connect conversations across one-to-one chats, group channels, threads, mentions, and rich message tools built for professional teams.",
    featureIds: ["messaging", "threads", "groups", "rich-messages"],
    mockupVariant: "messaging",
  },
  "voice-video": {
    title: "Voice & Video",
    headline: "Instant Connect calls with clarity and control",
    description:
      "Move from chat to one-to-one audio or video with screen sharing, in-call collaboration, call history, and host controls.",
    featureIds: ["voice-video", "call-controls"],
    mockupVariant: "voice-video",
  },
  "group-calls": {
    title: "Group Calls",
    headline: "Multi-user Connect sessions built for teamwork",
    description:
      "Bring the whole team into a live session with simultaneous screen sharing, reactions, and participant controls.",
    featureIds: ["group-calls"],
    mockupVariant: "group-calls",
  },
  meetings: {
    title: "Meetings",
    headline: "Schedule, invite, and manage meetings in Connect",
    description:
      "Plan syncs with an in-app calendar, shareable links, RSVP tracking, and email invitations for external guests.",
    featureIds: ["meetings"],
    mockupVariant: "meetings",
  },
  "file-sharing": {
    title: "File Sharing",
    headline: "Share securely and find anything fast",
    description:
      "Drag and drop files into conversations, preview them in-app, archive shared assets, and search with smart filters.",
    featureIds: ["file-sharing"],
    mockupVariant: "file-sharing",
  },
  productivity: {
    title: "Productivity",
    headline: "Drafts, reminders, inbox tools, and a workspace beyond chat",
    description:
      "Stay organized with drafts, scheduled messages, saved items, activity feeds, todos, themes, and Connect apps.",
    featureIds: ["drafts", "smart-inbox", "workspace"],
    mockupVariant: "productivity",
  },
};

export const trustHighlights = [
  {
    title: "Unified Communication",
    description:
      "Bring messaging, meetings, and updates into one connected workplace experience.",
    icon: "messages",
  },
  {
    title: "Real-Time Collaboration",
    description:
      "Talk, share screens, react, and decide together without switching tools mid-conversation.",
    icon: "users",
  },
  {
    title: "Secure File Sharing",
    description:
      "Share documents in context and retrieve them later with search, filters, and previews.",
    icon: "shield",
  },
  {
    title: "Seamless Meetings",
    description:
      "Schedule meetings, manage RSVPs, and join Connect sessions from the same workspace.",
    icon: "video",
  },
] as const;
