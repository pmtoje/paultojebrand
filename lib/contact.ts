import { z } from "zod";

// This module also runs in the browser; skip zod's eval-based JIT probe, which the CSP blocks.
z.config({ jitless: true });

export const enquiryTopics = [
  { value: "speaking", label: "Speaking engagement" },
  { value: "opportunity", label: "Professional opportunity" },
  { value: "partnership", label: "Strategic partnership" },
  { value: "media", label: "Media interview" },
  { value: "advisory", label: "Advisory conversation" },
  { value: "general", label: "General enquiry" },
] as const;

type TopicValue = (typeof enquiryTopics)[number]["value"];
const topicValues = enquiryTopics.map((t) => t.value) as [TopicValue, ...TopicValue[]];

/** Multi-line text: strip control characters except tab and newline. */
const clean = (s: string) => s.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "").trim();
/** Single-line fields (used in the email subject): no line breaks or control characters at all. */
const cleanLine = (s: string) => s.replace(/[\u0000-\u001F\u007F]+/g, " ").replace(/\s{2,}/g, " ").trim();

export const contactSchema = z.object({
  name: z.string().transform(cleanLine).pipe(z.string().min(2, "Please enter your name.").max(100, "Name is too long.")),
  email: z
    .string()
    .transform(cleanLine)
    .pipe(z.email("Please enter a valid email address.").max(200, "Email is too long.")),
  organisation: z.string().transform(cleanLine).pipe(z.string().max(150, "Organisation is too long.")).optional().default(""),
  topic: z.enum(topicValues, "Please choose a topic."),
  message: z
    .string()
    .transform(clean)
    .pipe(z.string().min(20, "Please write at least 20 characters.").max(5000, "Message is too long (5,000 characters max).")),
  consent: z.literal("yes", "Please confirm you have read the privacy notice."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function validateContact(raw: Record<string, unknown>):
  | { ok: true; data: ContactInput }
  | { ok: false; errors: FieldErrors } {
  const result = contactSchema.safeParse(raw);
  if (result.success) return { ok: true, data: result.data };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as keyof ContactInput;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

/** Minimum time a human plausibly needs to fill the form. */
export const MIN_FILL_MS = 3000;
/** Older form timestamps are rejected so harvested pages can't be replayed forever. */
export const MAX_FORM_AGE_MS = 1000 * 60 * 60 * 6;

/**
 * Bot heuristics: a hidden honeypot field and a render timestamp.
 * Returns a reason when the submission looks automated.
 */
export function detectSpam(raw: Record<string, unknown>, now = Date.now()): string | null {
  if (typeof raw.website === "string" && raw.website.trim() !== "") return "honeypot";
  // The timestamp is set by client script. Without JavaScript it is absent, and
  // those submissions still face the honeypot, validation and rate limit.
  if (raw.startedAt !== undefined && raw.startedAt !== "") {
    const started = Number(raw.startedAt);
    if (!Number.isFinite(started)) return "bad-timestamp";
    const elapsed = now - started;
    if (elapsed < MIN_FILL_MS) return "too-fast";
    if (elapsed > MAX_FORM_AGE_MS) return "stale";
  }
  const message = typeof raw.message === "string" ? raw.message : "";
  if ((message.match(/https?:\/\//gi) ?? []).length > 3) return "too-many-links";
  return null;
}

/**
 * Fixed-window, in-memory rate limiter keyed by client identifier.
 * Per-instance only: on multi-instance or serverless hosting, put a shared
 * store (e.g. Upstash, Vercel KV) or platform WAF rule in front. See README.
 */
export class RateLimiter {
  private hits = new Map<string, { count: number; resetAt: number }>();
  constructor(
    private readonly limit: number,
    private readonly windowMs: number,
  ) {}

  check(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const entry = this.hits.get(key);
    if (!entry || entry.resetAt <= now) {
      this.hits.set(key, { count: 1, resetAt: now + this.windowMs });
      this.prune(now);
      return { allowed: true, retryAfterSec: 0 };
    }
    entry.count += 1;
    if (entry.count > this.limit) {
      return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
    }
    return { allowed: true, retryAfterSec: 0 };
  }

  private prune(now: number) {
    if (this.hits.size < 5000) return;
    for (const [k, v] of this.hits) if (v.resetAt <= now) this.hits.delete(k);
  }
}

export type DeliveryResult = "sent" | "dry-run" | "unconfigured" | "failed";

export async function deliver(
  data: ContactInput,
  env: Record<string, string | undefined> = process.env,
  fetchImpl: typeof fetch = fetch,
): Promise<DeliveryResult> {
  if (env.CONTACT_DRY_RUN === "true" && env.SITE_MODE !== "production") return "dry-run";
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) return "unconfigured";

  const topic = enquiryTopics.find((t) => t.value === data.topic)?.label ?? data.topic;
  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Organisation: ${data.organisation || "-"}`,
    `Topic: ${topic}`,
    "",
    data.message,
  ].join("\n");

  try {
    const res = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: `[paultoje.com] ${topic} from ${data.name}`.slice(0, 200),
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
