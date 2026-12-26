import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { PaperBackdrop } from "@/components/motion/PaperBackdrop";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SplashGate } from "@/components/layout/SplashGate";
import {
  ScrollProgress,
  ScrollToTopOnNavigate,
  SmoothScroll,
} from "@/components/motion/ScrollChrome";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import {
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import { buildMetadata } from "@/lib/seo";
import "./globals.css";
import "../components/connect-ui/connectUi.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

/** The Connect app's own typeface, used by the product UI replicas (.connect-ui). */
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const CONNECT_ICON = siteConfig.logo;
const SPLASH_LOGO = "https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/CONNECT/1500x390.png";

/** Search-console ownership tags, set per deployment (empty values are skipped). */
const verification: Metadata["verification"] = {
  google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
    : undefined,
};

export const metadata: Metadata = {
  ...buildMetadata({
    title: siteConfig.homeTitle,
    description: siteConfig.description,
    path: "/",
    absoluteTitle: true,
  }),
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.company.legalName, url: siteConfig.company.url }],
  creator: siteConfig.company.legalName,
  publisher: siteConfig.company.legalName,
  category: "Business Software",
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  verification,
  appleWebApp: { capable: true, title: siteConfig.shortName, statusBarStyle: "default" },
  icons: {
    icon: [{ url: CONNECT_ICON, type: "image/png", sizes: "512x512" }],
    shortcut: [{ url: CONNECT_ICON }],
    apple: [{ url: CONNECT_ICON, sizes: "512x512" }],
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body
        className={`${plusJakarta.variable} ${manrope.variable} ${poppins.variable} flex min-h-full flex-col antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <PaperBackdrop />
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={softwareApplicationJsonLd()} />
        {/* First-load splash: Connect logo + "Loading..." until the page is ready; removed by <SplashGate> */}
        <div id="app-splash" role="status" aria-label="Loading">
          <div className="splash-mark">
            {/* eslint-disable-next-line @next/next/no-img-element -- plain img so it starts loading before hydration */}
            <img
              src={SPLASH_LOGO}
              alt="Empayro Connect"
              width={1500}
              height={390}
              fetchPriority="high"
              decoding="async"
              className="splash-logo"
            />
            <span className="splash-loading">
              Loading<i>.</i>
              <i>.</i>
              <i>.</i>
            </span>
          </div>
        </div>
        <SplashGate />
        <SmoothScroll />
        <ScrollToTopOnNavigate />
        <ScrollProgress />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
