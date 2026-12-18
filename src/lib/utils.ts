import { clsx, type ClassValue } from "clsx";
import { siteConfig } from "@/config/site";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function absoluteUrl(path = "") {
  const base = siteConfig.url;
  if (!path) return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
