import { E2E_RELEASED } from "@/config/release";

/**
 * Capabilities present in Connect-Frontend / Connect-electron that the
 * feature hubs don't headline. Verified against the app code.
 */
export const moreFeatures: { group: string; items: { title: string; text: string }[] }[] = [
  {
    group: "Messaging extras",
    items: [
      { title: "Voice notes", text: "Record a voice clip, send it, and see when it has been played." },
      { title: "View-once media", text: "Send a photo, video, or audio clip that can be opened only once." },
      { title: "Image editor", text: "Crop, rotate, and draw on images before sending." },
      { title: "Rich text", text: "Bold, italic, strikethrough, lists, quotes, and code blocks." },
      { title: "Text notes & code snippets", text: "Share long text or code of up to 0.5 MB as a tidy note, with automatic language detection." },
      { title: "Forward & bulk actions", text: "Select up to 50 messages at once, or forward to as many as 5 chats." },
      { title: "Link previews", text: "Shared links unfurl into readable preview cards." },
      { title: "Jump to date", text: "Leap to any day in a long conversation instantly." },
      { title: "Read / unread filters", text: "Filter the inbox and reorder its sections your way." },
      { title: "Mute, hide & clear chats", text: "Mute a noisy chat for an hour, 8 hours, a week, or for good — without leaving it." },
      { title: "Browse & join groups", text: "Find groups you are not in yet and join with one click." },
      { title: "Company-wide General group", text: "New team members are added to General automatically; guests are not." },
    ],
  },
  {
    group: "Calls & meetings",
    items: [
      { title: "Your own call background", text: "Blur your room, choose a virtual background, or upload your own image." },
      { title: "Draw together", text: "Teammates in the call can draw on the shared screen together." },
      { title: "Meeting reminders", text: "Everyone who has not declined is reminded 10 minutes before the start." },
      { title: "Extend a live meeting", text: "Need longer? The host can add time without starting again, up to 60 minutes in total." },
      { title: "Built-in video player", text: "Watch shared videos in Connect with playback speed and picture-in-picture." },
      { title: "Minimized call bar", text: "Shrink a call to a small bar and keep chatting while it runs." },
      { title: "Meeting chat history", text: "A meeting's chat can still be opened and read after the meeting." },
      { title: "Download manager", text: "Track file and ZIP downloads from a chip in the header." },
    ],
  },
  {
    group: "Groups & admin",
    items: [
      { title: "Group admin roles", text: "Choose who can add or remove members, edit group info, delete messages, and create polls." },
      { title: "Host-only posting", text: "Limit who can post in a group — ideal for announcements." },
      { title: "Group ownership handover", text: "Pass a group to a new owner when roles change." },
      { title: "Bulk invites", text: "Invite up to 100 people at a time from a spreadsheet." },
      { title: "Platform access control", text: "Allow web, desktop, or mobile company-wide or per member." },
      { title: "Device limits", text: "Cap the number of signed-in devices per platform." },
      { title: "Guest users", text: "People from outside your company are clearly tagged wherever they appear." },
      { title: "White-label branding", text: "Your company logo and branding across the workspace." },
      { title: "In-app support center", text: "Raise, view and track support tickets without leaving Connect." },
    ],
  },
  {
    group: "Security & sign-in",
    items: [
      ...(E2E_RELEASED
        ? [
            { title: "End-to-end encryption", text: "Only the people in a chat can read its messages and files or join its calls." },
            { title: "Encrypted chat backup", text: "Restore your chats on a new device with a password or 64-digit key that only you know." },
          ]
        : []),
      { title: "AES-256 encrypted messages", text: "Message content is encrypted at rest with AES-256-GCM." },
      { title: "Two-factor authentication", text: "Authenticator-app codes, recovery codes, and trusted devices." },
      { title: "Desktop sign-in PIN", text: "A 6-digit PIN locks the desktop app." },
      { title: "Signed-in devices", text: "See where you are signed in, and sign out remotely." },
      { title: "Mobile chat lock", text: "Lock chats with your PIN or biometrics on iOS and Android." },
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
      { title: "Hidden message previews", text: "Keep message text out of notifications on shared screens." },
      { title: "Do Not Disturb", text: "One switch pauses Connect notifications on all your devices." },
    ],
  },
];
