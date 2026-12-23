"use client";

import { useState } from "react";

export function CopyButton({ text, label }: { text: string; label: string }) {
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

  return (
    <button type="button" className="copy needs-js" onClick={copy}>
      <span aria-hidden="true">{state === "copied" ? "Copied" : state === "failed" ? "Select it by hand" : "Copy"}</span>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? "Copied" : state === "failed" ? "Copying failed. Select the text by hand." : `Copy ${label}`}
      </span>
    </button>
  );
}
