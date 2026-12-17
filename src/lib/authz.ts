import { z } from "zod";

/** Mirrors the Prisma UserRole enum. */
export const roleSchema = z.enum(["CUSTOMER", "ADMIN", "SUPER_ADMIN"]);
export type Role = z.infer<typeof roleSchema>;

/** The narrow user shape the rest of the app is allowed to see. */
export type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  emailVerified: boolean;
};

const rank: Record<Role, number> = { CUSTOMER: 0, ADMIN: 1, SUPER_ADMIN: 2 };

/** True when the user's role is at least `minimum` (SUPER_ADMIN ⊃ ADMIN ⊃ CUSTOMER). */
export function hasRole(
  user: Pick<CurrentUser, "role"> | null | undefined,
  minimum: Role,
): boolean {
  if (!user) return false;
  return rank[user.role] >= rank[minimum];
}

/**
 * Parses the role from a session. Unknown or missing values become CUSTOMER,
 * so a corrupted row can never grant more access than the lowest role.
 */
export function parseRole(value: unknown): Role {
  const parsed = roleSchema.safeParse(value);
  return parsed.success ? parsed.data : "CUSTOMER";
}
