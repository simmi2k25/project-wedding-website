import type { Metadata } from "next";
import { Suspense } from "react";
import { ChangePasswordForm, SignOutOtherDevices } from "@/components/app/security-settings";
import { requireUser } from "@/server/auth/session";

export const metadata: Metadata = { title: "Settings", robots: { index: false } };

export default function SettingsPage() {
  return (
    <div className="space-y-10">
      <h1 className="font-display text-4xl font-medium text-charcoal md:text-5xl">Settings</h1>

      <section
        aria-labelledby="account"
        className="rounded-2xl border border-border bg-white p-6 md:p-8"
      >
        <h2 id="account" className="font-display text-2xl font-medium text-charcoal">
          Account
        </h2>
        <Suspense
          fallback={
            <div aria-busy="true" className="mt-4 h-16 animate-pulse rounded-xl bg-cream" />
          }
        >
          <AccountDetails />
        </Suspense>
      </section>

      <section
        aria-labelledby="password"
        className="rounded-2xl border border-border bg-white p-6 md:p-8"
      >
        <h2 id="password" className="font-display text-2xl font-medium text-charcoal">
          Password
        </h2>
        <p className="mt-1 mb-6 text-sm text-charcoal/80">
          Changing your password signs you out on every other device.
        </p>
        <ChangePasswordForm />
      </section>

      <section
        aria-labelledby="devices"
        className="rounded-2xl border border-border bg-white p-6 md:p-8"
      >
        <h2 id="devices" className="font-display text-2xl font-medium text-charcoal">
          Devices
        </h2>
        <p className="mt-1 mb-6 text-sm text-charcoal/80">
          Signed in on a shared or lost phone? Sign out everywhere except here.
        </p>
        <SignOutOtherDevices />
      </section>
    </div>
  );
}

async function AccountDetails() {
  const user = await requireUser("/dashboard/settings");
  return (
    <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
      <div>
        <dt className="text-charcoal/75">Name</dt>
        <dd className="mt-1 text-base text-charcoal">{user.name}</dd>
      </div>
      <div>
        <dt className="text-charcoal/75">Email</dt>
        <dd className="mt-1 text-base break-all text-charcoal">{user.email}</dd>
      </div>
    </dl>
  );
}
