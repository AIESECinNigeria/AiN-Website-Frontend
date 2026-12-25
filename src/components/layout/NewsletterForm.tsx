"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { backendApiUrl } from "@/lib/api";

type SubmitStatus = "idle" | "submitting" | "subscribed" | "duplicate" | "error";

export default function NewsletterForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const resetTimer = useRef<number | null>(null);
  const busy = status === "submitting" || status === "subscribed";

  useEffect(
    () => () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const submitMail = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    if (!email) return;

    setStatus("submitting");

    try {
      const response = await fetch(backendApiUrl("/api/submit_email"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        signal: AbortSignal.timeout(15000),
      });

      const result = await response.json();
      if (result?.detail === "already registered") {
        setStatus("duplicate");
        return;
      }
      if (!response.ok || result?.detail !== "registration success") {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("subscribed");
      resetTimer.current = window.setTimeout(() => {
        setStatus("idle");
        resetTimer.current = null;
      }, 3000);
    } catch {
      setStatus("error");
    }
  };

  const buttonLabel =
    status === "submitting"
      ? "Submitting..."
      : status === "subscribed"
        ? "Subscribed"
        : "Subscribe";

  return (
    <form className="w-full lg:max-w-[653px]" onSubmit={submitMail}>
      <label
        htmlFor="newsletter-email"
        className="mb-2 block text-body text-white lg:mb-4 lg:text-rd-body-02 adaptive-shell:lg:text-adaptive-24 adaptive-shell:lg:leading-[1.5]"
      >
        Enter email address
      </label>
      <div className="flex items-center gap-2 lg:gap-3">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          readOnly={busy}
          onChange={() => {
            if (status === "duplicate" || status === "error") setStatus("idle");
          }}
          placeholder="e.g johnemmanuel@gmail.com"
          className="peer h-12.5 w-full min-w-0 flex-1 rounded-pill bg-aiesec-neutral-700 px-5 py-3.5 text-body text-white placeholder:text-aiesec-neutral-300 outline-none focus-visible:ring-2 focus-visible:ring-aiesec-blue autofill:shadow-[inset_0_0_0_1000px_var(--color-aiesec-neutral-700)] autofill:[-webkit-text-fill-color:var(--color-white)] lg:h-19 lg:px-6 lg:py-5 lg:text-rd-body-02 adaptive-shell:lg:text-adaptive-24 adaptive-shell:lg:leading-[1.5]"
        />
        <button
          type="submit"
          disabled={busy}
          aria-live="polite"
          className="flex h-11.75 w-27.25 shrink-0 self-center items-center justify-center rounded-pill bg-aiesec-neutral-300 px-5 py-3.5 text-body leading-[19px] tracking-normal text-aiesec-heading transition-colors peer-valid:bg-aiesec-blue peer-valid:text-white disabled:opacity-70 lg:h-17 lg:w-41.25 lg:px-8 lg:py-4 lg:text-rd-body-02 lg:leading-9 lg:tracking-[-0.01em] adaptive-shell:lg:text-adaptive-24 adaptive-shell:lg:leading-[1.5]"
        >
          {buttonLabel}
        </button>
      </div>
      <p role="status" className="text-body text-white not-empty:mt-2">
        {status === "duplicate" && "This email is already subscribed."}
        {status === "error" && "We couldn’t subscribe this email. Please try again."}
      </p>
    </form>
  );
}
