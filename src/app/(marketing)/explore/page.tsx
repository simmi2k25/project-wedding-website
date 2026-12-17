import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageIntro } from "@/components/marketing/page-intro";
import { TemplateCard } from "@/components/marketing/template-card";
import { templateFamilies } from "@/content/site";

export const metadata: Metadata = {
  title: "Explore designs",
  description:
    "The first Hitsim Studio collection: five wedding invitation designs, from royal haveli to minimal ivory.",
};

export default function ExplorePage() {
  return (
    <>
      <PageIntro eyebrow="Explore" title="The first collection">
        Five designs are being finished in our studio. Each one will be fully editable, built for
        phones, and ready for every function of your wedding.
      </PageIntro>

      <section className="container-page py-16">
        <div
          role="status"
          className="mx-auto mb-12 max-w-2xl rounded-xl border border-rose/50 bg-blush/40 px-5 py-4 text-center text-sm text-charcoal"
        >
          Live previews, search and filters open with the launch. For now, here&apos;s a first look
          at each design direction.
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templateFamilies.map((family) => (
            <li key={family.key}>
              <TemplateCard family={family} />
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Ready when you are"
        body="See what each package includes, and how RSVPs by function work."
      />
    </>
  );
}
