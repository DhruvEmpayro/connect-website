import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: siteConfig.themeColor,
    lang: siteConfig.language,
    categories: ["business", "productivity", "social"],
    icons: [{ src: siteConfig.logo, sizes: "512x512", type: "image/png", purpose: "any" }],
  };
}
