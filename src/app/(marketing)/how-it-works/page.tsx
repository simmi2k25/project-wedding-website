import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/cta-band";
import { PageIntro } from "@/components/marketing/page-intro";
import { steps } from "@/content/site";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Choose a design, personalise every function, and share one link. How Hitsim Studio wedding invitations work.",
};

const sections = [
  { name: "Cover", body: "Your names, date and city, set in the design's typography." },
  { name: "Couple & families", body: "Introduce both of you, your parents and grandparents." },
  { name: "Our story", body: "How you met, in your own words, with a photo or two." },
  { name: "Functions", body: "Each event with its time, venue, dress code and map." },
  { name: "Gallery", body: "Pre-wedding shoots and family photos, cropped for phones." },
  { name: "Countdown", body: "Days to go, quietly ticking down." },
  { name: "Travel & FAQ", body: "Where to stay, how to arrive, what the weather will be." },
  { name: "RSVP", body: "Guests respond for each function they're invited to." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro eyebrow="How it works" title="Three steps to an invitation guests remember">
        No design software, no coding, no app for your guests to install.
      </PageIntro>

      <section className="container-page py-16">
        <ol className="mx-auto max-w-3xl space-y-6">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="flex gap-6 rounded-2xl border border-border bg-white p-7"
            >
              <span
                className="font-display text-5xl leading-none text-rose italic"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <div>
                <h2 className="font-display text-3xl font-medium text-charcoal">{step.title}</h2>
                <p className="mt-2 text-charcoal/85">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="sections" className="bg-cream/60 py-16">
        <div className="container-page">
          <h2
            id="sections"
            className="text-center font-display text-3xl font-medium text-charcoal md:text-5xl"
          >
            What you can add
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-charcoal/85">
            Show or hide any section. The editor saves as you type, and you can preview on a phone
            or a laptop at any time.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((s) => (
              <li key={s.name} className="rounded-xl bg-white p-5">
                <h3 className="font-display text-xl font-medium text-charcoal">{s.name}</h3>
                <p className="mt-1 text-sm text-charcoal/80">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
