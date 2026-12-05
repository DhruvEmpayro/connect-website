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
  accent: string;
  soft: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};

/** Order: talk → organize → meet → share → follow up */
export const spotlightFeatures: SpotlightFeature[] = [
  {
    id: "chat",
    label: "Messages",
    icon: MessageSquare,
    accent: "#2563EB",
    soft: "#DBEAFE",
    eyebrow: "Messaging",
    title: "Messages that keep every conversation clear",
    description:
      "Direct messages, channels, and threads in one place — so teams can talk fast without losing context.",
    highlights: [
      "Direct & group messaging with live presence",
      "Threads that keep channels readable",
      "Rich messages, reactions, and mentions",
      "Smart search across chats and files",
    ],
    primaryCta: { label: "Explore Messages", href: "/features/messaging" },
    secondaryCta: { label: "All Features", href: "/features" },
  },
  {
    id: "groups",
    label: "Groups",
    icon: Users,
    accent: "#4F46E5",
    soft: "#E0E7FF",
    eyebrow: "Team spaces",
    title: "Groups built for every team and project",
    description:
      "Create focused spaces with the right people, permissions, and channels — without messy email threads.",
    highlights: [
      "One-click group creation",
      "Role-based permissions",
      "Broadcast and project groups",
      "Live presence across the team",
    ],
    primaryCta: { label: "Explore Groups", href: "/features/messaging" },
    secondaryCta: { label: "All Features", href: "/features" },
  },
  {
    id: "vc",
    label: "Calls",
    icon: Video,
    accent: "#7C3AED",
    soft: "#EDE9FE",
    eyebrow: "Voice & video",
    title: "Jump from chat to a clear Connect call",
    description:
      "Start voice or video calls instantly with screen sharing, in-call chat, and controls built for work.",
    highlights: [
      "One-click voice & video Connect calls",
      "Screen sharing for faster walkthroughs",
      "Group calls for team syncs",
      "In-call messaging without leaving the session",
    ],
    primaryCta: { label: "Explore Calls", href: "/features/voice-video" },
    secondaryCta: { label: "Group Calls", href: "/features/group-calls" },
  },
  {
    id: "meetings",
    label: "Meetings",
    icon: Calendar,
    accent: "#0891B2",
    soft: "#CFFAFE",
    eyebrow: "Scheduling",
    title: "Plan meetings without leaving Connect",
    description:
      "Schedule syncs, share invite links, track RSVPs, and keep every meeting tied to the conversation.",
    highlights: [
      "In-app calendar scheduling",
      "Meeting links and guest invites",
      "RSVP tracking for the whole team",
      "Reminders before the session starts",
    ],
    primaryCta: { label: "Explore Meetings", href: "/features/meetings" },
    secondaryCta: { label: "Book a Demo", href: "/contact" },
  },
  {
    id: "files",
    label: "Files",
    icon: FolderOpen,
    accent: "#DB2777",
    soft: "#FCE7F3",
    eyebrow: "File sharing",
    title: "Share files securely and find them fast",
    description:
      "Drop files into chat, preview in-app, and search across conversations so the right document is always one click away.",
    highlights: [
      "Drag-and-drop secure file sharing",
      "In-app previews for common formats",
      "Smart search across chats and files",
      "Pinned and saved documents per channel",
    ],
    primaryCta: { label: "Explore Files", href: "/features/file-sharing" },
    secondaryCta: { label: "All Features", href: "/features" },
  },
  {
    id: "todos",
    label: "Tasks",
    icon: CheckSquare,
    accent: "#059669",
    soft: "#D1FAE5",
    eyebrow: "Productivity",
    title: "Turn conversations into clear next steps",
    description:
      "Capture tasks from chat, assign owners, and keep follow-ups visible so work doesn’t get lost in the feed.",
    highlights: [
      "Create tasks from any conversation",
      "Assign owners and due dates",
      "Track progress in one workspace view",
      "Link tasks back to the original message",
    ],
    primaryCta: { label: "Explore Tasks", href: "/features/productivity" },
    secondaryCta: { label: "Book a Demo", href: "/contact" },
  },
  {
    id: "reminders",
    label: "Reminders",
    icon: BellRing,
    accent: "#EA580C",
    soft: "#FFEDD5",
    eyebrow: "Follow-ups",
    title: "Never miss a follow-up that matters",
    description:
      "Set reminders on messages and meetings so important replies and syncs stay on your radar.",
    highlights: [
      "Reminders on messages that need a reply",
      "Meeting nudges before the session starts",
      "Drafts and scheduled sends when timing matters",
      "Inbox tools that surface what needs action",
    ],
    primaryCta: { label: "Explore Reminders", href: "/features/productivity" },
    secondaryCta: { label: "View Security", href: "/security" },
  },
];
