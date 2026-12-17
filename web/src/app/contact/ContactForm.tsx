"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const input =
  "mt-2 block h-12 w-full rounded-lg border border-sise-black/15 bg-white px-3.5 text-base font-normal placeholder:text-sise-muted focus:border-sise-orange focus:ring-1 focus:ring-sise-orange focus:outline-none";
const enquiryTypes = [
  "General Enquiry",
  "Custom Tailoring",
  "Native & Occasion Wear",
  "Bulk & Corporate Orders",
  "Existing Order",
  "Measurements & Fittings",
  "Other",
];

type FormStatus = "idle" | "sending" | "sent" | { error: string };
type FormspreeError = { code?: string; field?: string; message?: string };

async function submissionError(response: Response) {
  if (response.status === 429) {
    return "Too many messages have been sent. Please wait a few minutes and try again.";
  }
  const result = await response.json().catch(() => null);
  const errors: FormspreeError[] = result?.errors ?? [];
  if (
    response.status === 413 ||
    errors.some(({ code, field }) => code === "NO_FILE_UPLOADS" || field === "attachment")
  ) {
    return "We couldn’t receive your file. Remove it and try again. You can share your inspiration on WhatsApp.";
  }
  return errors[0]?.message || "We couldn’t send your message. Please try again or contact us on WhatsApp.";
}

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [fileName, setFileName] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const sending = status === "sending";

  useEffect(() => {
    if (status !== "sent") return;

    const timer = window.setTimeout(() => setStatus("idle"), 5000);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (!fileInput.current?.files?.length) data.delete("attachment");
    setStatus("sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) {
        setStatus({ error: await submissionError(response) });
        return;
      }
      form.reset();
      setFileName("");
      setStatus("sent");
    } catch {
      setStatus({ error: "We couldn’t reach the studio. Check your connection and try again." });
    }
  }

  return (
    <section data-reveal="form" className="min-w-0 rounded-2xl border border-sise-black/10 bg-white/75 p-5 sm:p-8 md:p-6 lg:p-10 xl:p-11">
      <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight lg:text-[2.625rem]">
        Send us a message.
      </h2>
      <form
        className="mt-6"
        action="https://formspree.io/f/myzklyyy"
        method="post"
        encType="multipart/form-data"
        onSubmit={submit}
        onChange={() => setStatus("idle")}
      >
        <fieldset disabled={sending} className="grid min-w-0 gap-5 text-sm md:text-base">
          <label>
            Full Name
            <input className={input} name="name" autoComplete="name" placeholder="Your full name" required />
          </label>
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 lg:gap-4">
            <label>
              Email Address
              <input className={input} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
            <label>
              Phone Number
              <input className={input} name="phone" type="tel" autoComplete="tel" placeholder="+234" />
            </label>
          </div>
          <label>
            Enquiry Type
            <span className="relative block">
              <select name="enquiry" required defaultValue="" className={`${input} cursor-pointer appearance-none pr-10 invalid:text-sise-muted`}>
                <option value="" disabled>Select enquiry type</option>
                {enquiryTypes.map((type) => <option key={type}>{type}</option>)}
              </select>
              <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2">
                <path d="m3 6 5 5 5-5" />
              </svg>
            </span>
          </label>
          <label>
            Your Message
            <textarea
              className={`${input} min-h-30 resize-y py-3`}
              name="message"
              placeholder="Tell us about your idea..."
              required
            />
          </label>
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <label className="inline-flex min-w-0 cursor-pointer items-center gap-2 text-sise-muted hover:text-sise-black focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-sise-orange">
              <svg aria-hidden="true" className="size-5 shrink-0 text-sise-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                <path d="m20 12-8.5 8.5a6 6 0 0 1-8.5-8.5L13 2a4 4 0 0 1 5.7 5.7l-10 10A2 2 0 0 1 6 14.9l8.4-8.4" />
              </svg>
              <span className="truncate">{fileName || "Attach inspiration (optional)"}</span>
              <input
                ref={fileInput}
                className="sr-only"
                type="file"
                name="attachment"
                accept="image/*,application/pdf"
                aria-label="Attach inspiration (optional)"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file && file.size > 25_000_000) {
                    event.stopPropagation();
                    event.target.value = "";
                    setFileName("");
                    setStatus({ error: "Please choose an image or PDF smaller than 25 MB." });
                    return;
                  }
                  setFileName(file?.name ?? "");
                }}
              />
            </label>
            {fileName && (
              <button
                type="button"
                className="cursor-pointer text-sm underline underline-offset-2"
                onClick={() => {
                  if (fileInput.current) fileInput.current.value = "";
                  setFileName("");
                  setStatus("idle");
                }}
              >
                Remove attachment
              </button>
            )}
          </div>
          <button
            type="submit"
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-1.5 justify-self-start rounded-full bg-sise-orange px-7 py-3 font-medium transition-colors hover:bg-sise-black hover:text-white disabled:cursor-wait disabled:opacity-60"
          >
            {sending ? "Sending…" : "Send message"}
            <span aria-hidden="true">↗</span>
          </button>
        </fieldset>
        <p role="status" className="mt-4 text-sm empty:hidden">
          {status === "sent" && "Thank you! Your message has been sent to our team."}
        </p>
        {typeof status === "object" && (
          <p role="alert" className="mt-4 text-sm text-red-800">{status.error}</p>
        )}
      </form>
    </section>
  );
}
