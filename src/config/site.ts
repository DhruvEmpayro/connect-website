export const siteConfig = {
  name: "EMPAYRO Connect",
  shortName: "Connect",
  brand: "EMPAYRO",
  copyrightYear: 2026,
  tagline: "Bring Your Entire Team Together. One Connected Workspace.",
  description:
    "EMPAYRO Connect is a professional business communication and team collaboration platform for messaging, voice and video meetings, file sharing, and workplace productivity.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  loginUrl: process.env.NEXT_PUBLIC_APP_LOGIN_URL || "",
  signupUrl: process.env.NEXT_PUBLIC_APP_SIGNUP_URL || "",
  contactApiUrl: process.env.NEXT_PUBLIC_CONTACT_API_URL || "",
  demoApiUrl: process.env.NEXT_PUBLIC_DEMO_API_URL || "",
  keywords: [
    "business communication software",
    "team collaboration platform",
    "workplace messaging software",
    "business chat application",
    "video conferencing for teams",
    "team communication tools",
    "group messaging for businesses",
    "workplace collaboration software",
  ],
} as const;

/** Pulled from Empayro logo wordmark gradient (orange → gold → green → blue). */
export const brandColors = {
  orangeDeep: "#E85A1C",
  orange: "#F28C28",
  gold: "#E8C547",
  green: "#3BB273",
  blue: "#3B9BE8",
  blueDeep: "#1E5BB8",
  primary: "#1E5BB8",
  secondary: "#FFF4EC",
  navy: "#0F2747",
  purple: "#E85A1C",
  teal: "#3BB273",
  background: "#FFFFFF",
  white: "#FFFFFF",
  text: "#14233A",
} as const;
