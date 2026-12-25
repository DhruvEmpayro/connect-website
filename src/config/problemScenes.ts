import {
  AlarmClock, Ban, Bell, BellOff, BellRing, CalendarCheck, CalendarClock, CalendarDays, CalendarX, Car, CheckCircle2, Circle, Clock, Crown, Eye, FileText, Hand, Image as ImageIcon,
  Keyboard, Laptop, Link2, LogOut, Mail, MessageSquare, MessagesSquare, Mic, MicOff, Monitor, MonitorUp, PenLine, Phone, PhoneMissed, Search, ShieldCheck, Smartphone, StickyNote, Target,
  Upload, UserCheck, UserPlus, Users, UserX, Video, Volume2, type LucideIcon,
} from "lucide-react";
import type { FeatureDetailSlug } from "@/config/features";

type Tone = "good" | "bad" | "plain";
export type SceneRow = { key?: boolean } & (
  | { kind: "message"; from?: string; text: string; meta?: string; seen?: boolean }
  | { kind: "item"; icon: LucideIcon; title: string; text: string; tag: string; tone: Tone }
  | { kind: "note"; text: string }
);
type Side = { title: string; rows: SceneRow[] };
/** One problem as a small screen: how it looks today, and the same moment in Connect. */
export type ProblemScene = { before: Side; after: Side };

const from = (name: string, text: string, meta?: string): SceneRow => ({ kind: "message", from: name, text, meta });
const me = (text: string, meta?: string, seen?: boolean): SceneRow => ({ kind: "message", text, meta, seen });
const note = (text: string): SceneRow => ({ kind: "note", text });
const item = (tone: Tone) => (icon: LucideIcon, title: string, text: string, tag: string): SceneRow => ({ kind: "item", icon, title, text, tag, tone });
const good = item("good");
const bad = item("bad");
const plain = item("plain");
/** The row that solves the problem: it lights up once Connect has passed over the screen. */
const key = (row: SceneRow): SceneRow => ({ ...row, key: true });

/** In the same order as `problems` in featureStories. */
export const problemScenes: Record<FeatureDetailSlug, ProblemScene[]> = {
  messaging: [
    {
      before: { title: "Project group", rows: [me("Client call moved to 4 PM"), me("Did everyone see this?"), note("No answer. Now calling each person…")] },
      after: { title: "Project group", rows: [me("Client call moved to 4 PM", "10:40", true), key(good(Eye, "Riya", "Read at 10:42", "Seen")), good(Eye, "Aman", "Read at 10:44", "Seen")] },
    },
    {
      before: { title: "Project group", rows: [from("Aman", "Should we go with design B?"), from("Neha", "Lunch, anyone?"), from("Kabir", "😂😂😂"), from("Aman", "Did someone answer me?")] },
      after: { title: "Project group", rows: [from("Aman", "Should we go with design B?"), key(good(MessagesSquare, "Thread: design B", "Riya: Yes, B is final.", "2 new")), from("Neha", "Lunch, anyone?")] },
    },
    {
      before: { title: "Personal chat app", rows: [from("Aman", "Here is the client price list"), note("Aman left the company"), bad(FileText, "Price list.xlsx", "Still on Aman's own phone", "Out of reach")] },
      after: { title: "Company workspace", rows: [from("Aman", "Here is the client price list"), key(good(FileText, "Price list.xlsx", "Stays in your company's workspace", "Safe")), good(ShieldCheck, "Who has access", "Your admin decides", "Controlled")] },
    },
    {
      before: { title: "All staff group", rows: [from("Admin", "Office is closed on Friday"), from("Kabir", "Ok 👍"), from("Riya", "Noted"), bad(BellOff, "Neha", "Too many messages", "Muted")] },
      after: { title: "Broadcast list", rows: [me("Office is closed on Friday", "Sent to all, one by one", true), key(good(Mail, "Neha", "Got it as a private message", "Delivered")), good(MessageSquare, "Riya replied", "Only you can see it", "Private")] },
    },
  ],
  "voice-video": [
    {
      before: { title: "Riya", rows: [me("Quick question, can we talk?"), me("Wait, sending you a link…"), from("Riya", "It asks me to install an app"), note("5 minutes later…")] },
      after: { title: "Riya", rows: [me("Quick question, can we talk?"), key(good(Video, "Video call with Riya", "Started from this chat", "Connected")), note("No link. No extra app.")] },
    },
    {
      before: { title: "Aman", rows: [me("The button is not working"), from("Aman", "Which button?"), me("The blue one, on the right"), from("Aman", "I see two blue ones…")] },
      after: { title: "Call with Aman", rows: [good(MonitorUp, "You share your screen", "Aman sees what you see", "Live"), key(good(PenLine, "You draw around the button", "No need to describe it", "Drawn")), from("Aman", "Ah, that one! Fixing it now.")] },
    },
    {
      before: { title: "Client call", rows: [bad(Keyboard, "Keyboard", "The client hears it", "Loud"), bad(Car, "Traffic", "The client hears it", "Loud"), from("Client", "Sorry, can you say that again?")] },
      after: { title: "Client call", rows: [plain(Keyboard, "Keyboard", "Filtered out", "Silent"), plain(Car, "Traffic", "Filtered out", "Silent"), key(good(Mic, "Your voice", "All the client hears", "Clear"))] },
    },
    {
      before: { title: "Your phone", rows: [bad(PhoneMissed, "Client called", "11:20, you were away", "No alert"), from("Client", "I called. Nobody called back.")] },
      after: { title: "Call history", rows: [plain(PhoneMissed, "Client", "Missed at 11:20", "Missed"), key(good(Phone, "Call back", "One tap from the list", "Connected")), from("Client", "Thanks for calling back so fast!")] },
    },
  ],
  "group-calls": [
    {
      before: { title: "Team call", rows: [from("Aman", "So I think we should…"), from("Neha", "Wait, one thing…"), from("Kabir", "No, listen first…"), bad(MicOff, "Riya", "Could not say a word", "Not heard")] },
      after: { title: "Team call", rows: [good(Volume2, "Aman", "Highlighted for everyone", "Speaking"), key(good(Hand, "Riya", "Raised a hand", "Next")), plain(Users, "Neha and Kabir", "Listening", "Waiting")] },
    },
    {
      before: { title: "After the call", rows: [bad(Link2, "Design doc", "The link was in the call", "Gone"), from("Neha", "Can someone resend that doc?"), from("Kabir", "I lost it too")] },
      after: { title: "Project group", rows: [note("Group call ended"), from("Aman", "Here is the design doc"), key(good(Link2, "Design doc", "Still here in the group's chat", "Open"))] },
    },
    {
      before: { title: "Team call", rows: [bad(LogOut, "Aman, the host", "Has to leave early", "Leaving"), note("The call ended for everyone"), from("Neha", "But we were not done!")] },
      after: { title: "Team call", rows: [plain(LogOut, "Aman", "Handed over, then left", "Left"), key(good(Crown, "Riya", "Is the host now", "New host")), good(Users, "Everyone else", "Still in the call", "Going on")] },
    },
    {
      before: { title: "Private call", rows: [bad(UserX, "Unknown person", "Nobody checked", "Joined"), from("Riya", "Who is that?"), from("Kabir", "They heard everything…")] },
      after: { title: "Private call", rows: [good(UserPlus, "Kabir", "Invited by Neha", "Asking"), key(good(UserCheck, "Host says yes", "Only then Kabir comes in", "Approved")), plain(UserX, "Unknown person", "The host can remove anyone", "Removed")] },
    },
  ],
  meetings: [
    {
      before: { title: "Three different apps", rows: [bad(CalendarDays, "The invite", "In a calendar tool", "Here"), bad(Link2, "The link", "Somewhere in an email", "There"), bad(MessageSquare, "The discussion", "In another chat app", "Elsewhere")] },
      after: { title: "Connect", rows: [me("Let's review this tomorrow"), key(good(CalendarCheck, "Project review", "Tomorrow, 11:00", "Scheduled")), note("Chat and meeting, side by side")] },
    },
    {
      before: { title: "Project review", rows: [bad(Circle, "Riya", "Coming or not?", "No idea"), bad(Circle, "Kabir", "Coming or not?", "No idea"), me("Shall we wait 10 more minutes?")] },
      after: { title: "Project review", rows: [key(good(CalendarCheck, "Tomorrow, 11:00", "Replies are counted live", "3 yes, 1 no")), good(CheckCircle2, "Riya", "Will be there", "Accepted"), plain(CalendarX, "Kabir", "Cannot make it", "Declined")] },
    },
    {
      before: { title: "Client meeting", rows: [bad(Link2, "Meeting link", "Forwarded to other people", "Open to all"), bad(UserX, "Uninvited guest", "Just walked in", "Inside"), from("Client", "Who else is here?")] },
      after: { title: "Client meeting", rows: [good(Mail, "1. Email code", "The guest proves who they are", "Verified"), good(Clock, "2. Lobby", "The guest waits outside", "Waiting"), key(good(UserCheck, "3. Start", "The host starts, the guest joins", "Joined"))] },
    },
    {
      before: { title: "Project review", rows: [bad(UserX, "Aman, the organizer", "On leave today", "Away"), bad(CalendarX, "Project review", "Nobody can run it", "Cancelled")] },
      after: { title: "Project review", rows: [plain(UserX, "Aman", "On leave today", "Away"), key(good(Crown, "Riya", "Took over from Aman", "New host")), good(CalendarCheck, "Project review", "Today, 11:00", "On time")] },
    },
  ],
  "file-sharing": [
    {
      before: { title: "Project group", rows: [from("Neha", "Where is that file you sent?"), me("Sending it again…"), from("Kabir", "Can you send it to me too?")] },
      after: { title: "Files & links", rows: [key(good(FileText, "Budget.xlsx", "Sent by you on Monday", "Open")), plain(ImageIcon, "Banner.png", "Sent by Riya", "Open"), plain(Link2, "Design doc", "Sent by Aman", "Open")] },
    },
    {
      before: { title: "Downloads folder", rows: [bad(FileText, "Report.pdf", "Downloaded to take a look", "Copy"), bad(FileText, "Report (1).pdf", "The same file", "Copy"), bad(FileText, "Report (2).pdf", "The same file again", "Copy")] },
      after: { title: "Project group", rows: [from("Riya", "Here is the report"), key(good(Eye, "Report.pdf", "Opens right in Connect", "Preview")), note("Nothing to download")] },
    },
    {
      before: { title: "Email inbox", rows: [bad(Search, "“contract”", "Hundreds of emails", "Too many"), bad(Mail, "Re: Re: Fwd: Files", "Not this one", "Wrong"), note("15 minutes later…")] },
      after: { title: "Search in Connect", rows: [good(Search, "From Riya, has a file, last week", "Three filters", "1 match"), key(good(FileText, "Contract.pdf", "Riya, last Tuesday", "Found"))] },
    },
    {
      before: { title: "Project group", rows: [bad(Upload, "Launch video.mp4", "Uploading…", "42%"), note("Wait until it is finished"), from("Riya", "Are you still there?")] },
      after: { title: "Project group", rows: [key(good(Upload, "Launch video.mp4", "Uploading in the background", "42%")), me("Meanwhile, here is the plan", "11:05", true), from("Riya", "Great, reading it now")] },
    },
  ],
  productivity: [
    {
      before: { title: "Client", rows: [from("Client", "Can you send the quote?"), me("I'll reply later"), note("3 days later: still no quote")] },
      after: { title: "Client", rows: [from("Client", "Can you send the quote?"), good(AlarmClock, "Remind me", "Today, 5:00 PM", "Set"), key(good(Bell, "Time to send the quote", "Opens this message again", "On time"))] },
    },
    {
      before: { title: "Overseas team", rows: [me("Please review this", "2:00 AM for them"), bad(BellRing, "Their phones", "Ring in the middle of the night", "Bad time"), note("Ignored in the morning")] },
      after: { title: "Overseas team", rows: [key(good(CalendarClock, "Write now, send later", "Goes out at their 9:00 AM", "Scheduled")), me("Please review this", "9:00 AM for them", true), from("Kabir", "Good morning! On it.")] },
    },
    {
      before: { title: "Client", rows: [me("Hi, about the contract, I think we…"), note("You opened another chat"), bad(PenLine, "Your message", "Write it all over again", "Lost")] },
      after: { title: "Client", rows: [note("You opened another chat"), key(good(PenLine, "Draft", "Hi, about the contract, I think we…", "Saved")), me("Hi, about the contract, I think we can sign today.", "3:10 PM", true)] },
    },
    {
      before: { title: "Sticky notes", rows: [bad(StickyNote, "Call the client", "Under the keyboard", "Lost"), bad(StickyNote, "Send the invoice", "Fell off the screen", "Forgotten")] },
      after: { title: "Your to-dos", rows: [good(CheckCircle2, "Call the client", "Ticked off", "Done"), key(good(AlarmClock, "Send the invoice", "Reminder at 4:00 PM", "In progress")), note("Right next to your chats")] },
    },
  ],
  settings: [
    {
      before: { title: "Your chats", rows: [from("Aman", "Are you free?"), from("Neha", "Free for 2 minutes?"), from("Kabir", "Hello? Are you there?")] },
      after: { title: "Your status", rows: [key(good(Target, "Focusing · 2 hrs", "Everyone sees it before they write", "On")), good(BellOff, "Do Not Disturb", "On every device", "On"), note("It clears itself after 2 hours")] },
    },
    {
      before: { title: "All groups", rows: [bad(Users, "Project Alpha", "Made by Aman", "Same"), bad(Users, "Project Alpha 2", "Made by Kabir", "Same"), bad(UserX, "Unknown guest", "Nobody knows who invited them", "Inside")] },
      after: { title: "Member permissions", rows: [good(Users, "Aman can create groups", "Set by the admin", "Allowed"), key(plain(Ban, "Kabir can invite guests", "Set by the admin", "Not allowed")), note("One clean group, only the right people")] },
    },
    {
      before: { title: "Aman", rows: [from("Aman", "The price is ₹50,000", "Monday"), from("Aman", "The price is ₹65,000", "Edited on Friday"), me("That is not what we agreed!")] },
      after: { title: "Aman", rows: [from("Aman", "The price is ₹50,000", "Monday"), key(good(Clock, "Editing closes after 30 minutes", "Set by the admin", "Closed")), me("As agreed on Monday. Thank you!", "Friday", true)] },
    },
    {
      before: { title: "Your account", rows: [bad(Smartphone, "Old phone", "Company chats still open", "Signed in"), bad(Monitor, "Shared PC", "Company chats still open", "Signed in")] },
      after: { title: "Your devices", rows: [good(Laptop, "Your laptop", "A device you trust", "Trusted"), key(plain(Smartphone, "Old phone", "Signed out from your laptop", "Signed out")), plain(Monitor, "Shared PC", "Over the device limit", "Blocked")] },
    },
  ],
};
