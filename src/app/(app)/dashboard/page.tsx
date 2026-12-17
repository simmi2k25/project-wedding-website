import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { buttonVariants } from "@/components/ui/button";
import { Sprig } from "@/components/marketing/botanicals";
import { requireUser } from "@/server/auth/session";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const user = await requireUser("/dashboard");
  const firstName = user.name.split(" ")[0] ?? user.name;

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm text-charcoal/75">Your dashboard</p>
        <h1 className="mt-1 font-display text-4xl font-medium text-charcoal md:text-5xl">
          Hello, {firstName}
        </h1>
      </div>

      {/* Empty state: wedding projects arrive in Phase 4. */}
      <section
        aria-labelledby="weddings"
        className="rounded-3xl border border-dashed border-rose/70 bg-white px-6 py-14 text-center"
      >
        <Sprig className="mx-auto w-12" />
        <h2 id="weddings" className="mt-4 font-display text-3xl font-medium text-charcoal">
          Your weddings will live here
        </h2>
        <p className="mx-auto mt-3 max-w-md text-charcoal/80">
          Creating a wedding opens with our first collection of designs. Until then, take a look at
          what&apos;s coming.
        </p>
        <Link href="/explore" className={buttonVariants({ size: "xl", className: "mt-7" })}>
          Explore designs
        </Link>
      </section>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading your dashboard" className="space-y-10">
      <div className="h-14 w-64 animate-pulse rounded-xl bg-cream" />
      <div className="h-72 animate-pulse rounded-3xl bg-cream/70" />
    </div>
  );
}
