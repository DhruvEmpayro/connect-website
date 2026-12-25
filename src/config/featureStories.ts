import type { DemoKey } from "@/components/features/demos";
import type { FeatureDetailSlug } from "@/config/features";
import { E2E_RELEASED, PLAN_BILLING_RELEASED } from "@/config/release";

export type Story = {
  eyebrow: string;
  /** Headline in two halves, shown one after the other. */
  headline: [string, string];
  lead: string;
  heroDemo: DemoKey;
  /** Product facts only — counts of things Connect actually ships. */
  facts: { value: string; label: string }[];
  problems: { issue: string; impact: string; fix: string }[];
  capabilities: { title: string; text: string; demo: DemoKey; bullets: string[] }[];
  /** Heading over the steps: where they start and where they end. */
  flowTitle: string;
  flow: { title: string; text: string }[];
};

export const featureStories: Record<FeatureDetailSlug, Story> = {
  messaging: {
    eyebrow: "Messaging",
    headline: ["Conversations that move", "work forward."],
    lead: "DMs, groups, threads, voice messages, polls, broadcasts, and a full set of message tools, all in one workspace your company controls.",
    heroDemo: "chat",
    facts: [
      { value: "7", label: "inbox tabs: All, DMs, Groups, Threads, Saved, Scheduled, Broadcast" },
      { value: "14", label: "message actions, from reply to remind me" },
      { value: "Live", label: "typing, presence & seen receipts" },
      { value: "AES-256", label: "encrypted message content" },
    ],
    problems: [
      { issue: "“Did anyone even read my message?”", impact: "People chase updates over calls and email.", fix: "Seen ticks, seen-by lists, and message info show exactly who read it." },
      { issue: "Important replies drown in busy groups", impact: "Decisions get lost; context restarts every day.", fix: "Threads keep each side topic together, with unread reply badges." },
      { issue: "Team chat lives on personal messaging apps", impact: "Company data leaves the company with every resignation.", fix: "A company-owned, organization-isolated workspace where admins control access and policies." },
      { issue: "Announcements spam everyone", impact: "Groups get muted — and the next critical update is missed.", fix: "Broadcast lists deliver to each person privately, and replies come back one-to-one." },
    ],
    capabilities: [
      { title: "Live conversations", text: "Direct messages and group chats with typing indicators, online status, @mentions, and reactions.", demo: "chat", bullets: ["Direct & group chats", "@user and @channel mentions", "Typing & seen receipts"] },
      { title: "Say it or show it", text: "Record a voice message and see who has played it. Send photos, videos, and files, or a photo that opens only once.", demo: "voice", bullets: ["Voice messages", "Photos, videos & files", "View-once media"] },
      { title: "Write it your way", text: "Make words bold, add lists, quotes, and emoji. Links show a preview, and long text or code is shared as a tidy note.", demo: "write", bullets: ["Bold, lists & quotes", "Link previews", "Text & code notes"] },
      { title: "Threads that keep context", text: "Reply in a side panel without leaving the chat, and share a reply back to the group when everyone needs it.", demo: "thread", bullets: ["Thread side panel", "Also send to #channel", "Unread reply badges"] },
      { title: "Every message tool you need", text: "Reply, react, edit, delete, forward, copy, pin, save, mark as unread, or set a reminder, straight from the message.", demo: "actions", bullets: ["Quick reactions", "Pin, save & remind me", "Forward & multi-select"] },
      { title: "Send it later", text: "Write now and let it go out at the right time. A message you have not finished is saved as a draft by itself.", demo: "schedule", bullets: ["Tomorrow 9 AM or your own time", "Edit, send now, or cancel", "Drafts saved for every chat"] },
      { title: "Group polls", text: "Ask the group, set a time for the poll to close on its own, and see who voted for what.", demo: "poll", bullets: ["Up to 10 options", "Auto-close & multi-answer", "See who voted"] },
      { title: "Groups you control", text: "Give a member admin rights and choose what they may do. For announcements, let only the host write.", demo: "groupadmin", bullets: ["Admins with chosen rights", "Only host can message", "Hand the group over"] },
      { title: "Broadcast lists", text: "Send one update to up to 100 people. Each gets it as a private message, and replies come back only to you.", demo: "broadcast", bullets: ["Up to 100 people", "Delivered privately", "Replies stay one-to-one"] },
      { title: "Improve with AI", text: "Write it rough, then let AI make it clearer or more professional. Your @mentions and emoji stay as they are.", demo: "ai", bullets: ["Clearer or Professional", "Keeps mentions & emoji", "Ctrl+Z to undo"] },
      { title: "Find any message", text: "Search by person, group, or date, and open the chat right at that message. Or jump to any day in a long chat.", demo: "search", bullets: ["Search by person, group & date", "Jump to any date", "Pins and files in their own tabs"] },
      { title: "A chat list in order", text: "Pin the chats you need, mute the busy ones, and archive the old ones. One tap shows only the unread.", demo: "chatlist", bullets: ["Pin & favorite chats", "Mute or archive", "All, unread, or read"] },
      { title: "One inbox for all activity", text: "Mentions, thread replies, reactions, and group adds in one list. Open any item right at its message.", demo: "activity", bullets: ["Filter by type", "All / Unread view", "Mark all as read"] },
    ],
    flowTitle: "From first message to final decision.",
    flow: [
      { title: "Choose who to talk to", text: "Open a direct message with a teammate, or create a group for a team or project." },
      { title: "Write it and send", text: "Type a message, record a voice note, or attach files. AI can polish the wording first." },
      { title: "Talk it through", text: "Teammates react and reply. Side topics move into a thread, so the main chat stays easy to follow." },
      { title: "Decide and keep it", text: "Settle it with a poll in the group, then pin the result, save it, or set a reminder." },
    ],
  },
  "voice-video": {
    eyebrow: "Voice & Video",
    headline: ["From chat to face-to-face", "in one click."],
    lead: "One-to-one voice and video calls with screen sharing, drawing, noise suppression, background effects, and call history.",
    heroDemo: "screenshare1to1",
    facts: [
      { value: "1-click", label: "call from any conversation" },
      { value: "Always on", label: "noise suppression" },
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
      { title: "Check before you call", text: "See your camera, pick your mic, and test your speaker first, so the call starts right.", demo: "prejoin", bullets: ["Camera preview", "Mic & speaker picker", "Start with camera on or off"] },
      { title: "One-to-one voice & video", text: "Call anyone straight from your chat with them. Start with voice, and turn your camera on whenever you like.", demo: "call", bullets: ["1 click from the chat", "Voice or video", "Live call timer"] },
      { title: "Rings on every device", text: "A call rings on desktop, web, and phone. Answer on one, and the others stop. If the person you call is busy, you know at once.", demo: "incoming", bullets: ["Desktop, web & phone", "Accept or decline", "Missed-call notification"] },
      { title: "Share your screen and draw on it", text: "Show your screen or one window, and draw on it to point at exactly what you mean.", demo: "annotate", bullets: ["Screen or window", "Draw while you talk", "Let the other person draw"] },
      { title: "React and chat in the call", text: "Send a reaction, raise a hand, or drop a link or file in the call chat without breaking the conversation.", demo: "incall", bullets: ["Floating reactions", "Raise hand", "Chat & files in the call"] },
      { title: "Keep working while you talk", text: "Make the call small and open any chat. The call goes on in a bar at the bottom of Connect.", demo: "callbar", bullets: ["Open any other chat", "Call bar at the bottom", "Back to the call in one click"] },
      { title: "Move the call to another device", text: "Leaving your desk? Open Connect on your laptop or in another browser, press Switch here, and the call moves over.", demo: "calldevice", bullets: ["One press on Switch here", "Same call goes on", "No second ring"] },
      { title: "Noise suppression", text: "Keyboards, fans, and traffic are filtered out on every call. There is nothing to turn on.", demo: "noise", bullets: ["Always on", "Keeps your voice", "Nothing to install"] },
      { title: "Background effects", text: "Blur your room a little or a lot, choose a virtual background, or use your own image.", demo: "background", bullets: ["Background blur", "Virtual backgrounds", "Your own image"] },
      { title: "Reconnects by itself", text: "Signal bars show your connection, and if it drops, Connect brings you back into the same call.", demo: "reconnect", bullets: ["Live signal bars", "Automatic reconnect", "No need to rejoin"] },
      { title: "The call stays in the chat", text: "When you hang up, a call card stays in the chat. Open it to find the links and files you shared.", demo: "callcard", bullets: ["How long you talked", "Links & files kept", "Opens in one click"] },
      { title: "Call history", text: "Every call with its time, length, and type. Search by name, filter by type or date, and call back in one click.", demo: "history", bullets: ["All, missed, incoming, outgoing", "One-click call back", "Delete your own history"] },
    ],
    flowTitle: "From chat to call, and back again.",
    flow: [
      { title: "Press Connect", text: "Open the chat with your teammate and start a voice or video call from its header." },
      { title: "Check camera and mic", text: "See yourself first, pick your mic and speaker, and blur your background if you like." },
      { title: "They pick up", text: "The call rings on their desktop, web, and phone. They answer on whichever is closest." },
      { title: "Talk and show", text: "Share your screen, draw on it, and send links or files in the call chat." },
      { title: "Hang up, stay in the chat", text: "A call card with the duration stays in the chat. If they missed it, they can call back in one click." },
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
      { issue: "Everyone talks over each other", impact: "Quiet voices never get heard, and calls overrun.", fix: "Raise hand and the active-speaker highlight bring order." },
      { issue: "Links shared in a call disappear", impact: "“Can someone resend that doc?”", fix: "The call chat stays in the group's conversation after the call." },
      { issue: "The host has to leave early", impact: "The call falls apart in the middle.", fix: "The host hands the role to someone else, and the call goes on." },
      { issue: "Unwanted people join", impact: "Confidential discussions leak.", fix: "The host approves people others invite and can remove anyone." },
    ],
    capabilities: [
      { title: "The whole group on one screen", text: "Everyone appears in one grid, and whoever is speaking is highlighted. Click anyone to see them bigger.", demo: "groupcall", bullets: ["Participant grid", "Active-speaker highlight", "Voice or video"] },
      { title: "Join when you can", text: "Missed the ring? The call shows Join in the group for as long as it runs, so you can come in late.", demo: "latejoin", bullets: ["Join button in the group", "Come back any time", "Camera & mic check first"] },
      { title: "Add more people", text: "Need someone else? Pick people from your company, even outside the group, and they get the call.", demo: "addpeople", bullets: ["Search your company", "Add many at once", "See who is busy"] },
      { title: "One at a time, not all at once", text: "Raise a hand to speak, react without interrupting, and see everyone in the people list.", demo: "incall", bullets: ["Raise hand", "Floating reactions", "People list"] },
      { title: "Chat while you talk", text: "Send messages, links, and files during the call. After it ends, they are still in the group.", demo: "callchat", bullets: ["Files, replies & reactions", "Chat stays in the group", "Opens from the call card"] },
      { title: "Host controls", text: "Approve people others invite, mute a noisy mic, or remove someone. End the call for all, or hand over the host role.", demo: "host", bullets: ["Approve invites", "Mute or remove", "Hand over host"] },
      { title: "Present to everyone", text: "Share your screen and draw on it while the team watches. You decide whether others can draw too.", demo: "screenshare", bullets: ["Screen sharing", "Draw on the screen", "Presenter decides who draws"] },
      { title: "Your room stays private", text: "Blur your room, choose a virtual background, or use your own image, before or during the call.", demo: "background", bullets: ["Background blur", "Virtual backgrounds", "Your own image"] },
      { title: "Keep working on the call", text: "Make the call small and use your chats and files. Or press Switch here on another device to move it there.", demo: "callbar", bullets: ["Use chats & files", "Call bar at the bottom", "Move to another device"] },
      { title: "Nobody gets dropped", text: "If someone's network fails, they are brought back into the same call without being invited again.", demo: "reconnect", bullets: ["Signal for each person", "Automatic reconnect", "Noise suppression"] },
    ],
    flowTitle: "From group chat to group call.",
    flow: [
      { title: "Start it from the group", text: "Press Connect in the group's header. Every member gets the call, with no link to share." },
      { title: "Members join", text: "Anyone who was busy sees Join in the group and can come in while the call is running." },
      { title: "Bring in others", text: "Add more people from the People panel. If someone else invites them, the host approves first." },
      { title: "Work on it together", text: "One person shares a screen, others raise a hand, react, and add links in the call chat." },
      { title: "End it or hand it over", text: "The host ends the call for everyone, or passes the host role on and leaves." },
      { title: "Find it in the group", text: "A call card and the call chat stay in the group, so nobody asks for that link again." },
    ],
  },
  meetings: {
    eyebrow: "Meetings",
    headline: ["Meetings scheduled,", "guests verified."],
    lead: "Schedule in three steps, see who is coming, and let outside guests in only after an email code.",
    heroDemo: "wizard",
    facts: [
      { value: "3-step", label: "scheduling wizard" },
      { value: "RSVP", label: "accept / decline tracking" },
      { value: "OTP", label: "verified outside guests" },
      { value: "Lobby", label: "guests wait until the host starts" },
    ],
    problems: [
      { issue: "Scheduling lives in a separate tool", impact: "Invites, links, and chat are scattered everywhere.", fix: "Schedule from Connect, right next to the conversation." },
      { issue: "No idea who's actually coming", impact: "Meetings start late, waiting for no-shows.", fix: "Live RSVP counts on every meeting card." },
      { issue: "Anyone with the link can walk in", impact: "Client meetings get uninvited guests.", fix: "Guests verify by email OTP, then wait in a lobby until the host starts." },
      { issue: "The organizer is on leave", impact: "The meeting gets cancelled.", fix: "Transfer the meeting host to a teammate." },
    ],
    capabilities: [
      { title: "Schedule in three steps", text: "Add a title and agenda, pick the date and the people, then review and send. AI can polish the agenda for you.", demo: "wizard", bullets: ["Details, people, review", "Up to 60 minutes", "Up to 100 people"] },
      { title: "Calendar and replies", text: "See your meetings as a calendar or a list, and see who has accepted, declined, or not answered yet.", demo: "calendar", bullets: ["Calendar & list views", "Accept or decline", "Every reply on the card"] },
      { title: "Find any meeting", text: "Search your meetings, or show only the ones you host, the invites you still have to answer, or the ones that are over.", demo: "meetingfind", bullets: ["Search your meetings", "Upcoming & past", "Filter by status"] },
      { title: "Everyone is reminded", text: "Ten minutes before the start, the host and the team get an alert in Connect, and outside guests get an email.", demo: "meetingalert", bullets: ["Reminder 10 minutes before", "Email for guests", "Open it from the alert"] },
      { title: "Start, join, and share", text: "The host starts it, up to 15 minutes early. The card then shows it is live, how much time is left, and a link to copy.", demo: "meetinglive", bullets: ["Start 15 minutes early", "Time left on the card", "Copy the meeting link"] },
      { title: "Safe entry for guests", text: "A guest confirms a code sent to their email, checks the camera and mic, and waits in the lobby until the host starts.", demo: "guest", bullets: ["One-time email code", "Camera & mic check", "Waiting lobby"] },
      { title: "All your call tools", text: "Share your screen, raise a hand, react, and chat, for teammates and guests alike. Teammates can also draw on the shared screen.", demo: "screenshare", bullets: ["Screen sharing", "Raise hand & reactions", "Meeting chat"] },
      { title: "Add time while it is live", text: "Connect warns the host five minutes before the end. They can add time, up to 60 minutes in all, and nobody has to leave.", demo: "meetingtime", bullets: ["Add time while live", "Warning before the end", "5 to 30 more minutes"] },
      { title: "Change it or hand it over", text: "Edit a meeting before it starts, cancel it, or make a teammate the host. Everyone invited is told when a meeting is cancelled.", demo: "meetinghost", bullets: ["Edit or cancel", "Hand over the host role", "Cancel notice to everyone"] },
      { title: "Read its chat later", text: "Open a meeting that is over to see when it really ran, and read what was written in its chat.", demo: "meetingchat", bullets: ["Chat kept with the meeting", "Files and links shared", "Start and end time"] },
    ],
    flowTitle: "From an idea for a meeting to its notes.",
    flow: [
      { title: "Add the details", text: "Give it a title and agenda, then choose the date, time, and length, up to 60 minutes." },
      { title: "Invite people", text: "Pick teammates and add outside guests by email, up to 100 people in all." },
      { title: "See who is coming", text: "People accept or decline, and the meeting card counts the replies. Everyone is reminded 10 minutes before." },
      { title: "Let guests in", text: "Guests confirm a code from their email and wait in the lobby until the host starts the meeting." },
      { title: "Meet, and add time if needed", text: "Share screens and talk it through. The host can add time or hand the meeting over." },
      { title: "Keep the meeting chat", text: "After the meeting, open it again to read its chat and get the files shared in it." },
    ],
  },
  "file-sharing": {
    eyebrow: "Files",
    headline: ["Every file,", "found in seconds."],
    lead: "Share anything in the flow of chat, preview it in-app, edit images before sending, and find it later with powerful search filters.",
    heroDemo: "upload",
    facts: [
      { value: "5 files", label: "and 1 GB in one message" },
      { value: "In-app", label: "image, video & Office previews" },
      { value: ".zip", label: "download all in one click" },
      { value: "6", label: "smart search filters" },
    ],
    problems: [
      { issue: "“Where is that file you sent?”", impact: "People ask again, and the same file is sent five times.", fix: "Every chat has a Files & links tab, and the Files page brings them all together." },
      { issue: "Downloading just to peek", impact: "Desktops fill with duplicate files.", fix: "Preview images, video, and documents in-app." },
      { issue: "Searching email for an attachment", impact: "15 minutes lost, every single time.", fix: "Search by sender, people, chat, attachment, or date range." },
      { issue: "Big uploads block the conversation", impact: "People wait instead of working.", fix: "Uploads run in the background while you keep chatting." },
    ],
    capabilities: [
      { title: "Drop it in the chat", text: "Send up to 5 files, 1 GB in total, in one message. They upload in the background while you keep chatting.", demo: "upload", bullets: ["Drag, paste, or pick", "Uploads in the background", "Download all as ZIP"] },
      { title: "Add a word to every file", text: "Look the files over before they go. Write a message or record a voice clip for each one, and it arrives with its file.", demo: "filenote", bullets: ["A message for each file", "Voice clip on a file", "Add or remove files"] },
      { title: "Fix images before you send", text: "Crop, rotate, or draw on a picture first, and send photos or videos that can be opened only once, in the mobile app.", demo: "editor", bullets: ["Crop & rotate", "Draw & highlight", "View-once media"] },
      { title: "Follow every upload", text: "See how far each file is, or stop the upload. If the internet drops, press Retry. There is no need to pick the files again.", demo: "fileprogress", bullets: ["Progress for each file", "Cancel while it uploads", "Retry in one click"] },
      { title: "Open it without downloading", text: "Look at photos, PDFs, spreadsheets, and Word files, or play video and audio, right inside Connect.", demo: "filepreview", bullets: ["PDF, Excel & Word", "Zoom & rotate photos", "Arrow keys for the next file"] },
      { title: "Every file on one page", text: "The Files page collects the files from all your chats. Each chat also has its own Files & links tab.", demo: "filespage", bullets: ["Sent by you or shared with you", "Images, videos, audio, documents", "Grid or list"] },
      { title: "Find any file again", text: "Search by who sent it, which chat it was in, or when. Put the filters together to get to the right one.", demo: "search", bullets: ["from: / with: / in:", "Has a file", "Date ranges"] },
      { title: "Pass it on", text: "Forward a file to up to 5 people or groups at once, and add a note of your own. There is nothing to download or upload again.", demo: "fileforward", bullets: ["Up to 5 chats at once", "Add your own note", "No second upload"] },
      { title: "Protected by default", text: "Files travel encrypted and stay inside your organization's own separate workspace.", demo: "encryption", bullets: ["Encrypted on the way", "Separate for each company", "Admins choose platforms"] },
    ],
    flowTitle: "From sent to found in seconds.",
    flow: [
      { title: "Attach", text: "Drag in, paste, or pick up to 5 files, 1 GB in total." },
      { title: "Check and edit", text: "Look them over first. Crop, rotate, or draw on an image, or make it view-once." },
      { title: "Send and keep working", text: "Big files upload in the background, with their progress on the message." },
      { title: "Open without downloading", text: "Images, video, audio, PDFs, spreadsheets, and Word files open right in Connect." },
      { title: "Find it later", text: "Look in the Files page or the chat's Files & links tab, or search by person, chat, or date." },
    ],
  },
  productivity: {
    eyebrow: "To-dos & Reminders",
    headline: ["Never drop", "a follow-up again."],
    lead: "Reminders on messages, a personal to-do list, messages that send themselves later, and drafts that are never lost.",
    heroDemo: "schedule",
    facts: [
      { value: "Remind me", label: "on any message" },
      { value: "To-dos", label: "with their own reminders" },
      { value: "Later", label: "send at the time you choose" },
      { value: "Auto-save", label: "a draft for every chat" },
    ],
    problems: [
      { issue: "“I'll reply later” — and never do", impact: "Requests silently expire in chat history.", fix: "Use Remind me on the message, and Connect brings it back on time." },
      { issue: "Messaging a team in another timezone at 2 AM", impact: "Pings at night, ignored in the morning.", fix: "Schedule the message for their 9 AM." },
      { issue: "Half-written replies disappear", impact: "Rewriting thoughts wastes time.", fix: "Drafts save automatically for every conversation." },
      { issue: "Tasks tracked on sticky notes", impact: "Commitments made in chat are forgotten.", fix: "A personal to-do list with reminders, right next to your chats." },
    ],
    capabilities: [
      { title: "Remind me about this", text: "Set a date and time on any message and add a note. You can move or remove the reminder later.", demo: "reminder", bullets: ["On any message", "Your own date & time", "Add a note"] },
      { title: "All your reminders", text: "Reminders from messages and ones you create yourself, together on one page. Complete, edit, or delete them there.", demo: "reminders", bullets: ["Create your own reminder", "Open the message again", "Card or list view"] },
      { title: "Reminded on time", text: "A notification arrives when it is time. Open it to see the full to-do, then complete it or change its reminder.", demo: "reminderalert", bullets: ["In Connect and on your phone", "Opens the right item", "Complete or reopen"] },
      { title: "Your to-do list", text: "Write down what you need to do, and let AI improve the wording. Only you can see your list.", demo: "todos", bullets: ["Bold, links & numbered steps", "Enhance with AI", "Edit or delete any time"] },
      { title: "A reminder on any to-do", text: "Give a to-do its own date and time. When plans change, move the reminder or remove it.", demo: "todoreminder", bullets: ["Reminder on each to-do", "Change or remove it", "Overdue ones turn red"] },
      { title: "Find what is due", text: "Filter your to-dos and reminders, pick dates, or search. The progress bar shows how much is done.", demo: "todofilter", bullets: ["In progress, completed & overdue", "Search & date range", "Progress at a glance"] },
      { title: "Send it later", text: "Schedule a message for the right moment. Unfinished ones are saved as drafts by themselves.", demo: "schedule", bullets: ["Tomorrow 9 AM or your own time", "Edit, send now, or cancel", "Drafts saved for every chat"] },
    ],
    flowTitle: "From “remind me” to done.",
    flow: [
      { title: "Catch it", text: "See a message you must act on? Use Remind me. For anything else, write a to-do." },
      { title: "Choose when", text: "Set the date and time, and add a short note so you remember why." },
      { title: "Get reminded", text: "A notification arrives on time and takes you back to the message or the to-do." },
      { title: "Tick it off", text: "Mark it completed, or move it to a new time. Anything overdue stays easy to find." },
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
      { title: "Availability & status", text: "Show that you are active or away, or set a status with an emoji that clears itself.", demo: "status", bullets: ["Active or away", "In a meeting, Focusing, Out for lunch", "Clears itself on time"] },
      { title: "Appearance & wallpaper", text: "Choose a chat theme, a wallpaper or your own photo, and the colours of your message bubbles.", demo: "appearance", bullets: ["8 chat themes", "Your own wallpaper", "Bubble & seen-tick colours"] },
      { title: "Account security", text: "Change your password, add a 6-digit PIN, and see every device you are signed in on. Admins can make two-factor sign-in a must for everyone.", demo: "securitySettings", bullets: ["Change your password", "6-digit PIN", "Sign out other devices", "Two-factor for the whole company"] },
      { title: "Member permissions", text: "Decide who can create groups, invite guests, manage people, and use your other companies.", demo: "permissions", bullets: ["Set for each member", "Guests & employees", "Access to group companies"] },
      { title: "Message policies", text: "Decide how long people can edit or delete what they sent, separately for direct and group chats, and who sees read receipts.", demo: "policies", bullets: ["30 minutes to 24 hours", "Direct & group separately", "Read receipts"] },
      { title: "Device & platform access", text: "Choose where people can use Connect, and on how many browsers, computers, and phones.", demo: "platforms", bullets: ["Web, desktop & mobile", "Device limits", "For everyone or one member"] },
      { title: "General settings", text: "Hide the message text in notifications, and turn on Do Not Disturb to pause them all. Admins choose the first day of the week for calendars.", demo: "general", bullets: ["Private notifications", "Do Not Disturb", "First day of the week"] },
      { title: "Your profile", text: "Add a photo and a cover, and see your name, designation, and contact details in one place.", demo: "profile", bullets: ["Profile & cover photo", "Name & nickname", "Designation & phone"] },
      ...(E2E_RELEASED
        ? [{ title: "Chat backup", text: "Your messages are backed up on their own. Open them on a new device with your account password or a backup code.", demo: "backup" as const, bullets: ["Backs up on its own", "One-time backup codes", "Use your PIN"] }]
        : []),
      ...(PLAN_BILLING_RELEASED
        ? [{ title: "Plan & billing", text: "Companies on a Connect plan can see it, add users, set up autopay, and download every GST invoice.", demo: "billing" as const, bullets: ["Add users any time", "Autopay for each bill", "GST invoices"] }]
        : []),
    ],
    flowTitle: "From company rules to your own style.",
    flow: [
      { title: "Admins set who can do what", text: "Decide who can create groups, invite guests, and manage people, member by member." },
      { title: "Set the message rules", text: "Choose how long messages can be edited or deleted, and whether read receipts are shown." },
      { title: "Limit devices and platforms", text: "Allow web, desktop, or mobile, and cap how many devices each person can use." },
      { title: "Everyone secures their sign-in", text: "Members add an authenticator app and a PIN, and can sign out devices they no longer use." },
      { title: "Everyone makes it their own", text: "Members set their status, Do Not Disturb, chat theme, and wallpaper." },
    ],
  },
};
