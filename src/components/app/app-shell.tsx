import { Suspense } from "react";
import { Wordmark } from "@/components/marketing/wordmark";
import { NavLink } from "@/components/marketing/nav-link";
import { getCurrentUser } from "@/server/auth/session";
import { hasRole } from "@/lib/authz";
import { SignOutButton } from "./sign-out-button";

/**
 * Signed-in chrome. The static parts prerender; anything that reads the
 * session streams in behind Suspense (Cache Components rule).
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-border bg-white/80 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Wordmark />
            <nav aria-label="Account" className="hidden items-center gap-6 sm:flex">
              <NavLink href="/dashboard">Dashboard</NavLink>
              <NavLink href="/dashboard/settings">Settings</NavLink>
              <Suspense>
                <AdminLink />
              </Suspense>
            </nav>
          </div>
          <SignOutButton />
        </div>
        <nav aria-label="Account mobile" className="container-page flex gap-6 pb-3 sm:hidden">
          <NavLink href="/dashboard">Dashboard</NavLink>
          <NavLink href="/dashboard/settings">Settings</NavLink>
          <Suspense>
            <AdminLink />
          </Suspense>
        </nav>
      </header>
      <main id="main" className="container-page flex-1 py-10 md:py-14">
        {children}
      </main>
    </div>
  );
}

async function AdminLink() {
  const user = await getCurrentUser();
  if (!hasRole(user, "ADMIN")) return null;
  return <NavLink href="/admin">Admin</NavLink>;
}
