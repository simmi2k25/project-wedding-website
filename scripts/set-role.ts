/**
 * Operator tool: change a user's role. Needs direct database access, so only
 * someone with the DATABASE_URL can grant admin rights; there's no web route.
 *
 *   npm run user:role -- someone@example.com ADMIN
 *
 * Roles: CUSTOMER | ADMIN | SUPER_ADMIN
 */
import { config } from "dotenv";
import pg from "pg";

config({ path: ".env.local", quiet: true });
config({ path: ".env", quiet: true });

const ROLES = ["CUSTOMER", "ADMIN", "SUPER_ADMIN"] as const;
const [email, role] = process.argv.slice(2);

if (!email || !role || !ROLES.includes(role as (typeof ROLES)[number])) {
  console.error(`Usage: npm run user:role -- <email> <${ROLES.join("|")}>`);
  process.exit(1);
}

const url = process.env.DIRECT_URL || process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set (.env.local).");
  process.exit(1);
}

const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  const result = await client.query(
    `UPDATE users SET role = $1::"UserRole", "updatedAt" = now() WHERE email = $2 RETURNING id`,
    [role, email.trim().toLowerCase()],
  );
  if (result.rowCount === 0) {
    console.error(`No user with email ${email}.`);
    process.exitCode = 1;
  } else {
    console.log(`${email} is now ${role}. They'll see the change on their next request.`);
  }
} finally {
  await client.end();
}
