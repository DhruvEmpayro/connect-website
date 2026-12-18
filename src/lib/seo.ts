import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";

type BuildMetadataInput = {
  title: string;
  description: string;
  path?: string;
  /** Page-specific search phrases; the site-wide ones are added after them. */
  keywords?: string[];
  noIndex?: boolean;
  /** Use the title exactly as given, without the " | EMPAYRO Connect" suffix. */
  absoluteTitle?: boolean;
};

/** 1200×630 share image served by src/app/og-image/route.tsx. */
export const OG_IMAGE = {
  url: "/og-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} – ${siteConfig.tagline}`,
};

const ORG_ID = `${siteConfig.url}/#organization`;
const WEBSITE_ID = `${siteConfig.url}/#website`;
const APP_ID = `${siteConfig.url}/#software`;

export function buildMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  noIndex = false,
  absoluteTitle = false,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle =
    absoluteTitle || title === siteConfig.name ? title : `${title} | ${siteConfig.name}`;
  const allKeywords = Array.from(new Set([...keywords, ...siteConfig.keywords]));
  const image = { ...OG_IMAGE, url: absoluteUrl(OG_IMAGE.url) };

  return {
    title: fullTitle,
    description,
    keywords: allKeywords,
    alternates: {
      canonical: url,
      languages: { "en-IN": url, "x-default": url },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: siteConfig.locale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle,
      title: fullTitle,
      description,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function organizationJsonLd() {
  const { company } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: siteConfig.brand,
    legalName: company.legalName,
    alternateName: [siteConfig.name, `${company.legalName} | ${company.tagline}`],
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: siteConfig.logo, width: 512, height: 512 },
    image: siteConfig.logo,
    description: siteConfig.description,
    email: siteConfig.email,
    address: { "@type": "PostalAddress", ...company.address },
    sameAs: [...siteConfig.social, company.url, "https://empayro.com"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        areaServed: "Worldwide",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.email,
        availableLanguage: ["English"],
      },
    ],
    brand: { "@type": "Brand", name: siteConfig.brand, logo: siteConfig.logo },
  };
}

export function softwareApplicationJsonLd() {
  const { stores } = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": APP_ID,
    name: siteConfig.name,
    alternateName: "Connect by EMPAYRO",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Team communication and collaboration",
    operatingSystem: "Web, Windows, Android, iOS",
    description: siteConfig.description,
    url: siteConfig.url,
    image: siteConfig.logo,
    downloadUrl: [stores.googlePlay, stores.appStore, stores.microsoft],
    installUrl: [stores.googlePlay, stores.appStore, stores.microsoft],
    featureList: [
      "Direct and group messaging",
      "Message threads, polls, and broadcasts",
      "Voice and video calls with screen sharing",
      "Group video calls",
      "Meeting scheduling with external guest OTP access",
      "Secure file sharing with in-app previews",
      "Drafts, scheduled messages, reminders, and to-dos",
      "AES-256-GCM message encryption and tenant isolation",
      "Admin controls, device limits, and two-factor authentication",
    ],
    publisher: { "@id": ORG_ID },
    provider: { "@id": ORG_ID },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/pricing`,
      availability: "https://schema.org/InStock",
      seller: { "@id": ORG_ID },
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: "Connect by EMPAYRO",
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
