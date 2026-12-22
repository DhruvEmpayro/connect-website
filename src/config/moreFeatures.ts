/**
 * Capabilities present in Connect-Frontend / Connect-electron that the
 * feature hubs don't headline. Verified against the app code.
 */
export const moreFeatures: { group: string; items: { title: string; text: string }[] }[] = [
  {
    group: "Messaging extras",
    items: [
      { title: "Voice notes", text: "Record, send, and play back voice clips with a played state." },
      { title: "View-once media", text: "Send photos and videos that can be opened a single time." },
      { title: "Image editor", text: "Crop, rotate, and draw on images before sending." },
      { title: "Code snippets & rich text", text: "Code blocks, lists, quotes, bold, italic, and strike-through." },
      { title: "Link previews", text: "Shared links unfurl into readable preview cards." },
      { title: "Jump to date", text: "Leap to any day in a long conversation instantly." },
      { title: "Read / unread filters", text: "Filter the inbox and reorder its sections your way." },
      { title: "Mute, hide & clear chats", text: "Tame noisy chats without leaving them." },
      { title: "Browse & join groups", text: "Find groups you are not in yet and join with one click." },
    ],
  },
  {
    group: "Calls & meetings",
    items: [
      { title: "Minimized call bar", text: "Shrink a call to a small bar and keep chatting while it runs." },
      { title: "Meeting chat transcripts", text: "A meeting's chat stays readable afterwards and downloads as a PDF." },
      { title: "Download manager", text: "Track file and ZIP downloads from a chip in the header." },
    ],
  },
  {
    group: "Groups & admin",
    items: [
      { title: "Group admin roles", text: "Admin permissions, member management, and ownership handover." },
      { title: "Bulk invites", text: "Invite your whole organization at once from a file." },
      { title: "Platform access control", text: "Allow web, desktop, or mobile company-wide or per member." },
      { title: "Device limits", text: "Cap the number of signed-in devices per platform." },
      { title: "Guest users", text: "Outside users are clearly tagged everywhere they appear." },
      { title: "White-label branding", text: "Your company logo and branding across the workspace." },
      { title: "In-app support center", text: "Raise, view and track support tickets without leaving Connect." },
    ],
  },
  {
    group: "Security & sign-in",
    items: [
      { title: "AES-256 encrypted messages", text: "Message content is encrypted at rest with AES-256-GCM." },
      { title: "Two-factor authentication", text: "Authenticator-app codes, recovery codes, and trusted devices." },
      { title: "Desktop sign-in PIN", text: "A 6-digit PIN locks the desktop app." },
      { title: "Signed-in devices", text: "See and sign out of active sessions." },
      { title: "Mobile chat lock", text: "Lock chats with PIN or fingerprint on iOS & Android." },
      { title: "Organization isolation", text: "Every company's data lives in its own workspace." },
    ],
  },
  {
    group: "Apps & everyday comfort",
    items: [
      { title: "Windows desktop app", text: "A native app from the Microsoft Store, with its own sign-in PIN." },
      { title: "iOS & Android", text: "Full Connect on the go with push notifications." },
      { title: "Multi-company switching", text: "Belong to several organizations and switch in a click." },
      { title: "Dark mode & wallpapers", text: "Light/dark themes, chat wallpapers, and bubble colours." },
      { title: "Do Not Disturb", text: "One switch pauses Connect notifications on all your devices." },
    ],
  },
];
