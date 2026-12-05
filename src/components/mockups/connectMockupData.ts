export type DemoMessage = {
  side: "left" | "right";
  name: string;
  time: string;
  text: string;
  file?: {
    name: string;
    meta: string;
  };
};

export type MockupThread = {
  id: string;
  name: string;
  role: string;
  topic: string;
  preview: string;
  time: string;
  online: boolean;
  unread: number;
  messages: DemoMessage[];
};

export const DMS: MockupThread[] = [
  {
    id: "priya",
    name: "Priya Sharma",
    role: "Enterprise Sales Lead",
    topic: "Q4 Client Proposal",
    preview: "Dropping the final PDF in Files now",
    time: "9:41 AM",
    online: true,
    unread: 2,
    messages: [
      {
        side: "left",
        name: "Priya Sharma",
        time: "9:38 AM",
        text: "Morning! Did you review the Q4 client proposal deck?",
      },
      {
        side: "right",
        name: "You",
        time: "9:39 AM",
        text: "Yes — updated the pricing slide and executive summary.",
      },
      {
        side: "left",
        name: "Priya Sharma",
        time: "9:40 AM",
        text: "Awesome! Dropping the final PDF in Files now for sign-off.",
        file: {
          name: "Q4-Client-Proposal-Final.pdf",
          meta: "2.4 MB · Shared in Files",
        },
      },
      {
        side: "right",
        name: "You",
        time: "9:41 AM",
        text: "Got it. Starting a quick Connect call in 2 minutes.",
      },
    ],
  },
  {
    id: "rohan",
    name: "Rohan Mehta",
    role: "Finance & Payroll",
    topic: "Monthly Payroll Sync",
    preview: "PF & TDS summary is ready for review",
    time: "9:15 AM",
    online: true,
    unread: 0,
    messages: [
      {
        side: "left",
        name: "Rohan Mehta",
        time: "9:10 AM",
        text: "Hey, the monthly payroll sheet and PF/TDS summary are ready.",
        file: {
          name: "Payroll-Compliance-Summary.xlsx",
          meta: "840 KB · Shared in Files",
        },
      },
      {
        side: "right",
        name: "You",
        time: "9:12 AM",
        text: "Perfect — are the new joinee reimbursements included?",
      },
      {
        side: "left",
        name: "Rohan Mehta",
        time: "9:14 AM",
        text: "Yes, all 4 approvals are synced and verified.",
      },
      {
        side: "right",
        name: "You",
        time: "9:15 AM",
        text: "Great, releasing the payout batch now!",
      },
    ],
  },
  {
    id: "ananya",
    name: "Ananya Verma",
    role: "Engineering Lead",
    topic: "v2.4 Release & QA",
    preview: "Staging build passed all checks ✅",
    time: "8:55 AM",
    online: false,
    unread: 1,
    messages: [
      {
        side: "left",
        name: "Ananya Verma",
        time: "8:50 AM",
        text: "Staging build v2.4 passed all automated QA checks ✅",
      },
      {
        side: "right",
        name: "You",
        time: "8:52 AM",
        text: "Nice! Any pending fixes on the mobile huddle screen?",
      },
      {
        side: "left",
        name: "Ananya Verma",
        time: "8:54 AM",
        text: "Audio toggle alignment is fixed—ready for production deploy.",
      },
      {
        side: "right",
        name: "You",
        time: "8:55 AM",
        text: "Let’s ship it at 4:00 PM right after standup.",
      },
    ],
  },
];

export const GROUPS: MockupThread[] = [
  {
    id: "launch",
    name: "Product Launch",
    role: "18 members",
    topic: "India Enterprise Rollout",
    preview: "PR & LinkedIn posts scheduled for 10 AM",
    time: "Now",
    online: true,
    unread: 3,
    messages: [
      {
        side: "left",
        name: "Vikram Nair",
        time: "9:20 AM",
        text: "Updated the Mumbai & Bengaluru launch deck with new case studies.",
        file: {
          name: "Launch-Media-Kit-2026.zip",
          meta: "6.8 MB · Pinned in Channel",
        },
      },
      {
        side: "right",
        name: "You",
        time: "9:22 AM",
        text: "Looks sharp! Pinning the final media kit in this channel.",
      },
      {
        side: "left",
        name: "Kavita Joshi",
        time: "9:25 AM",
        text: "PR & LinkedIn announcement posts are scheduled for 10:00 AM.",
      },
      {
        side: "right",
        name: "You",
        time: "9:26 AM",
        text: "Awesome teamwork—everyone is aligned for launch!",
      },
    ],
  },
  {
    id: "hr",
    name: "HR & Operations",
    role: "12 members",
    topic: "Onboarding & Policies",
    preview: "Pinned: New joinee checklist",
    time: "Yesterday",
    online: true,
    unread: 0,
    messages: [
      {
        side: "left",
        name: "Neha Kulkarni",
        time: "4:10 PM",
        text: "Shared the updated hybrid work policy & onboarding checklist.",
      },
      {
        side: "right",
        name: "You",
        time: "4:12 PM",
        text: "Thanks Neha! Pinned it so new joiners can find it anytime.",
      },
    ],
  },
];

export const DEMO_MESSAGES = DMS[0].messages;

export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}
