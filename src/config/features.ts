/** The one colour of "See it in action", "How it works" and "What's inside" on every feature page: the theme's petrol. Dark enough for white text. */
export const FEATURE_ACCENT = "#17607f";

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

/** What Connect does around a meeting, in the order it happens. */
export const meetingPhases = [
  {
    title: "Before",
    text: "Plan it and invite people",
    points: ["Schedule in three steps", "AI help with the agenda", "Up to 100 people", "Outside guests by email", "Accept or decline", "Calendar & list views", "Search and filter meetings", "Reminder 10 minutes before", "Edit or cancel"],
  },
  {
    title: "During",
    text: "Meet, show, and decide",
    points: ["Start 15 minutes early", "One-time code for guests", "Camera & mic check for guests", "Waiting lobby", "Copy the link while live", "Share your screen", "Raise hand & reactions", "Chat during the meeting", "Blur & custom backgrounds", "Host can add time near the end", "Hand over the host role"],
  },
  {
    title: "After",
    text: "Look back at any time",
    points: ["Read the meeting chat later", "Real start and end time", "Past & cancelled meetings"],
  },
];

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
      "Group chats",
      "Typing indicators",
      "Online, away & in-call status",
      "Seen and delivered receipts",
      "Edit and delete messages",
      "Mute for 1 hour to always",
      "Add or remove group members",
      "Group admins with chosen rights",
      "Only host can message",
      "Hand a group to a new owner",
    ],
    accent: "#17607F",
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
      "Replies in a side panel",
      "All your threads in one tab",
      "Unread reply badges",
      "Show only unread threads",
      "@Mentions in threads",
      "Also send a reply to the chat",
      "Schedule a thread reply",
      "Jump to a date in a thread",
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
      "Send one update to as many as 100 people, delivered to each of them as a private message.",
    description:
      "Create a broadcast list and send the same message to everyone on it. Each person receives it as a direct message, so you can announce something without creating a huge group.",
    points: [
      "Your own broadcast lists",
      "Up to 100 people at once",
      "Delivered as private DMs",
      "Files, voice, and text notes",
      "See who read it",
      "Edit or delete for everyone",
      "Send history and recipients",
      "Reactions on broadcasts",
    ],
    accent: "#7C3AED",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Announce updates without flooding a single channel",
      "Reach the right audience with a single message",
      "Keep replies in private DMs",
      "See who received each broadcast",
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
          "No. Each person gets the broadcast as a separate direct message, so replies stay private.",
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
      "Mentions in one list",
      "Thread replies",
      "Reaction alerts",
      "DM and group messages",
      "Alerts when added to a group",
      "Filter by type",
      "Show only unread",
      "Open the exact message",
      "Mark all as read",
    ],
    accent: "#DB2777",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Never miss an @mention in a busy workspace",
      "Catch thread replies without hunting through chats",
      "Filter noise to the activity that matters",
      "Mark everything as read in one go",
    ],
    useCases: [
      {
        title: "Morning catch-up",
        description:
          "Open Activity, filter by Mentions or Threads, and clear overnight notifications.",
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
      "Active or Away",
      "Custom status with an emoji",
      "Quick presets like Focusing",
      "A status that clears itself",
      "Shows when you are in a call",
    ],
    accent: "#0F9F6E",
    href: "/features/settings",
    detailSlug: "settings",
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
      "See who played a voice note",
      "Group polls",
      "Polls that close themselves",
      "Text and code notes",
      "Reply and forward",
      "@Mention people or @channel",
      "Rich text formatting",
      "Link previews",
      "Improve text with AI",
      "Select many messages at once",
    ],
    accent: "#2F86B3",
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
    title: "One-to-One Voice & Video Calls",
    shortTitle: "Voice & Video",
    summary:
      "Start one-to-one audio or video calls with screen sharing, in-call chat, and noise suppression.",
    description:
      "Go from chat to a live conversation in two clicks. One-to-one calls support audio, video, screen sharing, in-call chat, and file sharing.",
    points: [
      "Voice calls",
      "Video calls",
      "Camera and mic check first",
      "Choose mic, camera & speaker",
      "Screen sharing",
      "Draw on the shared screen",
      "Chat and files in the call",
      "Reactions & raise hand",
      "Noise suppression",
      "Blur & custom backgrounds",
      "Keep chatting during a call",
      "Move the call to another device",
      "Reconnects by itself",
      "Live signal bars",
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
          "Yes. One-to-one voice and video calls support screen sharing, in-call chat, and file sharing.",
      },
    ],
    related: ["group-calls", "call-controls", "meetings"],
  },
  {
    id: "group-calls",
    number: "08",
    title: "Group Calls",
    shortTitle: "Group Calls",
    summary:
      "Group calls with screen sharing, reactions, and a host who keeps the call on track.",
    description:
      "Bring multiple teammates into a live Connect session. Collaborate with shared screens, reactions, and controls designed for productive team conversations.",
    points: [
      "Voice and video for the group",
      "Join a running call late",
      "Active-speaker highlight",
      "See who is in the call",
      "Add people during the call",
      "Host approves added people",
      "Raise hand & reactions",
      "Screen sharing",
      "Everyone can draw on it",
      "Chat and files in the call",
      "Blur & custom backgrounds",
      "Host can mute others",
      "Remove participants",
      "Hand over the host role",
      "End the call for everyone",
      "Call chat stays in the group",
    ],
    accent: "#17607F",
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
          "Yes. Group calls include live reactions and participant controls.",
      },
    ],
    related: ["voice-video", "call-controls", "meetings"],
  },
  {
    id: "call-controls",
    number: "09",
    title: "Call History & Missed Calls",
    shortTitle: "Call History",
    summary:
      "See every call you made or missed, and call back from the list.",
    description:
      "Stay in control of every call. Review your history, call people back, remove participants, hand over hosting, end the call for everyone, and draw on shared screens.",
    points: [
      "All, missed, incoming & outgoing",
      "Missed-call count",
      "Call back from the list",
      "Time and length of calls",
      "Search by name or group",
      "Filter by date",
      "See who joined group calls",
      "Open the chat from a call",
      "Delete one, several, or all",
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
          "Yes. Whoever is sharing can draw on the screen, and teammates in the call can draw on it too.",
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
      "Plan meetings with a built-in calendar and RSVPs, and let outside guests join with a one-time email code.",
    description:
      "Schedule meetings inside Connect with a calendar, shareable links, RSVP tracking, and guest invitations. Outside guests verify a one-time email code and wait in a lobby until the host starts the meeting.",
    points: meetingPhases.flatMap((phase) => phase.points),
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
          "Yes. Guests can be invited by email and join through OTP verification, then wait in a lobby until the host starts the meeting.",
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
      "Share files in chat, open them without downloading, and find them again with search and filters.",
    description:
      "Share documents securely in any conversation. Search across messages and files, filter by person or file type, and preview files without leaving Connect.",
    points: [
      "Drag, paste, or pick files",
      "5 files, 1 GB per message",
      "A message or voice clip per file",
      "Edit images before sending",
      "View-once photos & videos",
      "Upload progress, cancel & retry",
      "Preview photos, PDF, Excel & Word",
      "Zoom & rotate photos",
      "Play video and audio",
      "All chat files on one page",
      "Files tab in every chat",
      "Filter by type & date",
      "Search by person, chat & date",
      "Sent by you or shared with you",
      "Forward to 5 chats at once",
      "Download all as ZIP",
      "Downloads list with progress",
    ],
    accent: "#17607F",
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
      "Drafts save themselves, and messages go out at the time you choose.",
    description:
      "Write with confidence using automatic drafts, then send messages at the time you choose.",
    points: [
      "Automatic drafts",
      "A draft for every chat",
      "Scheduled send",
      "Tomorrow, Monday, or your own time",
      "Edit, send now, or cancel",
      "All drafts in one place",
    ],
    accent: "#E8C547",
    href: "/features/productivity",
    detailSlug: "productivity",
    benefits: [
      "Protect unfinished thoughts with auto-saved drafts",
      "Send updates at the time you choose",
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
    title: "To-dos & Reminders",
    shortTitle: "To-dos & Reminders",
    summary:
      "Set reminders on messages and keep a personal to-do list with its own reminders.",
    description:
      "Turn conversations into follow-through. Remind yourself about important messages, create personal to-dos, track status, and attach reminders so nothing slips.",
    points: [
      "Remind me on any message",
      "Create your own reminders",
      "Add a note to a reminder",
      "Personal to-do list",
      "Reminder on each to-do",
      "Improve wording with AI",
      "Overdue & completed filters",
      "Search and pick dates",
      "See your progress",
      "Card or list view",
    ],
    accent: "#0F4155",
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
          "Choose Remind me on a message and come back to it when you have time to reply.",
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
          "Yes. Use Remind me on any message, and add reminders to your personal to-dos too.",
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
      "Save and pin messages, favorite or archive chats, and browse each chat's files and links.",
    description:
      "Keep what matters close. Save messages, pin key ones in a chat, browse shared files and links, favorite the chats you use most, and archive the rest.",
    points: [
      "Search by person, group & date",
      "Unread and read filters",
      "Pin chats to the top",
      "Favorite chats",
      "Archived chats",
      "Saved messages",
      "Pinned messages",
      "Mark messages as unread",
      "Jump to any date",
      "Files & links tab",
      "Put your chat list in order",
    ],
    accent: "#3BB273",
    href: "/features/messaging",
    detailSlug: "messaging",
    benefits: [
      "Keep important messages one click away",
      "Surface channel essentials with pins",
      "Browse shared files and links without endless scrolling",
      "Archive quiet chats and favorite the ones you use daily",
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
      "Do Not Disturb, profile, chat appearance, and account security, set by each person.",
    description:
      "Every member sets up Connect to suit how they work: availability and custom status with expiry, quick presets, Do Not Disturb across devices, chat themes and wallpapers, plus a 6-digit PIN for the desktop app and signed-in device management.",
    points: [
      "Do Not Disturb on every device",
      "Profile & cover photo",
      "Dark mode",
      "Chat themes & wallpaper",
      "Bubble and seen-tick colours",
      "Hide message text in notifications",
      "Change your password",
      "6-digit PIN for the desktop app",
      "See and sign out your devices",
    ],
    accent: "#17607F",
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
      "Decide who can do what, how long messages can be changed, and which devices people can use.",
    description:
      "Admins decide how Connect runs across the company: who can create or delete groups and invite meeting guests, how long messages stay editable, whether read receipts show, which platforms and how many devices each member can use, and whether everyone must use two-factor sign-in.",
    points: [
      "Permissions for each member",
      "Who can create or delete groups",
      "Who can invite meeting guests",
      "Who can manage people",
      "Invite people by email",
      "Invite many people from a file",
      "Time limits to edit or delete",
      "Read receipts on or off",
      "Two-factor sign-in for everyone",
      "Web, desktop & mobile access",
      "Device limits per person",
      "Own rules for one member",
      "Access to group companies",
      "Switch between your companies",
      "First day of the week",
    ],
    accent: "#2F86B3",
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
      "rich-messages",
      "smart-inbox",
    ],
    mockupVariant: "messaging",
  },
  "voice-video": {
    title: "Voice & Video",
    headline: "Instant calls with clarity and control",
    description:
      "Move from chat to one-to-one audio or video with screen sharing, in-call collaboration, and call history.",
    featureIds: ["voice-video", "call-controls"],
    mockupVariant: "voice-video",
  },
  "group-calls": {
    title: "Group Calls",
    headline: "Group calls built for teamwork",
    description:
      "Bring the whole team into a live session with screen sharing, reactions, and participant controls.",
    featureIds: ["group-calls"],
    mockupVariant: "group-calls",
  },
  meetings: {
    title: "Meetings",
    headline: "Schedule, invite, and meet with guests securely",
    description:
      "Plan syncs with an in-app calendar, shareable links, RSVP tracking, and verified guest access.",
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
    title: "To-dos & Reminders",
    headline: "Reminders, to-dos, and scheduled messages",
    description:
      "Stay on top of work with message reminders, a to-do list, scheduled messages, and drafts.",
    featureIds: ["todos", "drafts"],
    mockupVariant: "productivity",
  },
  settings: {
    title: "Settings & Admin",
    headline: "Personal settings and admin controls",
    description:
      "Status presets, appearance, and account security for every member — plus permissions, message policies, platform access, and device limits for admins.",
    featureIds: ["availability", "personal-settings", "admin-controls"],
    mockupVariant: "settings",
  },
};
