# Hitsim Studio: security

Living document. Updated each phase; Phase 10 does a full review against this list.

## Reporting a problem

Email the address in `EMAIL_FROM` with "Security" in the subject. Please don't open a public issue.

## Authentication (Phase 2)

| Area                | What we do                                                                                                                                                                           | Where                        |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------- |
| Library             | Better Auth 1.7.30 with database sessions (not JWTs), so a session can be revoked server-side.                                                                                       | `src/server/auth/auth.ts`    |
| Passwords           | 10–128 characters, hashed with scrypt by Better Auth. Never logged, never sent back.                                                                                                 | `src/lib/validation/auth.ts` |
| Email verification  | Required before the first sign-in. Links are signed, expire after 1 hour and work once.                                                                                              | `emailVerification` config   |
| Password reset      | 1-hour, single-use token. A successful reset revokes every session and emails a "password changed" notice. The reset page sends no referrer, so the token can't leak to other sites. | `reset-password` page        |
| Change password     | Needs the current password; signs out every other device.                                                                                                                            | `/dashboard/settings`        |
| Sessions            | 30 days, refreshed daily. Cookie prefix `vv`, `HttpOnly`, `SameSite=Lax`, `Secure` on HTTPS.                                                                                         | `session`, `advanced` config |
| Account enumeration | Sign-up, forgot-password and resend-verification show the same message whether or not the email exists. Sign-in says only "email and password don't match".                          | `src/lib/auth-errors.ts`     |
| Open redirects      | `?next=` accepts only same-site paths (`/…`, not `//…` or `/\…`).                                                                                                                    | `safeNextPath`               |
| CSRF                | Better Auth checks the `Origin` header against `BETTER_AUTH_URL`/trusted origins on every state-changing request.                                                                    | built in                     |

## Authorisation

- Roles: `CUSTOMER` < `ADMIN` < `SUPER_ADMIN` (`hasRole`).
- Three layers: `src/proxy.ts` (cookie present → else redirect to login; fast but not trusted), page guards `requireUser` / `requireRole` (real session lookup; wrong role → 404 so admin URLs can't be confirmed), and services re-check the acting user (`src/server/services/*`).
- The `role` field can't be set by any client request (`input: false`); an e2e test tries. Roles change only through `npm run user:role`, which needs direct database access.
- Unknown role values in the database read as `CUSTOMER` (fail closed).

## Rate limits

Stored in Postgres (`rate_limits`), so they hold across serverless instances. Per IP and route:

| Route                                                 | Limit           |
| ----------------------------------------------------- | --------------- |
| `/sign-in/email`, `/sign-up/email`                    | 5 per minute    |
| `/request-password-reset`, `/send-verification-email` | 3 per 5 minutes |
| `/reset-password`                                     | 5 per 5 minutes |
| Everything else under `/api/auth`                     | 100 per minute  |

The client IP comes from `x-forwarded-for`. On Vercel the platform sets that header and clients can't spoof it. **If the app is ever hosted elsewhere, put it behind a proxy that overwrites `x-forwarded-for`, or the limits can be dodged.**

## HTTP headers (all routes)

`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, a restrictive `Permissions-Policy`, HSTS (2 years, subdomains), no `X-Powered-By`. A Content-Security-Policy arrives in Phase 6, once the public invitation page's needs (Cloudinary images, music) are known.

## Secrets and data

- `.env*` files are git-ignored; `.env.example` has names only. Server variables are validated at boot (`src/server/env.ts`) and production refuses to start without a Resend key.
- Emails in development go to `.mail/` (git-ignored) instead of being sent.
- Gmail sending (D-22) uses an app password, never the account password, on a mailbox used only for Hitsim Studio. Revoking the app password in Google cuts the app off without touching the account.
- Email HTML escapes every interpolated value (unit tested).
- Logs never include passwords, tokens or full email addresses.

## Known and accepted risks

| Risk                                                                    | Why accepted                                                                                                                                                | Revisit                                                |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `npm audit`: 3 high (ReDoS in `effect`, pulled in by `@prisma/config`). | Only in the Prisma CLI at build/migrate time on trusted input; never in the running app. The fix needs Prisma 8, which is still a release candidate (D-12). | When Prisma 8 is stable                                |
| No CAPTCHA on sign-up.                                                  | Rate limits plus required email verification cover the MVP.                                                                                                 | Phase 10, if abuse appears (Vercel BotID is an option) |
| No two-factor authentication.                                           | Not in the MVP scope; customers hold no stored payment details. Worth adding for admins.                                                                    | Phase 9 (admins)                                       |
