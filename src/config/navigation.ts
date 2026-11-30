export type NavLink = {
  label: string;
  href: string;
};

export type NavDropdownItem = NavLink & {
  description?: string;
};

export type NavItem =
  | { type: "link"; label: string; href: string }
  | { type: "dropdown"; label: string; items: NavDropdownItem[] };

export const mainNav: NavItem[] = [
  {
    type: "dropdown",
    label: "Product",
    items: [
      {
        label: "Overview",
        href: "/features",
        description: "All Connect capabilities in one workspace",
      },
      {
        label: "Messaging",
        href: "/features/messaging",
        description: "Direct messages, groups, and threads",
      },
      {
        label: "Voice & Video",
        href: "/features/voice-video",
        description: "Instant calls with screen sharing",
      },
      {
        label: "Group Calls",
        href: "/features/group-calls",
        description: "Multi-user collaborative sessions",
      },
      {
        label: "Meetings",
        href: "/features/meetings",
        description: "Schedule, invite, and manage RSVPs",
      },
      {
        label: "File Sharing",
        href: "/features/file-sharing",
        description: "Secure sharing with smart search",
      },
      {
        label: "Productivity",
        href: "/features/productivity",
        description: "Drafts, reminders, inbox, and workspace tools",
      },
    ],
  },
  { type: "link", label: "Features", href: "/features" },
  { type: "link", label: "Pricing", href: "/pricing" },
  { type: "link", label: "About Us", href: "/about" },
  {
    type: "dropdown",
    label: "Resources",
    items: [
      {
        label: "FAQ",
        href: "/faq",
        description: "Answers to common questions",
      },
      {
        label: "Security",
        href: "/security",
        description: "How we approach protection and privacy",
      },
      {
        label: "Request a Demo",
        href: "/request-demo",
        description: "See Connect with your team",
      },
      {
        label: "Contact",
        href: "/contact",
        description: "Talk with our team",
      },
    ],
  },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Messaging", href: "/features/messaging" },
      { label: "Voice & Video", href: "/features/voice-video" },
      { label: "Meetings", href: "/features/meetings" },
      { label: "File Sharing", href: "/features/file-sharing" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Request Demo", href: "/request-demo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Security", href: "/security" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
];
