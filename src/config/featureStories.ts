import type { DemoKey } from "@/components/features/demos";
import type { FeatureDetailSlug } from "@/config/features";

export type Story = {
  eyebrow: string;
  /** Headline split so the second half gets the shimmer accent. */
  headline: [string, string];
  lead: string;
  heroDemo: DemoKey;
  /** Product facts only — counts of things Connect actually ships. */
  facts: { value: string; label: string }[];
  problems: { issue: string; impact: string; fix: string }[];
  capabilities: { title: string; text: string; demo: DemoKey; bullets: string[] }[];
  flow: { title: string; text: string }[];
};

export const featureStories: Record<FeatureDetailSlug, Story> = {
  messaging: {
    eyebrow: "Messaging",
    headline: ["Conversations that move", "work forward."],
    lead: "DMs, groups, threads, polls, broadcasts, and a full set of message tools — live, organized, and protected in one workspace.",
    heroDemo: "chat",
    facts: [
      { value: "7", label: "inbox tabs: All, DMs, Groups, Threads, Saved, Scheduled, Broadcast" },
      { value: "14", label: "message actions, from reply to remind me" },
      { value: "Live", label: "typing, presence & seen receipts" },
      { value: "AES-256", label: "encrypted message content" },
    ],
    problems: [
      { issue: "“Did anyone even read my message?”", impact: "People chase updates over calls and email.", fix: "Seen ticks, seen-by lists, and message info show exactly who read it." },
      { issue: "Important replies drown in busy groups", impact: "Decisions get lost; context restarts every day.", fix: "Threads keep side-discussions nested, with unread reply badges." },
      { issue: "Team chat lives on personal WhatsApp", impact: "Company data leaves the company with every resignation.", fix: "A company-owned, organization-isolated workspace where admins control access and policies." },
      { issue: "Announcements spam everyone", impact: "Groups get muted — and the next critical update is missed.", fix: "Broadcast lists deliver to each person privately, and replies come back one-to-one." },
    ],
    capabilities: [
      { title: "Live conversations", text: "Instant DMs and group chats with typing indicators, presence, @mentions, and reactions.", demo: "chat", bullets: ["Direct & group chats", "@user and @channel mentions", "Typing & seen receipts"] },
      { title: "Threads that keep context", text: "Reply in a side panel without leaving the chat, see \"3 new replies\" right under the message, and tick \"Also send to #channel\" to share a reply back.", demo: "thread", bullets: ["Thread side panel", "Also send to #channel", "Unread reply badges"] },
      { title: "Every message tool you need", text: "Hover for quick actions or open the ⋮ menu: reply, thread, react, edit, forward, copy, pin, save, remind me, mark unread, select, and message info.", demo: "actions", bullets: ["Quick reactions", "Pin, save & remind me", "Forward & multi-select"] },
      { title: "Polls & broadcasts", text: "Ask the group with up to 10 options, set an auto-close time, and see exactly who voted for what. Broadcast lists send one update privately to up to 100 people.", demo: "poll", bullets: ["Up to 10 options", "Auto-close & multi-answer", "See who voted"] },
      { title: "Improve with AI", text: "Write it rough, tap ✨ and pick Clearer or Professional. The rewrite lands right in your composer (and in thread replies, edits, captions and broadcasts), keeps your @mentions and emoji, and Ctrl+Z undoes it.", demo: "ai", bullets: ["Clearer or Professional", "Keeps mentions & emoji", "Ctrl+Z to undo"] },
      { title: "Activity that never misses a beat", text: "DMs, group messages, mentions, thread replies, reactions and group adds in one inbox. Filter by type, switch to Unread, and open any item right at the message.", demo: "activity", bullets: ["7 filters with unread counts", "All / Unread view", "Bulk mark read"] },
      { title: "Availability & status", text: "Go Active or Away, set a custom status with an emoji that clears itself, or pick a one-click preset like “Focusing · 2 hrs”.", demo: "presence", bullets: ["Active / Away", "Custom status with expiry", "Quick activity presets"] },
      { title: "Make it yours", text: "Pick from 8 chat themes, or set your own background colour, pattern or photo with dimming, plus sender, receiver and seen-tick colours. Dark mode is one click away.", demo: "personalize", bullets: ["8 chat themes", "Wallpaper & dimming", "Bubble & seen-tick colours"] },
    ],
    flow: [
      { title: "Start a chat", text: "Message a teammate or create a group. Attach files, record a voice note, or polish with AI." },
      { title: "Branch into a thread", text: "Reply in a thread to keep side talk out of the main chat, then follow it in the Threads tab." },
      { title: "Decide with a poll", text: "In groups, add up to 10 options and an optional auto-close time. Everyone sees who voted." },
      { title: "Pin, save, or remind", text: "Pin the decision, save it, or use Remind me so the outcome is never lost." },
    ],
  },
  "voice-video": {
    eyebrow: "Voice & Video",
    headline: ["From chat to face-to-face", "in one click."],
    lead: "Crystal-clear 1:1 voice and video calls with screen sharing, annotation, noise suppression, background effects, and call history.",
    heroDemo: "screenshare1to1",
    facts: [
      { value: "1-click", label: "call from any conversation" },
      { value: "Always-on", label: "AI noise suppression" },
      { value: "Blur", label: "+ virtual backgrounds" },
      { value: "Live", label: "network quality indicator" },
    ],
    problems: [
      { issue: "“Let me send you a Zoom link…”", impact: "Every quick question becomes a 5-minute setup.", fix: "Call straight from the chat — no links, no extra app." },
      { issue: "Explaining a bug over text takes 20 messages", impact: "Hours of back-and-forth for a 2-minute fix.", fix: "Share your screen and draw on it live on desktop." },
      { issue: "Background noise ruins important calls", impact: "Clients hear keyboards, traffic, and chatter.", fix: "Noise suppression runs on every call automatically." },
      { issue: "Missed calls vanish", impact: "Urgent callbacks fall through the cracks.", fix: "Call history with missed-call alerts and one-tap call back." },
    ],
    capabilities: [
      { title: "Pre-join preview", text: "Check your camera, mic and speaker before you walk in — switch devices in one click.", demo: "prejoin", bullets: ["Camera preview", "Mic & speaker picker", "Join muted or on camera"] },
      { title: "HD voice & video", text: "Crisp 1:1 audio and video straight from any chat, with a live call timer.", demo: "call", bullets: ["1-click from chat", "Voice or video", "Live call timer"] },
      { title: "Incoming call alerts", text: "Calls ring on desktop, web and phone. Answer anywhere — the rest stop ringing.", demo: "incoming", bullets: ["Rings on every device", "Accept / decline", "Missed-call notification"] },
      { title: "Screen share + annotation", text: "Present any screen and draw on it to point at exactly what matters. The presenter decides whether others can draw too.", demo: "annotate", bullets: ["Let others draw too", "Ink fades after 5 seconds", "Share a window or screen"] },
      { title: "React, raise hand & chat", text: "Floating reactions, raise hand, an in-call chat drawer and a people list — without leaving the call.", demo: "incall", bullets: ["Floating reactions", "Raise hand", "In-call chat & people drawer"] },
      { title: "Noise suppression", text: "Keyboards, fans and traffic are filtered out on every call — always on, nothing to set up.", demo: "noise", bullets: ["Always on", "Voice-only audio", "No plugin needed"] },
      { title: "Background effects", text: "Blur your room, pick a virtual background, or upload your own image.", demo: "background", bullets: ["Background blur", "Virtual backgrounds", "Upload your own image"] },
      { title: "Call history", text: "Every call logged with duration and type — call back missed calls instantly.", demo: "history", bullets: ["Missed-call alerts", "Call back", "Delete history"] },
      { title: "Built for real networks", text: "A live signal indicator shows your connection quality, and if the line drops, the call reconnects on its own.", demo: "reconnect", bullets: ["Live signal bars", "Auto reconnect", "No need to rejoin"] },
    ],
    flow: [
      { title: "Tap Connect", text: "Start a voice or video call from the chat header, right where the conversation already is." },
      { title: "Check your devices", text: "Preview your camera and mic, then connect. They get an incoming call to join or decline." },
      { title: "Work together live", text: "Share your screen, draw on it, raise a hand, react, and chat in the call thread." },
      { title: "Back in the chat", text: "A call card with the duration stays in the chat. Missed calls are in the Calls tab." },
    ],
  },
  "group-calls": {
    eyebrow: "Group Calls",
    headline: ["The whole team,", "live in one room."],
    lead: "Multi-person calls with active-speaker focus, raise hand, floating reactions, in-call threads, and host controls that keep sessions on track.",
    heroDemo: "groupcall",
    facts: [
      { value: "Live", label: "active-speaker highlight" },
      { value: "✋", label: "raise hand & reactions" },
      { value: "Host", label: "approve, remove & hand over" },
      { value: "Thread", label: "in-call chat drawer" },
    ],
    problems: [
      { issue: "Everyone talks over each other", impact: "Quiet voices never get heard; meetings overrun.", fix: "Raise hand and active-speaker focus bring order." },
      { issue: "Links shared in call chat disappear", impact: "“Can someone resend that doc?”", fix: "The in-call thread stays with the conversation afterwards." },
      { issue: "The host has to leave early", impact: "The call falls apart mid-discussion.", fix: "Hand host duties to anyone with one click." },
      { issue: "Unwanted people join", impact: "Confidential discussions leak.", fix: "Hosts approve invites and can remove participants." },
    ],
    capabilities: [
      { title: "Group voice & video", text: "Bring everyone in with a participant grid that follows who is speaking.", demo: "groupcall", bullets: ["Participant grid", "Active speaker", "Floating reactions"] },
      { title: "React, raise hand & chat", text: "Raise a hand to speak, react without interrupting, and keep links in the in-call chat drawer.", demo: "incall", bullets: ["Raise hand", "Floating reactions", "People drawer"] },
      { title: "Host controls", text: "Approve join requests, remove participants, end for all, and hand over host.", demo: "host", bullets: ["Invite approval", "Host handover", "End for everyone"] },
      { title: "Present together", text: "Share screens and annotate while the whole team watches.", demo: "screenshare", bullets: ["Screen sharing", "Annotation", "Presenter rail"] },
      { title: "Reliable on any network", text: "Reconnect automatically after a network drop and keep going.", demo: "reconnect", bullets: ["Network indicator", "Reconnect overlay", "Noise suppression"] },
    ],
    flow: [
      { title: "Start from the group", text: "Tap Connect in the group chat header. Once it is running, members see Join instead." },
      { title: "Add and approve", text: "Invite more people from the People panel. The host approves every request." },
      { title: "Collaborate live", text: "Share one screen at a time, raise hands, react, and chat in the call thread." },
      { title: "Wrap up", text: "The host ends it for everyone or hands over. A call card stays in the group." },
    ],
  },
  meetings: {
    eyebrow: "Meetings",
    headline: ["Meetings scheduled,", "guests verified."],
    lead: "A three-step scheduling wizard, calendar and list views, RSVP tracking, and secure guest join with email OTP and a host-controlled lobby.",
    heroDemo: "wizard",
    facts: [
      { value: "3-step", label: "scheduling wizard" },
      { value: "RSVP", label: "accept / decline tracking" },
      { value: "OTP", label: "verified outside guests" },
      { value: "Lobby", label: "host admits every guest" },
    ],
    problems: [
      { issue: "Scheduling lives in a separate tool", impact: "Invites, links, and chat are scattered everywhere.", fix: "Schedule from Connect, right next to the conversation." },
      { issue: "No idea who's actually coming", impact: "Meetings start late, waiting for no-shows.", fix: "Live RSVP counts on every meeting card." },
      { issue: "Anyone with the link can walk in", impact: "Client meetings get uninvited guests.", fix: "Guests verify by email OTP, then wait in a lobby for the host." },
      { issue: "The organizer is on leave", impact: "The meeting gets cancelled.", fix: "Transfer the meeting host to a teammate." },
    ],
    capabilities: [
      { title: "Schedule in three steps", text: "Details (title, agenda, date and time) → Participants → Review. Invite teammates and outside guests by email.", demo: "wizard", bullets: ["Guided wizard", "Outside guest invites", "Shareable link"] },
      { title: "Calendar & RSVPs", text: "See upcoming and past meetings in calendar or list view, track RSVPs live, and get a reminder 10 minutes before the start.", demo: "calendar", bullets: ["Calendar & list views", "Accept / decline", "10-minute reminder"] },
      { title: "Secure guest join", text: "Guests verify with a one-time code and wait in a lobby until the host admits them.", demo: "guest", bullets: ["Email OTP", "Waiting lobby", "Guest device preview"] },
      { title: "Host the session", text: "Admit guests, remove participants, add time while the meeting is live, or hand it over to a teammate. Afterwards, the meeting chat stays available as a transcript you can download as a PDF.", demo: "meetinghost", bullets: ["Edit, cancel & transfer", "Add time while live", "Transcript PDF"] },
    ],
    flow: [
      { title: "Add the details", text: "Give it a title and agenda, then choose the date, time, and duration (up to 60 minutes)." },
      { title: "Invite people", text: "Pick teammates and add outside guests by email, up to 100 people in all." },
      { title: "Accept the invite", text: "Invitees see a pending invite on the meeting card and tap Accept or Decline." },
      { title: "Join and host", text: "Guests verify with an email code and wait in the lobby until the host starts." },
    ],
  },
  "file-sharing": {
    eyebrow: "Files",
    headline: ["Every file,", "found in seconds."],
    lead: "Share anything in the flow of chat, preview it in-app, edit images before sending, and find it later with powerful search filters.",
    heroDemo: "upload",
    facts: [
      { value: "Background", label: "uploads with progress" },
      { value: "In-app", label: "image, video & Office previews" },
      { value: ".zip", label: "download all in one click" },
      { value: "6", label: "smart search filters" },
    ],
    problems: [
      { issue: "“Which version is the final one?”", impact: "Teams work off outdated files.", fix: "Every chat has a Files & links panel, and the Files hub brings them all together." },
      { issue: "Downloading just to peek", impact: "Desktops fill with duplicate files.", fix: "Preview images, video, and documents in-app." },
      { issue: "Searching email for an attachment", impact: "15 minutes lost, every single time.", fix: "Search by sender, people, chat, attachment, or date range." },
      { issue: "Big uploads block the conversation", impact: "People wait instead of working.", fix: "Uploads run in the background while you keep chatting." },
    ],
    capabilities: [
      { title: "Drag, drop, done", text: "Send up to 5 files (1 GB in total) per message with live progress, and download a message's files together as a ZIP.", demo: "upload", bullets: ["Background uploads", "Multi-file", "Download all (.zip)"] },
      { title: "Smart search", text: "Slack-style filters find the exact file or message across every chat.", demo: "search", bullets: ["from: / with: / in:", "has: file", "Date ranges"] },
      { title: "Edit before you send", text: "Crop, rotate, and draw on images in the attachment review screen.", demo: "editor", bullets: ["Crop & rotate", "Draw & highlight", "View-once media"] },
      { title: "Protected by default", text: "Files stay inside your organization's isolated, encrypted workspace.", demo: "encryption", bullets: ["Workspace isolation", "Encrypted storage", "Admin platform control"] },
    ],
    flow: [
      { title: "Attach in chat", text: "Drag, paste, or pick up to 5 files (1 GB in total) and review them before sending." },
      { title: "Send with progress", text: "Large files upload in the background with a live progress ring on the message." },
      { title: "Preview in place", text: "Open images, video, PDFs, audio, spreadsheets, and Word files without downloading." },
      { title: "Find and download", text: "Search the Files hub with filters, or download a message's attachments as one ZIP." },
    ],
  },
  productivity: {
    eyebrow: "To-dos & Reminders",
    headline: ["Never drop", "a follow-up again."],
    lead: "Auto-saved drafts, scheduled messages, message reminders, and to-dos with due dates — the work that comes out of chat, handled in chat.",
    heroDemo: "schedule",
    facts: [
      { value: "Auto", label: "drafts per conversation" },
      { value: "Scheduled", label: "send for every timezone" },
      { value: "Remind me", label: "on any message" },
      { value: "To-dos", label: "with due dates & status" },
    ],
    problems: [
      { issue: "“I'll reply later” — and never do", impact: "Requests silently expire in chat history.", fix: "Remind me on any message brings it back on time." },
      { issue: "Messaging a team in another timezone at 2 AM", impact: "Pings at night, ignored in the morning.", fix: "Schedule the message for their 9 AM." },
      { issue: "Half-written replies disappear", impact: "Rewriting thoughts wastes time.", fix: "Drafts save automatically for every conversation." },
      { issue: "Tasks tracked on sticky notes", impact: "Commitments made in chat are forgotten.", fix: "Personal to-dos with due dates and reminders, next to your chats." },
    ],
    capabilities: [
      { title: "Drafts & scheduled send", text: "Drafts save automatically; schedule any message and manage it from the Scheduled tab.", demo: "schedule", bullets: ["Auto-drafts", "Schedule send", "Edit, send now, cancel"] },
      { title: "Message reminders", text: "Snooze any message to the right moment and get a notification when it's due.", demo: "reminder", bullets: ["Quick presets", "Custom time", "Reminder workspace"] },
      { title: "To-dos", text: "Rich-text to-dos with due dates, status, reminders, and a detail drawer.", demo: "todos", bullets: ["Due dates", "Status tracking", "Reminders"] },
      { title: "Saved, pinned, findable", text: "Save messages, pin decisions, and find anything with search.", demo: "search", bullets: ["Saved tab", "Pins per chat", "Global search"] },
    ],
    flow: [
      { title: "Capture", text: "Use Remind me on any message, or create a reminder or to-do from scratch." },
      { title: "Schedule", text: "Use the arrow beside Send to pick Tomorrow at 9:00 AM or a custom time." },
      { title: "Get nudged", text: "A push and bell notification opens the message or to-do when it is due." },
      { title: "Close the loop", text: "Mark it complete in Reminders or To-dos, or reopen it any time." },
    ],
  },
  settings: {
    eyebrow: "Settings & Admin",
    headline: ["Your workspace,", "your rules."],
    lead: "Every member sets their own status, appearance, and sign-in security. Admins set the company rules — permissions, message policies, platforms, and device limits — in one place.",
    heroDemo: "permissions",
    facts: [
      { value: "6", label: "one-tap status presets with auto-expiry" },
      { value: "0–80%", label: "wallpaper dimming with your own image" },
      { value: "3", label: "platform policies: EMPAYRO & Connect, Connect only, EMPAYRO only" },
      { value: "2FA + PIN", label: "6-digit sign-in PIN on top of your password" },
    ],
    problems: [
      { issue: "“Are you free?” messages all day", impact: "Focus time gets broken by people checking in.", fix: "Status presets like “Focusing · 2 hrs” plus Do Not Disturb on every device." },
      { issue: "Anyone can create groups and invite outsiders", impact: "Dozens of duplicate groups and guests who shouldn't be there.", fix: "Per-member permissions for creating and deleting groups and inviting guests." },
      { issue: "Messages edited after the fact", impact: "Nobody trusts what was agreed in the chat.", fix: "Admins set edit and delete time windows for DMs and group chats." },
      { issue: "Accounts used on unknown devices", impact: "Company chats stay open on old phones and shared PCs.", fix: "Platform policy, per-device login limits, trusted devices, and remote sign-out." },
    ],
    capabilities: [
      { title: "Availability & status", text: "Active or Away, a custom status with expiry, and quick presets.", demo: "status", bullets: ["In a meeting · Focusing · Out for lunch", "Custom status with expiry", "Active / Away"] },
      { title: "Appearance & wallpaper", text: "Chat themes, colour, pattern or custom-image wallpapers, dimming, bubble and seen-tick colours.", demo: "appearance", bullets: ["Custom image wallpaper", "Dimming 0–80%", "Bubble & tick colours"] },
      { title: "Account security", text: "Two-factor sign-in with an authenticator app and recovery codes, a 6-digit PIN, a strong password policy, and every signed-in device in one list.", demo: "securitySettings", bullets: ["Two-factor sign-in", "6-digit PIN", "Trusted devices & sign-out"] },
      { title: "Member permissions", text: "A simple table to decide who can create or delete groups, invite guests, and manage employees and guests.", demo: "permissions", bullets: ["Per-member rights", "Employee, Guest, Workspace Member", "Access across group companies"] },
      { title: "Message policies", text: "Separate edit and delete windows for direct messages and for group channels — no limit, or anywhere from 30 minutes to 24 hours.", demo: "policies", bullets: ["DM edit/delete window", "Group edit/delete window", "Trustworthy records"] },
      { title: "Device & platform access", text: "Choose EMPAYRO & Connect, Connect only, or EMPAYRO only, and cap browser, desktop, and mobile logins.", demo: "platforms", bullets: ["Platform policy", "Login limits per device type", "Per-member access"] },
      { title: "General & notifications", text: "Read receipts for direct and group chats, guest invites, week-start day, and notifications on or off per module.", demo: "general", bullets: ["Read-receipt rules", "Week-start day", "Per-module notifications"] },
    ],
    flow: [
      { title: "Admin sets the rules", text: "Super Admins set member permissions, edit and delete limits, read receipts, and platform access." },
      { title: "Members personalize", text: "Everyone sets a status, Do Not Disturb, wallpaper, bubble colours, and hidden previews." },
      { title: "Accounts stay locked down", text: "Require authenticator 2FA, cap devices per member, and add a PIN on desktop." },
      { title: "Changes take effect", text: "Platform and device limits sign out sessions live. Other policies apply on next open." },
    ],
  },
};
