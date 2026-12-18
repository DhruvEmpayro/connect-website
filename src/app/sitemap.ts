import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

type Entry = {
  path: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
};

/** Every public page, most important first. Update CONTENT_UPDATED when pages change. */
const routes: Entry[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/features", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "weekly" },
  { path: "/features/messaging", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/voice-video", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/group-calls", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/meetings", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/file-sharing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/productivity", priority: 0.8, changeFrequency: "monthly" },
  { path: "/features/settings", priority: 0.8, changeFrequency: "monthly" },
  { path: "/security", priority: 0.8, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/partner", priority: 0.7, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.4, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.3, changeFrequency: "yearly" },
];

const CONTENT_UPDATED = new Date("2026-12-18");

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    lastModified: CONTENT_UPDATED,
    changeFrequency,
    priority,
  }));
}
