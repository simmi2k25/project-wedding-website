import type { Metadata } from "next";
import { Suspense } from "react";
import { requireRole } from "@/server/auth/session";
import { countUsersByRole } from "@/server/services/admin";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default function AdminPage() {
  return (
    <Suspense
      fallback={<div aria-busy="true" className="h-40 animate-pulse rounded-3xl bg-cream" />}
    >
      <AdminHome />
    </Suspense>
  );
}

async function AdminHome() {
  const admin = await requireRole("ADMIN", "/admin");
  const counts = await countUsersByRole(admin);

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-charcoal/75">Admin console</p>
        <h1 className="mt-1 font-display text-4xl font-medium text-charcoal md:text-5xl">
          Platform overview
        </h1>
      </div>
      <dl className="grid gap-4 sm:grid-cols-3">
        {(
          [
            ["Customers", counts.CUSTOMER],
            ["Admins", counts.ADMIN],
            ["Super admins", counts.SUPER_ADMIN],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-border bg-white p-6">
            <dt className="text-sm text-charcoal/75">{label}</dt>
            <dd className="mt-2 text-4xl font-semibold text-charcoal tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-charcoal/75">
        Templates, orders and coupons arrive in later phases (see ROADMAP.md).
      </p>
    </div>
  );
}
