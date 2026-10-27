import { NextResponse, type NextRequest } from "next/server";
import { RateLimiter, deliver, detectSpam, validateContact } from "@/lib/contact";

const limiter = new RateLimiter(5, 10 * 60 * 1000);
const MAX_BODY_BYTES = 16 * 1024;

function clientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

type Outcome = "sent" | "invalid" | "rate-limited" | "unavailable" | "error";

/**
 * Responds with JSON to fetch() callers and with a 303 redirect back to the
 * form for plain HTML form posts, so the form works without JavaScript.
 */
function respond(req: NextRequest, outcome: Outcome, status: number, extra: Record<string, unknown> = {}, headers: HeadersInit = {}) {
  const wantsJson = req.headers.get("accept")?.includes("application/json");
  if (wantsJson) return NextResponse.json({ outcome, ...extra }, { status, headers });
  const url = new URL("/contact", req.url);
  url.searchParams.set("status", outcome);
  return NextResponse.redirect(url, { status: 303, headers });
}

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return respond(req, "error", 403);

  const length = Number(req.headers.get("content-length") ?? "0");
  if (length > MAX_BODY_BYTES) return respond(req, "invalid", 413);

  const rl = limiter.check(clientKey(req));
  if (!rl.allowed) return respond(req, "rate-limited", 429, {}, { "Retry-After": String(rl.retryAfterSec) });

  let raw: Record<string, unknown>;
  try {
    const type = req.headers.get("content-type") ?? "";
    if (type.includes("application/json")) {
      const text = await req.text();
      if (text.length > MAX_BODY_BYTES) return respond(req, "invalid", 413);
      raw = JSON.parse(text);
    } else {
      raw = Object.fromEntries((await req.formData()).entries());
    }
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) throw new Error("bad body");
  } catch {
    return respond(req, "invalid", 400);
  }

  // Bots get the same success response as people so they learn nothing.
  if (detectSpam(raw)) return respond(req, "sent", 200);

  const result = validateContact(raw);
  if (!result.ok) return respond(req, "invalid", 422, { errors: result.errors });

  const delivery = await deliver(result.data);
  if (delivery === "sent" || delivery === "dry-run") return respond(req, "sent", 200);
  if (delivery === "unconfigured") return respond(req, "unavailable", 503);
  return respond(req, "error", 502);
}
