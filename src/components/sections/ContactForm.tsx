"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import { contact } from "@/content/contact";
import { pillars } from "@/content/pillars";
import { ArrowUpRight } from "@/components/brand/icons";
import { Container } from "@/components/ui/Container";
import { SerifHeading, SideNote } from "@/components/ui/Text";

const { form } = contact;
const input = "mt-1 block w-full rounded-none border-b-[4px] border-purple bg-transparent py-2 text-lead font-normal";

/** Contact form, with the company's contacts (`children`) beside it. The script that turns it into an e-mail is docs/contact-form.gs. */
export function ContactForm({ action, email, children }: { action: string; email: string; children: ReactNode }) {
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
    <Container as="section" className="pt-12">
      <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <SerifHeading text={form.title} />
          <SideNote className="mb-8 mt-4">{form.note}</SideNote>
          {children}
        </div>
        <div>
          {status !== "sent" && (
            // action/method keep the data out of the URL if JavaScript has not loaded.
            <form action={action} method="post" onSubmit={submit} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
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
                <select name="topic" className={input}>
                  {[...pillars.map((p) => p.shortTitle), form.otherTopic].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="font-bold sm:col-span-2">
                {form.message}
                <textarea name="message" required rows={5} maxLength={5000} className={input} />
              </label>
              <input name="extra" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <p className="text-small sm:col-span-2">
                {form.privacy}{" "}
                <Link href="/privacy/" className="underline underline-offset-4 hover:opacity-70">
                  {form.privacyLink}
                </Link>
              </p>
              <button
                disabled={status === "sending"}
                className="flex w-full cursor-pointer items-center justify-between gap-4 border-y-[4px] border-purple py-[6px] text-lead font-bold disabled:cursor-wait disabled:opacity-60"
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
        </div>
      </div>
    </Container>
  );
}
