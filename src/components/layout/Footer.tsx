import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { footerColumns } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Container } from "@/components/ui/Container";
import { FooterFx } from "@/components/layout/FooterFx";

const CERT_LOGO_BASE =
  "https://empayro-assets.s3.ap-south-1.amazonaws.com/assets/ISO+Certificate+Logo";

const certificationLogos = [
  {
    src: `${CERT_LOGO_BASE}/DPIIT.png`,
    alt: "DPIIT Startup India logo with the State Emblem of India",
  },
  {
    src: `${CERT_LOGO_BASE}/9001.png`,
    alt: "ISO 9001:2015 quality management certification",
  },
  {
    src: `${CERT_LOGO_BASE}/27001.png`,
    alt: "ISO 27001 information security certification",
  },
  {
    src: `${CERT_LOGO_BASE}/MakeInIndia.png`,
    alt: "Make in India initiative logo",
  },
];

const socialLinks = [
  {
    label: "Instagram",
    url: "https://www.instagram.com/empayro/",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm8.88 2.25a1.13 1.13 0 1 1 0 2.26 1.13 1.13 0 0 1 0-2.26ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    url: "https://www.facebook.com/people/Empayro/61590485139980/",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.87.24-1.46 1.5-1.46h1.6V4.95c-.28-.04-1.23-.12-2.34-.12-2.31 0-3.9 1.41-3.9 4v2.17H7.7v3h2.66v8h3.14Z" />
      </svg>
    ),
  },
  {
    label: "X (Twitter)",
    url: "https://x.com/empayro",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.451-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/company/empayro",
    icon: (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#07070a] text-white">
      <FooterFx className="group/footer relative">
        {/* ── Background: grid, drifting glows, pointer spotlight ── */}
        <div aria-hidden className="stage-grid pointer-events-none absolute inset-0 opacity-70" />
        <div aria-hidden className="pointer-events-none absolute -top-40 left-[8%] h-[28rem] w-[28rem] animate-float-y rounded-full bg-orange-600/25 blur-[120px] [animation-duration:11s]" />
        <div aria-hidden className="pointer-events-none absolute top-1/3 right-[4%] h-[24rem] w-[24rem] animate-float-y rounded-full bg-amber-400/15 blur-[120px] [animation-delay:2s] [animation-duration:13s]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: "var(--fo, 0)",
            background: "radial-gradient(520px circle at var(--fx, 50%) var(--fy, 50%), rgba(249,115,22,0.16), transparent 65%)",
          }}
        />
        <div aria-hidden className="animate-gradient-pan absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#f97316,#fbbf24,#f97316,transparent)] bg-[length:200%_100%]" />

        {/* ── Links ── */}
        <Container className="relative py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <BrandLogo inverted />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">{siteConfig.description}</p>

              {/* Certifications */}
              <div className="mt-6 flex w-full max-w-md flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/95 px-5 py-3 shadow-[0_20px_40px_-20px_rgba(249,115,22,0.5)]">
                {certificationLogos.map((cert) => (
                  <Image
                    key={cert.src}
                    src={cert.src}
                    alt={cert.alt}
                    width={120}
                    height={44}
                    className="h-8 w-auto max-w-[100px] object-contain sm:h-10 sm:max-w-[120px]"
                  />
                ))}
              </div>
            </div>

            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-orange-300 uppercase">
                  <span className="h-px w-5 bg-gradient-to-r from-orange-500 to-transparent" aria-hidden />
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="focus-ring group inline-flex items-center rounded text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
                      >
                        <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                          {link.label}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>

        {/* ── Giant wordmark: outline + a gradient fill that follows the pointer ── */}
        <div aria-hidden data-fx className="relative flex justify-center overflow-hidden select-none">
          <span className="footer-wordmark footer-wordmark-stroke">CONNECT</span>
          <span
            className="footer-wordmark footer-wordmark-fill absolute inset-x-0 top-0 text-center opacity-25 transition-opacity duration-500 group-hover/footer:opacity-100"
            style={{
              maskImage: "radial-gradient(340px circle at var(--fx, 50%) var(--fy, 60%), black 0%, rgba(0,0,0,0.25) 55%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(340px circle at var(--fx, 50%) var(--fy, 60%), black 0%, rgba(0,0,0,0.25) 55%, transparent 80%)",
            }}
          >
            CONNECT
          </span>
        </div>

        {/* ── Bottom bar ── */}
        <div className="relative border-t border-white/10 bg-black/40 backdrop-blur">
          <Container className="flex flex-col items-center justify-between gap-4 py-5 text-sm text-zinc-400 sm:flex-row">
            <p>
              © {siteConfig.copyrightYear} {siteConfig.brand}. All rights reserved.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs">
              Made with <Heart className="h-3.5 w-3.5 fill-orange-500 text-orange-500" aria-label="love" /> in India
            </p>
            <div className="flex items-center gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-br hover:from-orange-500 hover:to-amber-400 hover:text-white hover:shadow-[0_12px_24px_-10px_rgba(249,115,22,0.9)]"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </Container>
        </div>
      </FooterFx>
    </footer>
  );
}
