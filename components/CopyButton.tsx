"use client";

import { useState } from "react";

/** Copies `text` to the clipboard and confirms through a polite live region. */
export function CopyButton({ text, label, dark = false }: { text: string; label: string; dark?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  const tone = dark
    ? "border-ivory/40 text-ivory hover:border-gold-lite hover:text-gold-lite"
    : "border-rule hover:border-forest-700 hover:text-forest-700";

  return (
    <span className="inline-flex items-center gap-3">
      <button type="button" onClick={copy} className={`inline-flex min-h-11 items-center rounded-full border px-5 text-sm font-medium ${tone}`}>
        Copy<span className="sr-only"> {label}</span>
      </button>
      <span role="status" aria-live="polite" className={`text-sm ${dark ? "text-ivory/75" : "text-ink-soft"}`}>
        {state === "copied" ? "Copied" : state === "failed" ? "Couldn't copy. Select the text instead." : ""}
      </span>
    </span>
  );
}
