import { readFileSync } from "fs";
import { API_BASE } from "@/lib/api";
import { contentSecurityPolicy, securityHeaders } from "../security-headers";

const directive = (policy: string, name: string) => policy.split("; ").find((part) => part.startsWith(`${name} `)) ?? "";

describe("security headers", () => {
  it("sends every header", () => {
    expect(securityHeaders(false).map((header) => header.key)).toEqual([
      "Content-Security-Policy",
      "Strict-Transport-Security",
      "X-Content-Type-Options",
      "X-Frame-Options",
      "Referrer-Policy",
      "Permissions-Policy",
    ]);
  });

  it("lets the forms reach the EMPAYRO API", () => {
    expect(directive(contentSecurityPolicy(false), "connect-src")).toContain(new URL(API_BASE).origin);
  });

  it("lets the icon library reach its server and its backup", () => {
    const library = readFileSync("node_modules/@iconify/react/dist/iconify.cjs", "utf8");
    const hosts = /createAPIConfig\(\{ resources: \[([^\]]+)\]/.exec(library)?.[1].match(/https:[^"]+/g) ?? [];
    expect(hosts.length).toBeGreaterThan(1);
    for (const host of hosts) expect(directive(contentSecurityPolicy(false), "connect-src")).toContain(host);
  });

  it("allows eval in development only", () => {
    expect(contentSecurityPolicy(true)).toContain("'unsafe-eval'");
    expect(contentSecurityPolicy(false)).not.toContain("'unsafe-eval'");
  });

  it("keeps other sites from showing ours in a frame", () => {
    expect(directive(contentSecurityPolicy(false), "frame-ancestors")).toBe("frame-ancestors 'none'");
  });
});
