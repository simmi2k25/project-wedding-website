import { z } from "zod";

/**
 * Public (browser-safe) environment variables, validated once at import.
 * Server-only secrets get their own schema in src/server/env.ts (Phase 2).
 *
 * NEXT_PUBLIC_* values are inlined at build time, so each one must be read
 * with a literal `process.env.NAME` expression, not a dynamic lookup.
 */
const publicSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
});

const parsed = publicSchema.safeParse({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || undefined,
});

if (!parsed.success) {
  throw new Error(`Invalid public environment variables:\n${z.prettifyError(parsed.error)}`);
}

export const publicEnv = parsed.data;
