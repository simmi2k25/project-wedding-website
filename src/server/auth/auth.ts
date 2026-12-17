import "server-only";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { db } from "../db";
import { sendEmail } from "../email/send";
import {
  passwordChangedTemplate,
  resetPasswordTemplate,
  verifyEmailTemplate,
} from "../email/templates";
import { serverEnv } from "../env";
import { PASSWORD_MAX, PASSWORD_MIN } from "@/lib/validation/auth";

const HOUR = 60 * 60;
const DAY = 24 * HOUR;

/**
 * Better Auth configuration (decision D-11). Everything else in the app talks
 * to auth through src/server/auth/session.ts, never to this object directly.
 */
export const auth = betterAuth({
  appName: "Hitsim Studio",
  baseURL: serverEnv.BETTER_AUTH_URL,
  secret: serverEnv.BETTER_AUTH_SECRET,
  trustedOrigins: [serverEnv.BETTER_AUTH_URL],
  database: prismaAdapter(db, { provider: "postgresql", transaction: true }),

  user: {
    additionalFields: {
      // input: false means sign-up and update-user requests can never set it.
      role: { type: "string", required: false, defaultValue: "CUSTOMER", input: false },
    },
  },

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    minPasswordLength: PASSWORD_MIN,
    maxPasswordLength: PASSWORD_MAX,
    resetPasswordTokenExpiresIn: HOUR,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        kind: "reset-password",
        ...resetPasswordTemplate({ url }),
      });
    },
    onPasswordReset: async ({ user }) => {
      const url = `${serverEnv.BETTER_AUTH_URL}/login`;
      await sendEmail({
        to: user.email,
        kind: "password-changed",
        ...passwordChangedTemplate({ url }),
      });
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    // An unverified user who tries to sign in gets a fresh link.
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    expiresIn: HOUR,
    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail({
        to: user.email,
        kind: "verify-email",
        ...verifyEmailTemplate({ name: user.name, url }),
      });
    },
  },

  session: {
    expiresIn: 30 * DAY,
    updateAge: DAY,
  },

  rateLimit: {
    enabled: true,
    // Counters live in Postgres so limits hold across serverless instances.
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 5 },
      "/request-password-reset": { window: 5 * 60, max: 3 },
      "/send-verification-email": { window: 5 * 60, max: 3 },
      "/reset-password": { window: 5 * 60, max: 5 },
    },
  },

  advanced: {
    cookiePrefix: "vv",
  },

  // Must stay last: lets server actions set auth cookies.
  plugins: [nextCookies()],
});

export type AuthSession = typeof auth.$Infer.Session;
