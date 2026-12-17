import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageIntro } from "@/components/marketing/page-intro";
import { packages } from "@/content/site";
import { formatINR } from "@/lib/money";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple one-time packages for your wedding invitation website. Design and preview for free; pay only when you publish.",
};

export default function PricingPage() {
  return (
    <>
      <PageIntro eyebrow="Pricing" title="One wedding, one simple payment">
        Design, edit and preview for free. Choose a package when you&apos;re ready to publish.
        Prices include GST. No subscriptions.
      </PageIntro>

      <section className="container-page py-16">
        <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((plan) => (
            <li
              key={plan.code}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-white p-7",
                plan.highlighted
                  ? "border-rose-dark shadow-[0_20px_40px_-28px_rgba(158,102,100,0.8)]"
                  : "border-border",
              )}
            >
              {plan.highlighted ? (
                <p className="absolute -top-3 left-7 rounded-full bg-rose-dark px-3 py-1 text-xs font-medium whitespace-nowrap text-white">
                  Best for multi-function weddings
                </p>
              ) : null}
              <h2 className="font-display text-3xl font-medium text-charcoal">{plan.name}</h2>
              <p className="mt-1 min-h-12 text-sm text-charcoal/80">{plan.tagline}</p>
              <p className="mt-5 font-display text-5xl text-charcoal">
                {formatINR(plan.pricePaise)}
                <span className="ml-1 font-sans text-sm text-charcoal/70">one-time</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-charcoal">
                    <CheckIcon
                      className="mt-0.5 size-4 shrink-0 text-rose-ink"
                      aria-hidden="true"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/explore"
                className={buttonVariants({
                  size: "xl",
                  variant: plan.highlighted ? "default" : "outline",
                  className: "mt-8 w-full",
                })}
              >
                Start with a design
              </Link>
            </li>
          ))}
        </ul>

        <div className="mx-auto mt-14 max-w-3xl space-y-3 rounded-2xl bg-cream/70 p-7 text-sm text-charcoal">
          <h2 className="font-display text-2xl font-medium">Good to know</h2>
          <p>
            Every package covers one wedding. You can upgrade later and pay only the difference.
          </p>
          <p>
            How long your page stays online, and our refund terms, will be shown here and at
            checkout before you pay. Read the draft{" "}
            <Link href="/refund-policy" className="text-rose-ink underline underline-offset-4">
              refund policy
            </Link>
            .
          </p>
          <p>These are launch prices and may change before payments open.</p>
        </div>
      </section>
    </>
  );
}
