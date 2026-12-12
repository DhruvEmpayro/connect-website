import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

const routes = [
  "/",
  "/about",
  "/features",
  "/features/messaging",
  "/features/voice-video",
  "/features/group-calls",
  "/features/meetings",
  "/features/file-sharing",
  "/features/productivity",
  "/features/settings",
  "/pricing",
  "/contact",
  "/partner",
  "/security",
  "/faq",
  "/privacy-policy",
  "/terms-and-conditions",
  "/cookie-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");

  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route.startsWith("/features") ? 0.8 : 0.7,
  }));
}
