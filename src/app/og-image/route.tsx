import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

/** 1200×630 social share image used by every page (Open Graph + Twitter). */
export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background:
            "radial-gradient(circle at 85% 10%, rgba(249,115,22,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(251,191,36,0.25), transparent 45%), #09090b",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={siteConfig.logo} width={84} height={84} alt="" style={{ borderRadius: 20 }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1 }}>EMPAYRO Connect</span>
            <span style={{ fontSize: 22, color: "#a1a1aa" }}>by Exalron LLP | Provider of EMPAYRO</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <span style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1000 }}>
            Secure business chat, calls &amp; meetings for your team
          </span>
          <span style={{ fontSize: 28, color: "#d4d4d8" }}>
            Messaging · Voice &amp; video · Meetings · File sharing · Admin controls
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 24, color: "#fb923c", fontWeight: 700 }}>
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </span>
          <span style={{ fontSize: 22, color: "#a1a1aa" }}>Web · Windows · Android · iOS</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
