import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Sprig } from "./botanicals";

export function CtaBand({
  title = "Begin with a design you love",
  body = "Browse the first collection, then make it yours. You only pay when you publish.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="container-page py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-blush px-6 py-14 text-center md:px-16">
        <Sprig className="absolute -bottom-4 left-4 w-16 rotate-[-20deg] opacity-90" />
        <Sprig className="absolute -top-4 right-6 w-14 rotate-[160deg] opacity-90" />
        <h2 className="mx-auto max-w-xl font-display text-3xl leading-tight font-medium text-charcoal md:text-5xl">
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-charcoal/85">{body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/explore" className={buttonVariants({ size: "xl" })}>
            Explore designs
          </Link>
          <Link
            href="/pricing"
            className={buttonVariants({ size: "xl", variant: "outline", className: "bg-ivory/70" })}
          >
            See pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
