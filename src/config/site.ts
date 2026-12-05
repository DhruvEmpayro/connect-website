export const siteConfig = {
  name: "EMPAYRO Connect",
  shortName: "Connect",
  brand: "EMPAYRO",
  copyrightYear: 2026,
  tagline: "Unite your team. One connected workspace.",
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
  /** Same store targets as Empayro Home Page Connect module */
  stores: {
    googlePlay:
      "https://play.google.com/store/apps/details?id=com.empayro.connect&pcampaignid=web_share",
    appStore:
      "https://apps.apple.com/in/app/empayro-connect/id6822329395",
    microsoft:
      "https://apps.microsoft.com/detail/9P7G6FFPXZHQ?hl=en-us&gl=IN&ocid=pdpshare",
  },
} as const;

/** Final site palette — Charcoal Orange base + Soft Blue headline gradient. */
export const brandColors = {
  primary: "#18181B",
  secondary: "#FFEDD5",
  navy: "#09090B",
  accent: "#F97316",
  highlight: "#FBBF24",
  background: "#FFFFFF",
  white: "#FFFFFF",
  text: "#18181B",
  muted: "#71717A",
  border: "#E4E4E7",
} as const;
