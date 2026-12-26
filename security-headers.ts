import { API_BASE } from "./src/lib/api";

const ASSETS = "https://empayro-assets.s3.ap-south-1.amazonaws.com";
/** Where @iconify/react downloads its icons: the main server, then its two backups. */
const ICONS = ["https://api.iconify.design", "https://api.simplesvg.com", "https://api.unisvg.com"];

/**
 * What the pages may load, and from where. Anything new from another server (analytics,
 * a map, an embedded video) has to be added here, or the browser will block it.
 */
export function contentSecurityPolicy(dev: boolean) {
  return [
    "default-src 'self'",
    // The pages are built ahead of time, so Next.js' own inline scripts can't carry a nonce.
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${ASSETS}`,
    "font-src 'self' data:",
    "media-src 'self' blob:",
    `connect-src 'self' ${new URL(API_BASE).origin} ${ICONS.join(" ")}${dev ? " ws:" : ""}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export const securityHeaders = (dev: boolean) => [
  { key: "Content-Security-Policy", value: contentSecurityPolicy(dev) },
  // One year of HTTPS only, for this address alone; other empayro.com addresses are not affected.
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];
