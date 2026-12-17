import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { hasRole, parseRole, type CurrentUser, type Role } from "@/lib/authz";
import { auth } from "./auth";

/**
 * Data access layer for identity. Server Components, Server Actions and Route
 * Handlers call these; nothing else reads the session.
 *
 * Under Cache Components a session read is request-time data, so any component
 * that calls these must render inside a <Suspense> boundary.
 */

/** Reads and validates the session once per request. */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  const { user } = session;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: parseRole((user as { role?: unknown }).role),
    emailVerified: user.emailVerified,
  };
});

/** Signed-in user, or a redirect to /login that returns to `nextPath`. */
export async function requireUser(nextPath: string): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  // requireEmailVerification already blocks sessions for unverified users;
  // this is a second line of defence.
  if (!user.emailVerified) redirect("/verify-email");
  return user;
}

/**
 * Signed-in user with at least `minimum` role. Anyone below that gets a 404,
 * so admin routes don't reveal that they exist.
 */
export async function requireRole(minimum: Role, nextPath: string): Promise<CurrentUser> {
  const user = await requireUser(nextPath);
  if (!hasRole(user, minimum)) notFound();
  return user;
}
