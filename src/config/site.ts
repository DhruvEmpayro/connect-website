/** Production address. Used when NEXT_PUBLIC_SITE_URL is not set, so canonical
 *  links, the sitemap, and social previews never point at localhost in production. */
const PRODUCTION_URL = "https://connect.empayro.com";

const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteConfig = {
  name: "EMPAYRO Connect",
  shortName: "Connect",
  brand: "EMPAYRO",
  copyrightYear: 2026,
  /** Home page <title>: brand first, then the main search phrases. */
  homeTitle: "EMPAYRO Connect – Secure Business Chat, Video Calls & Team Collaboration",
  tagline: "Secure business chat, calls & meetings for your team",
  description:
    "EMPAYRO Connect is a secure business communication app for teams: workplace chat, group messaging, HD voice and video calls, online meetings, and file sharing on web, Windows, Android, and iOS.",
  url: (envUrl || (process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000")).replace(/\/$/, ""),
  locale: "en_IN",
  language: "en-IN",
  themeColor: "#f97316",
  logo: "https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/512-by-512.png",
  twitterHandle: "@empayro",
  email: "sales@empayro.com",
  keywords: [
    "EMPAYRO Connect",
    "business communication software",
    "business chat app",
    "team chat app",
    "workplace messaging app",
    "secure business messaging",
    "team collaboration platform",
    "video conferencing for teams",
    "online meeting software",
    "group video calls",
    "internal communication tool",
    "file sharing for teams",
    "Slack alternative India",
    "Microsoft Teams alternative",
    "employee communication app",
  ],
  /** The company behind EMPAYRO and Connect. */
  company: {
    legalName: "Exalron LLP",
    tagline: "Provider of EMPAYRO",
    url: "https://www.exalron.com",
    address: {
      streetAddress: "1/405, S.F., Bhaya Street, Opp. Kedia Computer House, Nanpura",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      postalCode: "395001",
      addressCountry: "IN",
    },
  },
  social: [
    "https://www.instagram.com/empayro/",
    "https://www.facebook.com/people/Empayro/61590485139980/",
    "https://x.com/empayro",
    "https://www.linkedin.com/company/empayro",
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
