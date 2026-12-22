export type FeatureId =
  | "messaging"
  | "threads"
  | "broadcast"
  | "activity"
  | "availability"
  | "rich-messages"
  | "voice-video"
  | "group-calls"
  | "call-controls"
  | "meetings"
  | "file-sharing"
  | "drafts"
  | "todos"
  | "smart-inbox"
  | "personal-settings"
  | "admin-controls";

export type FeatureDetailSlug =
  | "messaging"
  | "voice-video"
  | "group-calls"
  | "meetings"
  | "file-sharing"
  | "productivity"
  | "settings";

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
      "Mute, favorite, and archive chats",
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
    ],
    whyTeams:
      "Teams need a reliable place to talk in real time without switching between personal chat apps and fragmented inboxes.",
    faqs: [
      {
        question: "Can I create private and group conversations?",
        answer:
          "Yes. Empayro Connect supports one-to-one direct messages and multi-member group channels.",
      },
    ],
    related: ["threads", "broadcast", "rich-messages"],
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
      "Threads workspace",
      "Unread reply badges",
      "@Mentions",
      "Topic-based conversations",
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
    related: ["messaging", "activity", "rich-messages"],
  },
  {
    id: "broadcast",
    number: "03",
    title: "Broadcast Lists",
    shortTitle: "Broadcast",
    summary:
      "Send one update to many people through WhatsApp-style broadcast fan-out.",
    description:
      "Create broadcast lists and deliver the same message across many direct chats at once—ideal for announcements that should land privately without creating a huge group.",
    points: [
      "Broadcast list management",
      "One message to many recipients",
      "Private DM fan-out delivery",
      "Send history and recipients",
      "Reactions on broadcast sends",
    ],
    accent: "#7C3AED",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Announce updates without flooding a single channel",
      "Reach selected audiences with one compose action",
      "Keep replies in private DMs",
      "Track who received a broadcast send",
    ],
    useCases: [
      {
        title: "Company notices",
        description:
          "Send a policy update to a curated list while keeping replies private.",
      },
      {
        title: "Launch day alerts",
        description:
          "Notify stakeholders across teams without creating another large group.",
      },
    ],
    whyTeams:
      "Some updates need broad reach without forcing everyone into the same noisy group conversation.",
    faqs: [
      {
        question: "Do broadcasts create a group chat?",
        answer:
          "No. Broadcasts fan out as individual direct messages so replies stay private.",
      },
    ],
    related: ["messaging", "activity", "drafts"],
  },
  {
    id: "activity",
    number: "04",
    title: "Activity Feed",
    shortTitle: "Activity",
    summary:
      "Mentions, reactions, threads, and group alerts in one activity inbox.",
    description:
      "Stay on top of what needs attention. Filter activity by DMs, mentions, threads, reactions, and groups—then mark items read or clear the feed when you are caught up.",
    points: [
      "Mentions inbox",
      "Thread activity",
      "Reaction alerts",
      "Group join notifications",
      "Bulk mark as read",
    ],
    accent: "#DB2777",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Never miss an @mention in a busy workspace",
      "Catch thread replies without hunting through chats",
      "Filter noise to the activity that matters",
      "Clear catch-up work in bulk",
    ],
    useCases: [
      {
        title: "Morning catch-up",
        description:
          "Open Activity, filter Mentions + Threads, and clear overnight notifications.",
      },
      {
        title: "Cross-team follow-ups",
        description:
          "Jump straight from a reaction or mention into the original conversation.",
      },
    ],
    whyTeams:
      "Important signals get lost in chat volume. A dedicated activity feed keeps attention on actionable items.",
    faqs: [
      {
        question: "What shows up in Activity?",
        answer:
          "Mentions, thread replies, reactions, DM alerts, and group notifications—filterable by type.",
      },
    ],
    related: ["threads", "messaging", "smart-inbox"],
  },
  {
    id: "availability",
    number: "05",
    title: "Availability & Custom Status",
    shortTitle: "Availability",
    summary:
      "Go Active or Away and set a custom status so teammates know when to reach you.",
    description:
      "Switch between Active and Away, and add an emoji status like “Focusing” that clears itself. Teammates see it next to your name before they start a chat or call.",
    points: [
      "Active / Away presence",
      "Custom status with emoji",
      "Quick activity presets",
      "Status that clears itself",
      "Last seen & in-call",
    ],
    accent: "#0F9F6E",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Reduce unnecessary pings during focus time",
      "Signal when you are available for a quick call",
      "Share context like “In a client review”",
      "Help distributed teams coordinate across timezones",
    ],
    useCases: [
      {
        title: "Deep work blocks",
        description:
          "Pick the “Focusing · 2 hrs” preset so teammates know to wait until you are free.",
      },
      {
        title: "Hybrid days",
        description:
          "Use the “Commuting · 30 min” preset on the way, then switch back to Active at your desk.",
      },
    ],
    whyTeams:
      "Availability cues make asynchronous work smoother and prevent interruptions at the wrong moment.",
    faqs: [
      {
        question: "Can I set a custom status message?",
        answer:
          "Yes. Pick an emoji, type your status, and choose when it clears — 30 minutes, 1 hour, 4 hours, today, this week, or a date you pick.",
      },
    ],
    related: ["messaging", "voice-video", "meetings"],
  },
  {
    id: "rich-messages",
    number: "06",
    title: "Reactions, Voice Notes & Rich Messages",
    shortTitle: "Rich Messages",
    summary:
      "Communicate with reactions, voice notes, polls, code snippets, formatting, and link previews.",
    description:
      "Make everyday messaging expressive and clear. React quickly, send voice notes, run group polls, share code or text snippets, quote or forward messages, format text, mention teammates, and preview shared links.",
    points: [
      "Emoji reactions",
      "Voice notes",
      "Group polls",
      "Code & text snippets",
      "Quote and forward",
      "Rich text formatting",
      "Link previews",
    ],
    accent: "#E85A1C",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Acknowledge updates without adding noise",
      "Speak when typing is slower",
      "Collect quick decisions with polls",
      "Share code and long text as tidy snippets",
    ],
    useCases: [
      {
        title: "Fast approvals",
        description:
          "React to a request to confirm receipt while a deeper reply comes later.",
      },
      {
        title: "Team polls",
        description:
          "Ask a group to vote on a meeting time or launch option without leaving chat.",
      },
    ],
    whyTeams:
      "Modern workplace chat should support tone, speed, and clarity—not only plain text.",
    faqs: [
      {
        question: "Does Connect support polls and snippets?",
        answer:
          "Yes. Groups can run polls, and anyone can share a code or text snippet as a message, with a title and automatic language detection.",
      },
    ],
    related: ["messaging", "threads", "broadcast"],
  },
  {
    id: "voice-video",
    number: "07",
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
        title: "Manager 1:1s",
        description:
          "Jump from a direct message into a private audio or video call.",
      },
      {
        title: "Pair walkthroughs",
        description:
          "Share a screen and talk through process changes in real time.",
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
    number: "08",
    title: "Group Connect Calls",
    shortTitle: "Group Calls",
    summary:
      "Host multi-user calls with screen sharing and annotation, live reactions, and participant controls.",
    description:
      "Bring multiple teammates into a live Connect session. Collaborate with shared screens, reactions, and controls designed for productive team conversations.",
    points: [
      "Multi-user calls",
      "Screen sharing with annotation",
      "Live reactions",
      "Participant controls",
      "In-call thread chat",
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
          "Gather the squad for quick updates without leaving Connect.",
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
    related: ["voice-video", "call-controls", "meetings"],
  },
  {
    id: "call-controls",
    number: "09",
    title: "Call History & Host Controls",
    shortTitle: "Call Controls",
    summary:
      "Review call history, call back quickly, and manage live sessions with host tools including annotation.",
    description:
      "Stay in control of every Connect session. Review history, call people back, end a call for everyone, remove participants, raise hands, hand over hosting, and annotate shared screens on desktop.",
    points: [
      "Call history",
      "Missed-call recovery",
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
    id: "meetings",
    number: "10",
    title: "Schedule Meetings",
    shortTitle: "Meetings",
    summary:
      "Plan meetings with calendar tools, RSVPs, and external guest join via email OTP.",
    description:
      "Schedule syncs inside Connect with calendar support, shareable meeting links, RSVP tracking, and external guest invitations. Guests can join through email OTP verification and a waiting lobby.",
    points: [
      "In-app calendar",
      "Meeting links",
      "RSVP management",
      "External guest email invites",
      "OTP guest verification",
      "Waiting lobby admission",
    ],
    accent: "#0F2747",
    href: "/features/meetings",
    detailSlug: "meetings",
    benefits: [
      "Plan meetings without leaving your communication workspace",
      "Share join links instantly",
      "Track who accepted or declined",
      "Bring clients and partners in securely with OTP join",
    ],
    useCases: [
      {
        title: "Client check-ins",
        description:
          "Schedule a meeting and invite external stakeholders by email with OTP lobby access.",
      },
      {
        title: "Weekly planning",
        description:
          "Create syncs and manage RSVPs from the Connect calendar.",
      },
    ],
    whyTeams:
      "Meetings should live next to the conversations that create them, with clear invites and attendance tracking.",
    faqs: [
      {
        question: "Can external guests join meetings?",
        answer:
          "Yes. Guests can be invited by email and join through OTP verification and a host-controlled waiting lobby.",
      },
    ],
    related: ["group-calls", "voice-video", "availability"],
  },
  {
    id: "file-sharing",
    number: "11",
    title: "Secure File Sharing & Smart Search",
    shortTitle: "File Sharing",
    summary:
      "Share files with drag-and-drop ease, preview in-app, and find anything with filters and full-text search.",
    description:
      "Move documents through conversations securely. Search across messages and files, filter by people or media type, and preview content without leaving Connect.",
    points: [
      "Drag-and-drop file sharing",
      "Global Files hub",
      "Full-text search",
      "User/date/media filters",
      "In-app file previews",
    ],
    accent: "#F28C28",
    href: "/features/file-sharing",
    detailSlug: "file-sharing",
    benefits: [
      "Share work assets where conversations already happen",
      "Find past files without digging through email",
      "Preview documents quickly",
      "Keep shared media organized and searchable",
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
          "Yes. Connect supports in-app file previews along with a Files hub and smart search filters.",
      },
    ],
    related: ["smart-inbox", "messaging", "drafts"],
  },
  {
    id: "drafts",
    number: "12",
    title: "Drafts & Scheduled Messages",
    shortTitle: "Drafts & Scheduled",
    summary:
      "Never lose progress—save drafts and schedule messages for the right time.",
    description:
      "Write with confidence using automatic drafts, then send messages when the timing is right for every timezone and workday rhythm.",
    points: [
      "Automatic drafts",
      "Scheduled send",
      "Edit or send now",
      "Per-conversation draft persistence",
      "Timezone-friendly delivery",
    ],
    accent: "#E8C547",
    href: "/features/productivity",
    detailSlug: "productivity",
    benefits: [
      "Protect unfinished thoughts with auto-saved drafts",
      "Send updates at the right time for every timezone",
      "Review scheduled messages before they go out",
      "Keep composer context per conversation",
    ],
    useCases: [
      {
        title: "After-hours messages",
        description:
          "Schedule a message for morning delivery instead of interrupting the evening.",
      },
      {
        title: "Careful announcements",
        description:
          "Draft carefully, then schedule the send when the whole team is online.",
      },
    ],
    whyTeams:
      "Communication quality improves when people can draft carefully and deliver at the right moment.",
    faqs: [
      {
        question: "Are drafts saved automatically?",
        answer:
          "Yes. Connect supports automatic drafts so unfinished messages are not lost.",
      },
    ],
    related: ["todos", "messaging", "broadcast"],
  },
  {
    id: "todos",
    number: "13",
    title: "Reminders & To-dos",
    shortTitle: "Reminders & To-dos",
    summary:
      "Set message Later reminders and personal to-dos with task reminders.",
    description:
      "Turn conversations into follow-through. Remind yourself about important messages, create personal to-dos, track status, and attach reminders so nothing slips.",
    points: [
      "Message Later reminders",
      "Personal to-do lists",
      "Todo status tracking",
      "Task reminders",
      "Search and filter work items",
    ],
    accent: "#DB6B1A",
    href: "/features/productivity",
    detailSlug: "productivity",
    benefits: [
      "Follow up on messages without sticky notes",
      "Track personal work next to the chats that created it",
      "Set reminders so deadlines stay visible",
      "Reduce missed commitments across busy days",
    ],
    useCases: [
      {
        title: "Message follow-ups",
        description:
          "Mark a message for Later and revisit it when you have time to reply.",
      },
      {
        title: "Personal task lists",
        description:
          "Create to-dos from meeting outcomes and attach reminders for due work.",
      },
    ],
    whyTeams:
      "Chat creates work. Reminders and to-dos keep that work visible until it is done.",
    faqs: [
      {
        question: "Can I remind myself about a specific message?",
        answer:
          "Yes. Connect supports Later reminders on messages plus personal to-dos with optional task reminders.",
      },
    ],
    related: ["drafts", "smart-inbox", "meetings"],
  },
  {
    id: "smart-inbox",
    number: "14",
    title: "Saved, Pins & Smart Inbox",
    shortTitle: "Smart Inbox",
    summary:
      "Save, pin, favorite, and archive conversations with files and links tabs.",
    description:
      "Organize what matters. Save messages, pin channel highlights, browse files and links tabs, favorite chats, and archive older conversations so your inbox stays focused.",
    points: [
      "Saved messages",
      "Pinned messages",
      "Files & Links tabs",
      "Favorites",
      "Archived conversations",
    ],
    accent: "#3BB273",
    href: "/features/productivity",
    detailSlug: "productivity",
    benefits: [
      "Keep important messages one click away",
      "Surface channel essentials with pins",
      "Browse shared files and links without endless scrolling",
      "Archive quiet chats while favoring daily ones",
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
    related: ["todos", "file-sharing", "activity"],
  },
  {
    id: "personal-settings",
    number: "15",
    title: "Personal Settings & Appearance",
    shortTitle: "Personal Settings",
    summary:
      "Status presets, Do Not Disturb, profile, chat wallpapers, bubble colours, and account security — set by each person.",
    description:
      "Every member tunes Connect to how they work: availability and custom status with expiry, quick presets, Do Not Disturb across devices, chat themes and wallpapers, plus two-factor sign-in, a 6-digit PIN, and signed-in device management.",
    points: [
      "Active / Away with custom status & expiry",
      "Quick presets: In a meeting, Focusing, Out for lunch…",
      "Do Not Disturb on every device",
      "Profile & cover photo, designation",
      "Chat wallpaper: colour, pattern, or your own image",
      "Wallpaper dimming 0–80% and bubble colours",
      "Seen-tick colour & hide message previews",
      "Two-factor authentication & 6-digit sign-in PIN",
      "Trusted devices & where you're signed in",
    ],
    accent: "#F28C28",
    href: "/features/settings",
    detailSlug: "settings",
    benefits: [
      "Teammates know when you're free without asking",
      "Focus time that is actually protected",
      "A workspace that is comfortable to read all day",
      "Accounts protected beyond a password",
    ],
    useCases: [
      {
        title: "Deep-work blocks",
        description:
          "Set “Focusing · 2 hrs” with Do Not Disturb — the status clears itself when the time is up.",
      },
      {
        title: "Shared or public screens",
        description:
          "Hide message previews so notifications never reveal private content in a meeting room.",
      },
    ],
    whyTeams:
      "People work differently. Personal controls make the tool fit the person instead of the other way round.",
    faqs: [
      {
        question: "Does Do Not Disturb work on my phone too?",
        answer:
          "Yes. Turning on Do Not Disturb pauses push notifications on all of your signed-in devices.",
      },
      {
        question: "Can I set a custom chat wallpaper?",
        answer:
          "Yes. Pick a colour, a pattern, or upload your own image, then adjust dimming from 0% (clear) to 80% (high contrast).",
      },
    ],
    related: ["availability", "messaging", "activity"],
  },
  {
    id: "admin-controls",
    number: "16",
    title: "Admin Controls & Policies",
    shortTitle: "Admin Controls",
    summary:
      "Member permissions, message edit/delete windows, read-receipt rules, platform access, device limits, and password policy for the whole organisation.",
    description:
      "Admins decide how Connect runs across the company: who can create or delete groups and invite guests, how long messages stay editable, whether read receipts show, which platforms and how many devices each member can use, and how strong passwords must be.",
    points: [
      "Per-member permissions table",
      "Create / delete group and invite-guest rights",
      "Manage employees & guests, user types",
      "Access across group companies",
      "Edit & delete time windows for DMs and groups",
      "Read receipts on/off for direct & group chats",
      "Platform policy: EMPAYRO & Connect / Connect only / EMPAYRO only",
      "Browser, desktop & mobile login limits",
      "Password policy & per-module notifications",
    ],
    accent: "#E85A1C",
    href: "/features/settings",
    detailSlug: "settings",
    benefits: [
      "Company rules enforced by the tool, not by reminders",
      "Guests and contractors get only what they need",
      "Message history stays trustworthy",
      "Fewer shared or unknown devices on the account",
    ],
    useCases: [
      {
        title: "Compliance-minded teams",
        description:
          "Lock messages after a short edit window so conversations stay a reliable record.",
      },
      {
        title: "Groups of companies",
        description:
          "Give selected admins access across sister companies while everyone else stays in their own workspace.",
      },
    ],
    whyTeams:
      "A company chat tool needs company controls. Admin policies keep Connect safe as the team grows.",
    faqs: [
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
    related: ["messaging", "meetings", "availability"],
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
    headline: "Direct messages, groups, threads, and rich collaboration",
    description:
      "Connect conversations across DMs, groups, threads, broadcasts, activity, presence, and rich message tools built for professional teams.",
    featureIds: [
      "messaging",
      "threads",
      "broadcast",
      "activity",
      "availability",
      "rich-messages",
    ],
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
      "Bring the whole team into a live session with screen sharing, reactions, and participant controls.",
    featureIds: ["group-calls"],
    mockupVariant: "group-calls",
  },
  meetings: {
    title: "Meetings",
    headline: "Schedule, invite, and meet with guests securely",
    description:
      "Plan syncs with an in-app calendar, shareable links, RSVP tracking, and external guest OTP join.",
    featureIds: ["meetings"],
    mockupVariant: "meetings",
  },
  "file-sharing": {
    title: "File Sharing",
    headline: "Share securely and find anything fast",
    description:
      "Drag and drop files into conversations, preview them in-app, and search with smart filters across the Files hub.",
    featureIds: ["file-sharing"],
    mockupVariant: "file-sharing",
  },
  productivity: {
    title: "Productivity",
    headline: "Drafts, reminders, to-dos, and a smarter inbox",
    description:
      "Stay organized with drafts, scheduled messages, Later reminders, to-dos, saved items, and pins.",
    featureIds: ["drafts", "todos", "smart-inbox"],
    mockupVariant: "productivity",
  },
  settings: {
    title: "Settings & Admin",
    headline: "Personal settings and admin controls",
    description:
      "Status presets, appearance, and account security for every member — plus permissions, message policies, platform access, and device limits for admins.",
    featureIds: ["personal-settings", "admin-controls"],
    mockupVariant: "settings",
  },
};

export const trustHighlights = [
  {
    title: "Chat that keeps context",
    description:
      "DMs, groups, and threads stay tied to the work—so the next person never starts from zero.",
    icon: "messages",
    tag: "Messages",
  },
  {
    title: "Talk & decide live",
    description:
      "Jump into voice, video, or screen share without leaving the conversation mid-decision.",
    icon: "users",
    tag: "Collaboration",
  },
  {
    title: "Files where work happens",
    description:
      "Share decks and docs inside the chat, then find them later with search, filters, and previews.",
    icon: "shield",
    tag: "Files",
  },
  {
    title: "Meetings in the same flow",
    description:
      "Schedule, manage RSVPs, and join Connect sessions from the workspace your team already uses.",
    icon: "video",
    tag: "Meetings",
  },
] as const;
