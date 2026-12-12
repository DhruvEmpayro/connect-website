import { cacheLife } from "next/cache";
import { API_BASE } from "@/lib/api";
import { toConnectPricing, type ConnectPricing } from "@/lib/planData";

export * from "@/lib/planData";

export async function getConnectPricing(): Promise<ConnectPricing> {
  "use cache";
  // Backend sends Cache-Control max-age=60; refresh on the same rhythm
  cacheLife("minutes");

  try {
    const res = await fetch(`${API_BASE}/api/v1/website/plans`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { ok: false };
    const body = await res.json();
    return toConnectPricing(body?.data ?? null);
  } catch {
    return { ok: false };
  }
}
