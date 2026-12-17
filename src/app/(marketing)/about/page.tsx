import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageIntro } from "@/components/marketing/page-intro";

export const metadata: Metadata = {
  title: "About",
  description: "Why Hitsim Studio exists, and what we believe a wedding invitation should be.",
};

const beliefs = [
  {
    title: "Fewer, better designs",
    body: "We'd rather offer five designs we're proud of than a hundred we're not.",
  },
  {
    title: "Phones first",
    body: "Your nani will open this on WhatsApp. It has to be beautiful, fast and easy there.",
  },
  {
    title: "Your guests' privacy matters",
    body: "Guest lists and replies belong to you. We never show them publicly or use them for marketing.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About" title="An invitation is the first moment of the wedding">
        It sets the tone long before the first function. We think it should feel as special as the
        day itself, and be just as easy for every guest to open.
      </PageIntro>
      <section className="container-page py-16">
        <div className="mx-auto max-w-2xl space-y-5 text-lg text-charcoal/90">
          <p>
            Printed cards are lovely, but costly to reprint when a venue changes, and they
            can&apos;t tell you who&apos;s coming to the Sangeet. Website builders can, but they ask
            couples to become designers in the busiest months of their lives.
          </p>
          <p>
            Hitsim Studio sits in between: a small collection of carefully made designs, a guided
            editor that knows what an Indian wedding needs, and RSVPs for every function.
          </p>
        </div>
        <ul className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
          {beliefs.map((b) => (
            <li key={b.title} className="rounded-2xl border border-border bg-white p-7">
              <h2 className="font-display text-2xl font-medium text-charcoal">{b.title}</h2>
              <p className="mt-2 text-charcoal/85">{b.body}</p>
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}
