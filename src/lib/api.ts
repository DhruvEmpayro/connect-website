/**
 * EMPAYRO website API (served by Empayro-Business-Backend under /api/v1/website).
 * Same endpoints the main empayro.com site uses:
 *  - POST /api/v1/website/contact → creates a Website lead in Sales + sends emails
 *  - POST /api/v1/website/partner → saves a referral-partner application + sends emails
 *  - GET  /api/v1/website/plans   → price list the Owner manages (Connect = suite "Connect")
 */
export const API_BASE = (
  process.env.NEXT_PUBLIC_EMPAYRO_API_URL || "https://businessapi.empayro.com"
).replace(/\/$/, "");

export class ApiError extends Error {
  status: number;
  code: string | null;
  fields: Record<string, string>;
  network: boolean;

  constructor(
    message: string,
    opts: { status?: number; code?: string | null; fields?: Record<string, string>; network?: boolean } = {},
  ) {
    super(message);
    this.name = "ApiError";
    this.status = opts.status ?? 0;
    this.code = opts.code ?? null;
    this.fields = opts.fields ?? {};
    this.network = opts.network ?? false;
  }
}

type ApiBody = {
  success?: boolean;
  message?: string;
  data?: unknown;
  error?: { code?: string; message?: string; fields?: Record<string, string> };
  errors?: Record<string, string>;
};

function fallbackMessage(status: number, body: ApiBody | null) {
  if (status === 429) return "Too many requests. Please wait a moment and try again.";
  if (status === 409) {
    const f = body?.error?.fields;
    return f?.workEmail || f?.email || "This email is already registered.";
  }
  if (status === 502 || status === 503 || status === 504)
    return "Our servers are temporarily unavailable. Please try again shortly.";
  if (status >= 500) return "Server error. Please try again in a moment.";
  return "Request failed. Please check the form and try again.";
}

export async function postJson(path: string, payload: unknown) {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiError(
      "We couldn't reach our servers. Check your connection and try again, or email sales@empayro.com.",
      { network: true },
    );
  }

  let body: ApiBody | null = null;
  if ((res.headers.get("content-type") || "").includes("application/json")) {
    body = (await res.json().catch(() => null)) as ApiBody | null;
  }

  if (!res.ok) {
    throw new ApiError(body?.error?.message || body?.message || fallbackMessage(res.status, body), {
      status: res.status,
      code: body?.error?.code ?? null,
      fields: body?.error?.fields || body?.errors || {},
    });
  }

  return { success: body?.success ?? true, message: body?.message || "" };
}

export type ContactPayload = {
  fullName: string;
  workEmail: string;
  phone: string;
  companyName: string;
  companySize: string;
  employeeSize: string;
  designation: string;
  industry: string;
  decisionRole: string;
  manageRequirement: string[];
  meetingDate: string;
  meetingTime: string;
  meetingDateTime: string;
  message: string;
};

export function submitContact(payload: ContactPayload) {
  return postJson("/api/v1/website/contact", payload);
}

export type PartnerPayload = {
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  message: string;
};

/** Referral-partner application → partner_applications + confirmation emails. */
export function submitPartner(payload: PartnerPayload) {
  return postJson("/api/v1/website/partner", payload);
}
