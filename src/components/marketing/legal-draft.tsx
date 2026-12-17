import { PageIntro } from "./page-intro";

/**
 * Legal pages are outlines until reviewed by a qualified professional
 * (PROJECT.md legal note). They must be final before payments open (Phase 11).
 */
export function LegalDraft({
  title,
  intro,
  topics,
}: {
  title: string;
  intro: string;
  topics: { heading: string; points: string[] }[];
}) {
  return (
    <>
      <PageIntro eyebrow="Legal" title={title} />
      <article className="container-page py-14">
        <div className="mx-auto max-w-3xl">
          <p
            role="note"
            className="rounded-xl border border-rose/60 bg-blush/40 px-5 py-4 text-sm text-charcoal"
          >
            <strong>Draft.</strong> This page outlines what the final {title.toLowerCase()} will
            cover. The reviewed version will be published here before accounts and payments open.
          </p>
          <p className="mt-8 text-lg text-charcoal/90">{intro}</p>
          {topics.map((t) => (
            <section key={t.heading} className="mt-10">
              <h2 className="font-display text-2xl font-medium text-charcoal">{t.heading}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-charcoal/85">
                {t.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
