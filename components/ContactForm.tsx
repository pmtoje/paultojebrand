"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useQueryString } from "@/lib/use-query-string";
import Link from "next/link";
import { enquiryTopics, validateContact, type FieldErrors } from "@/lib/contact";

type Status = "idle" | "submitting" | "sent" | "invalid" | "rate-limited" | "unavailable" | "error";

const statusMessages: Record<Exclude<Status, "idle" | "submitting">, string> = {
  sent: "Thank you. Your message has been sent, and Paul will reply by email.",
  invalid: "Please check the highlighted fields and try again.",
  "rate-limited": "Too many messages have been sent from your connection. Please try again in a few minutes.",
  unavailable: "The contact form isn't accepting messages yet. Please reach Paul on LinkedIn in the meantime.",
  error: "Something went wrong while sending. Please try again, or reach Paul on LinkedIn.",
};

export function ContactForm({ linkedinUrl }: { linkedinUrl: string }) {
  const [localStatus, setStatus] = useState<Status>("idle");
  // After a no-JavaScript submission the server redirects back with ?status=…
  const queryStatus = new URLSearchParams(useQueryString()).get("status");
  const status: Status =
    localStatus === "idle" && queryStatus && queryStatus in statusMessages ? (queryStatus as Status) : localStatus;
  const [errors, setErrors] = useState<FieldErrors>({});
  const startedAt = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (startedAt.current) startedAt.current.value = String(Date.now());
  }, []);

  // Validation errors keep focus on the first invalid field; other outcomes move focus to the message.
  useEffect(() => {
    if (status !== "idle" && status !== "submitting" && status !== "invalid") statusRef.current?.focus();
  }, [status]);

  function focusFirstError(form: HTMLFormElement, errs: FieldErrors) {
    const first = Object.keys(errs)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form).entries());
    const local = validateContact(raw);
    if (!local.ok) {
      setErrors(local.errors);
      setStatus("invalid");
      focusFirstError(form, local.errors);
      return;
    }
    setErrors({});
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(raw),
      });
      const body = (await res.json().catch(() => ({}))) as { outcome?: Status; errors?: FieldErrors };
      if (body.errors) {
        setErrors(body.errors);
        focusFirstError(form, body.errors);
      }
      const outcome = body.outcome && body.outcome in statusMessages ? body.outcome : "error";
      setStatus(outcome);
      if (outcome === "sent") formRef.current?.reset();
    } catch {
      setStatus("error");
    }
  }

  const field = "mt-2 block w-full min-h-12 rounded-sm border bg-ivory px-4 py-3 text-base text-ink aria-[invalid=true]:border-[#9b2c2c] focus:border-forest-700";
  const errorText = (name: keyof FieldErrors) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-1 text-sm font-medium text-[#9b2c2c]">
        {errors[name]}
      </p>
    ) : null;
  const a11y = (name: keyof FieldErrors, hint?: string) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": [errors[name] ? `${name}-error` : "", hint ?? ""].filter(Boolean).join(" ") || undefined,
  });

  const showStatus = status !== "idle" && status !== "submitting";
  const positive = status === "sent";

  return (
    <form ref={formRef} action="/api/contact" method="post" noValidate onSubmit={onSubmit} className="space-y-6">
      <div
        ref={statusRef}
        tabIndex={-1}
        role={positive ? "status" : "alert"}
        aria-live={positive ? "polite" : "assertive"}
        className={showStatus ? `border-l-4 p-4 ${positive ? "border-forest-700 bg-ivory" : "border-[#9b2c2c] bg-ivory"}` : "sr-only"}
      >
        {showStatus && (
          <p>
            {statusMessages[status]}{" "}
            {(status === "unavailable" || status === "error") && (
              <a href={linkedinUrl} className="underline" target="_blank" rel="noopener noreferrer">
                Open LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </p>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name <span aria-hidden="true">*</span>
          <input name="name" type="text" autoComplete="name" required maxLength={100} className={`${field} border-rule`} {...a11y("name")} />
          {errorText("name")}
        </label>
        <label className="block text-sm font-medium">
          Email <span aria-hidden="true">*</span>
          <input name="email" type="email" autoComplete="email" required maxLength={200} className={`${field} border-rule`} {...a11y("email")} />
          {errorText("email")}
        </label>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Organisation <span className="font-normal text-ink-soft">(optional)</span>
          <input name="organisation" type="text" autoComplete="organization" maxLength={150} className={`${field} border-rule`} {...a11y("organisation")} />
          {errorText("organisation")}
        </label>
        <label className="block text-sm font-medium">
          Topic <span aria-hidden="true">*</span>
          <select name="topic" required defaultValue="" className={`${field} border-rule`} {...a11y("topic")}>
            <option value="" disabled>
              Choose a topic
            </option>
            {enquiryTopics.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
          {errorText("topic")}
        </label>
      </div>
      <label className="block text-sm font-medium">
        Message <span aria-hidden="true">*</span>
        <textarea name="message" required rows={7} maxLength={5000} className={`${field} border-rule`} {...a11y("message", "message-hint")} />
        <span id="message-hint" className="mt-1 block text-sm font-normal text-ink-soft">
          At least 20 characters. Please don&apos;t include confidential or financial information.
        </span>
        {errorText("message")}
      </label>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

      <div>
        <label className="flex items-start gap-3 text-sm">
          <input name="consent" type="checkbox" value="yes" required className="mt-0.5 h-5 w-5 accent-[var(--forest-700)]" {...a11y("consent")} />
          <span>
            I have read the{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              privacy notice
            </Link>{" "}
            and agree that my details will be used only to reply to this message. <span aria-hidden="true">*</span>
          </span>
        </label>
        {errorText("consent")}
      </div>

      <p className="text-sm text-ink-soft">
        <span aria-hidden="true">*</span> Required fields
      </p>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest-700 px-9 py-3 font-semibold tracking-wide text-ivory transition-colors hover:bg-forest-900 disabled:opacity-70"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
