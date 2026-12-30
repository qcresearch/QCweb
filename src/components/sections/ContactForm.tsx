"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { contact } from "@/content/contact";
import { pillars } from "@/content/pillars";
import { ArrowUpRight } from "@/components/brand/icons";
import { SerifHeading } from "@/components/ui/Text";

const { form } = contact;
const input = "mt-2 block min-h-12 w-full rounded-none border-2 border-purple bg-cream px-3 py-2 text-lead font-normal placeholder:text-ink/70";

/** Lavender panel with the contact form. The script that turns it into an e-mail is docs/contact-form.gs. */
export function ContactForm({ action, email }: { action: string; email: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = new URLSearchParams([...new FormData(event.currentTarget)].map(([k, v]) => [k, String(v)]));
    setStatus("sending");
    try {
      const response = await fetch(action, { method: "POST", body, signal: AbortSignal.timeout(30_000) });
      setStatus((await response.text()) === "sent" ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section className="bg-lavender p-[clamp(1.25rem,2.7vw,2.5rem)]">
      <SerifHeading text={form.title} />
      {status !== "sent" && (
        // action/method keep the data out of the URL if JavaScript has not loaded.
        <form action={action} method="post" onSubmit={submit} className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
          <label className="font-bold">
            {form.name}
            <input name="name" required maxLength={100} autoComplete="name" className={input} />
          </label>
          <label className="font-bold">
            {form.email}
            <input name="email" type="email" required maxLength={200} autoComplete="email" className={input} />
          </label>
          <label className="font-bold sm:col-span-2">
            {form.topic}
            <select name="topic" className={`${input} pl-2`}>
              {[...pillars.map((p) => p.shortTitle), form.otherTopic].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="font-bold sm:col-span-2">
            {form.message}
            <textarea name="message" required rows={6} maxLength={5000} placeholder={form.placeholder} className={input} />
          </label>
          <input name="extra" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <p className="text-small sm:col-span-2">
            {form.note} {form.privacy}{" "}
            <Link href="/privacy/" className="underline underline-offset-4 hover:opacity-70">
              {form.privacyLink}
            </Link>
          </p>
          <button
            disabled={status === "sending"}
            className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 bg-purple px-5 text-lead font-bold text-cream transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
          >
            {status === "sending" ? form.sending : form.submit}
            <ArrowUpRight className="size-[18px] shrink-0" />
          </button>
        </form>
      )}
      <p role="status" className="mt-6 text-lead empty:hidden">
        {status === "sent" && form.sent}
        {status === "failed" && (
          <>
            {form.failed}{" "}
            <a href={`mailto:${email}`} className="underline underline-offset-4 hover:opacity-70">
              {email}
            </a>
          </>
        )}
      </p>
    </section>
  );
}
