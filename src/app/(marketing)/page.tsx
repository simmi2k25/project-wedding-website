import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CtaBand } from "@/components/marketing/cta-band";
import { InvitationSuite } from "@/components/marketing/invitation-suite";
import { SectionHeading } from "@/components/marketing/page-intro";
import { TemplateCard } from "@/components/marketing/template-card";
import { benefits, site, steps, templateFamilies } from "@/content/site";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="container-page grid items-center gap-14 pt-12 pb-20 md:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pb-28">
          <div className="text-center lg:text-left">
            <p className="text-xs font-semibold tracking-[0.22em] text-rose-ink uppercase">
              Digital wedding invitations
            </p>
            <h1 className="mt-4 font-display text-[2.9rem] leading-[1] font-medium text-charcoal md:text-7xl">
              Every love story deserves a <em className="text-rose-ink">beautiful</em> invitation.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-charcoal/85 lg:mx-0">
              Design a wedding website for every function, from Mehendi to Reception. Share one link
              on WhatsApp and collect RSVPs by event, all without touching a line of code.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/explore" className={buttonVariants({ size: "xl" })}>
                Explore designs
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                href="/how-it-works"
                className={buttonVariants({ size: "xl", variant: "outline" })}
              >
                How it works
              </Link>
            </div>
            <p className="mt-6 text-sm text-charcoal/75">
              Free to design and preview. Pay only when you publish.
            </p>
          </div>
          <InvitationSuite />
        </div>
      </section>

      {/* Featured designs */}
      <section aria-labelledby="designs" className="border-y border-border bg-white/60 py-20">
        <div className="container-page">
          <SectionHeading
            id="designs"
            eyebrow="The first collection"
            title="Five designs, each with its own soul"
          >
            A small collection, crafted with care, rather than a hundred you&apos;ll scroll past.
          </SectionHeading>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templateFamilies.slice(0, 3).map((family) => (
              <li key={family.key}>
                <TemplateCard family={family} />
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link href="/explore" className={buttonVariants({ variant: "outline", size: "xl" })}>
              See all five designs
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how" className="py-20">
        <div className="container-page">
          <SectionHeading
            id="how"
            eyebrow="How it works"
            title="From first idea to RSVPs in an evening"
          />
          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-border bg-white p-8"
              >
                <span className="font-display text-5xl text-rose italic" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-charcoal">
                  {step.title}
                </h3>
                <p className="mt-3 text-charcoal/80">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Benefits */}
      <section aria-labelledby="why" className="bg-cream/60 py-20">
        <div className="container-page">
          <SectionHeading
            id="why"
            eyebrow={`Why ${site.name}`}
            title="Made for the way Indian weddings happen"
          />
          <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <li key={b.title} className="border-t border-rose/60 pt-6">
                <h3 className="font-display text-2xl font-medium text-charcoal">{b.title}</h3>
                <p className="mt-2 text-charcoal/85">{b.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
