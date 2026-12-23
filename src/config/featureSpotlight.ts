import type { ComponentType } from "react";
import {
  BellRing,
  Calendar,
  CheckSquare,
  FolderOpen,
  MessageSquare,
  Users,
  Video,
} from "lucide-react";

export type SpotlightId =
  | "chat"
  | "groups"
  | "vc"
  | "meetings"
  | "files"
  | "todos"
  | "reminders";

export type SpotlightFeature = {
  id: SpotlightId;
  label: string;
  icon: ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
};

/** Order: talk → organize → meet → share → follow up */
export const spotlightFeatures: SpotlightFeature[] = [
  {
    id: "chat",
    label: "Messages",
    icon: MessageSquare,
    eyebrow: "Messaging",
    title: "Messages that keep every conversation clear",
    description:
      "Direct messages, groups, and threads in one place, so teams can talk fast without losing context.",
    highlights: [
      "Direct & group messaging with live presence",
      "Threads that keep groups readable",
      "Rich messages, reactions, and mentions",
      "Smart search across chats and files",
    ],
  },
  {
    id: "groups",
    label: "Groups",
    icon: Users,
    eyebrow: "Team spaces",
    title: "Groups built for every team and project",
    description:
      "Create focused spaces with the right people and permissions — without messy email threads.",
    highlights: [
      "Groups for teams, projects, and announcements",
      "Group admin roles and permissions",
      "Limit who can post in a group",
      "Live presence across the team",
    ],
  },
  {
    id: "vc",
    label: "Calls",
    icon: Video,
    eyebrow: "Voice & video",
    title: "Jump from chat to a clear Connect call",
    description:
      "Start voice or video calls instantly with screen sharing, in-call chat, and controls built for work.",
    highlights: [
      "One-click voice & video calls",
      "Screen sharing for faster walkthroughs",
      "Group calls for team syncs",
      "In-call messaging without leaving the session",
    ],
  },
  {
    id: "meetings",
    label: "Meetings",
    icon: Calendar,
    eyebrow: "Scheduling",
    title: "Plan meetings without leaving Connect",
    description:
      "Schedule meetings, share invite links, track RSVPs, and invite guests from outside your company.",
    highlights: [
      "In-app calendar scheduling",
      "Meeting links and guest invites",
      "RSVP tracking for the whole team",
      "A reminder 10 minutes before the start",
    ],
  },
  {
    id: "files",
    label: "Files",
    icon: FolderOpen,
    eyebrow: "File sharing",
    title: "Share files securely and find them fast",
    description:
      "Drop files into chat, preview in-app, and search across conversations so the right document is always one click away.",
    highlights: [
      "Drag-and-drop secure file sharing",
      "In-app previews for common formats",
      "Smart search across chats and files",
      "A Files & links panel in every chat",
    ],
  },
  {
    id: "todos",
    label: "To-dos",
    icon: CheckSquare,
    eyebrow: "To-dos & Reminders",
    title: "Keep your next steps next to your chats",
    description:
      "Keep a personal to-do list beside your conversations, with due dates and reminders so nothing gets lost in the feed.",
    highlights: [
      "Personal to-dos with rich text",
      "Due dates and reminders",
      "Status tracking in one view",
      "Search and filter your list",
    ],
  },
  {
    id: "reminders",
    label: "Reminders",
    icon: BellRing,
    eyebrow: "Reminders",
    title: "Get reminded before anything slips by",
    description:
      "Set a reminder on any message, or create your own with a title, notes, date and time. See what is due today, overdue or done.",
    highlights: [
      "Remind me on any message",
      "Overdue, due today and upcoming filters",
      "Card and list view with search",
      "Mark complete and track progress",
    ],
  },
];
