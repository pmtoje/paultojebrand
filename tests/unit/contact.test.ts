import { describe, expect, it, vi } from "vitest";
import { RateLimiter, deliver, detectSpam, validateContact, MIN_FILL_MS, MAX_FORM_AGE_MS } from "@/lib/contact";

const valid = {
  name: "Ada Obi",
  email: "ada@example.com",
  organisation: "",
  topic: "technology",
  message: "I would like to discuss a cooperative system.",
  consent: "yes",
};

describe("validateContact", () => {
  it("accepts a valid submission and trims input", () => {
    const r = validateContact({ ...valid, name: "  Ada Obi  " });
    expect(r.ok && r.data.name).toBe("Ada Obi");
  });

  it("reports field-level errors", () => {
    const r = validateContact({ ...valid, email: "not-an-email", message: "short", consent: undefined, topic: "spam" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["consent", "email", "message", "topic"]);
  });

  it("enforces maximum lengths", () => {
    expect(validateContact({ ...valid, message: "a".repeat(5001) }).ok).toBe(false);
    expect(validateContact({ ...valid, name: "a".repeat(101) }).ok).toBe(false);
  });

  it("strips control characters that could inject headers", () => {
    const r = validateContact({ ...valid, name: "Ada\r\nBcc: x@evil.com" });
    expect(r.ok && r.data.name).toBe("Ada Bcc: x@evil.com");
  });

  it("keeps line breaks in the message body only", () => {
    const r = validateContact({ ...valid, message: "Line one is here.\r\nLine two is here too." });
    expect(r.ok && r.data.message).toBe("Line one is here.\nLine two is here too.");
  });

  it("rejects non-string values", () => {
    expect(validateContact({ ...valid, name: { $gt: "" } }).ok).toBe(false);
  });
});

describe("detectSpam", () => {
  const now = 1_000_000_000;
  it("flags the honeypot", () => expect(detectSpam({ website: "x", startedAt: now - 10_000 }, now)).toBe("honeypot"));
  it("flags too-fast and stale submissions", () => {
    expect(detectSpam({ startedAt: now - (MIN_FILL_MS - 1) }, now)).toBe("too-fast");
    expect(detectSpam({ startedAt: now - MAX_FORM_AGE_MS - 1 }, now)).toBe("stale");
    expect(detectSpam({ startedAt: "abc" }, now)).toBe("bad-timestamp");
  });
  it("allows no-JS submissions without a timestamp", () => expect(detectSpam({ website: "" }, now)).toBeNull());
  it("flags link-stuffed messages", () => {
    expect(detectSpam({ startedAt: now - 10_000, message: "http://a http://b http://c http://d" }, now)).toBe("too-many-links");
  });
  it("passes a normal human submission", () => expect(detectSpam({ startedAt: now - 30_000, message: "hello" }, now)).toBeNull());
});

describe("RateLimiter", () => {
  it("allows up to the limit per window, then blocks, then resets", () => {
    const rl = new RateLimiter(2, 1000);
    expect(rl.check("ip", 0).allowed).toBe(true);
    expect(rl.check("ip", 1).allowed).toBe(true);
    const blocked = rl.check("ip", 2);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSec).toBe(1);
    expect(rl.check("other", 2).allowed).toBe(true);
    expect(rl.check("ip", 1001).allowed).toBe(true);
  });
});

describe("deliver", () => {
  const data = { ...valid, topic: "technology" as const, consent: "yes" as const };
  it("is unconfigured without credentials", async () => {
    expect(await deliver(data, {})).toBe("unconfigured");
  });
  it("never dry-runs in production mode", async () => {
    expect(await deliver(data, { CONTACT_DRY_RUN: "true", SITE_MODE: "production" })).toBe("unconfigured");
    expect(await deliver(data, { CONTACT_DRY_RUN: "true" })).toBe("dry-run");
  });
  it("posts to Resend with reply-to set to the sender", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("{}", { status: 200 }));
    const env = { RESEND_API_KEY: "k", CONTACT_TO_EMAIL: "to@x.com", CONTACT_FROM_EMAIL: "from@x.com" };
    expect(await deliver(data, env, fetchMock)).toBe("sent");
    const body = JSON.parse(fetchMock.mock.calls[0]![1].body);
    expect(body.reply_to).toBe("ada@example.com");
    expect(body.to).toEqual(["to@x.com"]);
  });
  it("reports provider failures", async () => {
    const env = { RESEND_API_KEY: "k", CONTACT_TO_EMAIL: "to@x.com", CONTACT_FROM_EMAIL: "from@x.com" };
    expect(await deliver(data, env, vi.fn().mockResolvedValue(new Response("", { status: 500 })))).toBe("failed");
    expect(await deliver(data, env, vi.fn().mockRejectedValue(new Error("net")))).toBe("failed");
  });
});
