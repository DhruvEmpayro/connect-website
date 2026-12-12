import type { ComponentType } from "react";
import {
  CalendarDays,
  FolderOpen,
  LayoutGrid,
  ListTodo,
  MessageSquare,
  Phone,
  SlidersHorizontal,
  Video,
} from "lucide-react";

export type NavLink = {
  label: string;
  href: string;
};

export type NavDropdownItem = NavLink & {
  description?: string;
  icon?: ComponentType<{ className?: string }>;
  accent?: string;
  soft?: string;
};

export type NavItem =
  | { type: "link"; label: string; href: string }
  | { type: "dropdown"; label: string; items: NavDropdownItem[] };

/** Connect is one product — nav surfaces features, not a separate Product menu. */
export const mainNav: NavItem[] = [
  {
    type: "dropdown",
    label: "Features",
    items: [
      {
        label: "All Features",
        href: "/features",
        description: "Every Connect capability in one workspace",
        icon: LayoutGrid,
        accent: "#1E5BB8",
        soft: "#E8F1FC",
      },
      {
        label: "Messages",
        href: "/features/messaging",
        description: "Direct messages, groups, and threads",
        icon: MessageSquare,
        accent: "#0078D4",
        soft: "#E8F4FC",
      },
      {
        label: "Calls",
        href: "/features/voice-video",
        description: "Instant voice & video with screen sharing",
        icon: Phone,
        accent: "#0F9F6E",
        soft: "#E6F7F0",
      },
      {
        label: "Group Calls",
        href: "/features/group-calls",
        description: "Multi-user collaborative sessions",
        icon: Video,
        accent: "#7C3AED",
        soft: "#F1E9FE",
      },
      {
        label: "Meetings",
        href: "/features/meetings",
        description: "Schedule, invite, and manage RSVPs",
        icon: CalendarDays,
        accent: "#E85A1C",
        soft: "#FFF0E8",
      },
      {
        label: "Files",
        href: "/features/file-sharing",
        description: "Secure sharing with smart search",
        icon: FolderOpen,
        accent: "#DB6B1A",
        soft: "#FFF4E8",
      },
      {
        label: "Tasks & Reminders",
        href: "/features/productivity",
        description: "Todos, drafts, reminders, and inbox tools",
        icon: ListTodo,
        accent: "#DB2777",
        soft: "#FCE7F3",
      },
      {
        label: "Settings & Admin",
        href: "/features/settings",
        description: "Status, appearance, permissions & policies",
        icon: SlidersHorizontal,
        accent: "#0E7490",
        soft: "#E0F2F7",
      },
    ],
  },
  { type: "link", label: "Pricing", href: "/pricing" },
  { type: "link", label: "Partners", href: "/partner" },
  { type: "link", label: "About Us", href: "/about" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Features",
    links: [
      { label: "All Features", href: "/features" },
      { label: "Messages", href: "/features/messaging" },
      { label: "Calls", href: "/features/voice-video" },
      { label: "Group Calls", href: "/features/group-calls" },
      { label: "Meetings", href: "/features/meetings" },
      { label: "Files", href: "/features/file-sharing" },
      { label: "Tasks & Reminders", href: "/features/productivity" },
      { label: "Settings & Admin", href: "/features/settings" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Partner Program", href: "/partner" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources & Legal",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Security", href: "/security" },
      { label: "Pricing", href: "/pricing" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];
