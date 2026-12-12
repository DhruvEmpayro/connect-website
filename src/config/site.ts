export const siteConfig = {
  name: "EMPAYRO Connect",
  brand: "EMPAYRO",
  copyrightYear: 2026,
  description:
    "EMPAYRO Connect is a professional business communication and team collaboration platform for messaging, voice and video meetings, file sharing, and workplace productivity.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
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
