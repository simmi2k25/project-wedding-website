import "server-only";
import { z } from "zod";

/**
 * Server-only environment, validated on first import. A missing or malformed
 * value fails loudly at boot instead of at the first request that needs it.
 * Full inventory: ARCHITECTURE.md section 9.
 */
const schema = z
  .object({
    DATABASE_URL: z.string().startsWith("postgres", "must be a postgres:// connection string"),
    // Local `prisma dev` (PGlite) takes one connection at a time: set 1 there.
    DATABASE_POOL_MAX: z.coerce.number().int().min(1).max(50).optional(),
    BETTER_AUTH_SECRET: z.string().min(32, "must be at least 32 characters"),
    BETTER_AUTH_URL: z.url(),
    /**
     * resend: send through Resend (default in production; needs a verified domain).
     * smtp: send through an SMTP mailbox, e.g. Gmail with an app password (D-22).
     * file: write each email to .mail/ for local dev and e2e tests (default elsewhere).
     */
    EMAIL_TRANSPORT: z
      .enum(["resend", "smtp", "file"])
      .default(process.env.NODE_ENV === "production" ? "resend" : "file"),
    RESEND_API_KEY: z.string().optional(),
    SMTP_HOST: z.string().default("smtp.gmail.com"),
    SMTP_PORT: z.coerce.number().int().default(465),
    SMTP_USER: z.string().optional(),
    // Gmail app passwords are shown with spaces; they don't matter.
    SMTP_PASS: z
      .string()
      .transform((v) => v.replace(/\s+/g, ""))
      .optional(),
    EMAIL_FROM: z.string().min(3).default("Hitsim Studio <hello@example.com>"),
  })
  .superRefine((env, ctx) => {
    if (env.EMAIL_TRANSPORT === "resend" && !env.RESEND_API_KEY) {
      ctx.addIssue({
        code: "custom",
        path: ["RESEND_API_KEY"],
        message: "is required when EMAIL_TRANSPORT is resend (the production default)",
      });
    }
    if (env.EMAIL_TRANSPORT === "smtp") {
      for (const key of ["SMTP_USER", "SMTP_PASS"] as const) {
        if (!env[key]) {
          ctx.addIssue({
            code: "custom",
            path: [key],
            message: "is required when EMAIL_TRANSPORT is smtp",
          });
        }
      }
      // Gmail rewrites (or rejects) a From address that isn't the mailbox itself.
      if (env.SMTP_USER && !env.EMAIL_FROM.toLowerCase().includes(env.SMTP_USER.toLowerCase())) {
        ctx.addIssue({
          code: "custom",
          path: ["EMAIL_FROM"],
          message: `must use the SMTP mailbox address, e.g. "Hitsim Studio <${env.SMTP_USER}>"`,
        });
      }
    }
  });

const parsed = schema.safeParse({
  DATABASE_URL: process.env.DATABASE_URL,
  DATABASE_POOL_MAX: process.env.DATABASE_POOL_MAX || undefined,
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
  EMAIL_TRANSPORT: process.env.EMAIL_TRANSPORT || undefined,
  RESEND_API_KEY: process.env.RESEND_API_KEY || undefined,
  SMTP_HOST: process.env.SMTP_HOST || undefined,
  SMTP_PORT: process.env.SMTP_PORT || undefined,
  SMTP_USER: process.env.SMTP_USER || undefined,
  SMTP_PASS: process.env.SMTP_PASS || undefined,
  EMAIL_FROM: process.env.EMAIL_FROM || undefined,
});

if (!parsed.success) {
  throw new Error(`Invalid server environment variables:\n${z.prettifyError(parsed.error)}`);
}

export const serverEnv = parsed.data;
