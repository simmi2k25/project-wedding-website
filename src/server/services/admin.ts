import "server-only";
import { hasRole, type CurrentUser, type Role } from "@/lib/authz";
import { db } from "../db";

export class ForbiddenError extends Error {
  constructor() {
    super("Forbidden");
    this.name = "ForbiddenError";
  }
}

/**
 * Services check the acting user themselves (ARCHITECTURE.md §1), so a page
 * that forgets requireRole still can't leak admin data.
 */
export async function countUsersByRole(actor: CurrentUser): Promise<Record<Role, number>> {
  if (!hasRole(actor, "ADMIN")) throw new ForbiddenError();
  const rows = await db.user.groupBy({ by: ["role"], _count: { _all: true } });
  const counts: Record<Role, number> = { CUSTOMER: 0, ADMIN: 0, SUPER_ADMIN: 0 };
  for (const row of rows) counts[row.role] = row._count._all;
  return counts;
}
