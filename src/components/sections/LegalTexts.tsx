import type { LegalText } from "@/content/types";

/** Legal text in English and Italian, one after the other. */
export function LegalTexts({ texts }: { texts: LegalText[] }) {
  return texts.map((text) => (
    <section key={text.lang} id={text.lang} lang={text.lang} className="mt-14">
      <h2 className="font-serif text-title">{text.heading}</h2>
      <dl className="mt-6 space-y-6">
        {text.sections.map((s) => (
          <div key={s.title}>
            <dt className="text-lead font-bold">{s.title}</dt>
            <dd className="mt-1 font-normal">{s.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  ));
}
