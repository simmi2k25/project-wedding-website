import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Sprig } from "@/components/marketing/botanicals";

export default function NotFound() {
  return (
    <main id="main" className="grid flex-1 place-items-center px-6 py-24 text-center">
      <div>
        <Sprig className="mx-auto w-14" />
        <h1 className="mt-6 font-display text-5xl font-medium text-charcoal">
          This page isn&apos;t here
        </h1>
        <p className="mx-auto mt-4 max-w-md text-charcoal/80">
          The link may be mistyped, or the invitation may no longer be published.
        </p>
        <Link href="/" className={buttonVariants({ size: "xl", className: "mt-8" })}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
