# Hitsim Studio: project status

> Every love story deserves a beautiful invitation.

A premium, India-first, mobile-first SaaS for digital wedding invitations and shareable wedding websites.
Source of truth: `Vow_and_Venue_Product_Synopsis_and_Build_Guide.pdf` (v1.0, 17 Dec 2026), refined by the decisions below.

|                        |                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| **Current phase**      | 3 Marketplace (not started; waiting for your go-ahead)                                             |
| **Last completed**     | 2 Identity, 17 Dec 2026 (runs locally; Neon + Resend keys and the Vercel deploy still pending)     |
| **Started**            | 17 Dec 2026                                                                                        |
| **Template reference** | `D:\gulabi-dwaar-images`: the Gulabi Dwaar static invite becomes the first template (Royal Gulabi) |

## Documents

| File                               | Holds                                                                 |
| ---------------------------------- | --------------------------------------------------------------------- |
| [PRD.md](PRD.md)                   | Users, stories, requirements, acceptance criteria, packages           |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Stack, versions, boundaries, template system, folder structure, flows |
| [DATABASE.md](DATABASE.md)         | ERD, models, constraints, indexes, migration policy                   |
| [ROADMAP.md](ROADMAP.md)           | Phases, exit criteria, status, risks                                  |
| [SECURITY.md](SECURITY.md)         | Auth, sessions, rate limits, headers, known risks                     |
| [README.md](README.md)             | Setup and commands                                                    |

## Working agreement (from synopsis ch. 18)

1. One phase at a time. Plan, build, test, report, commit, stop.
2. Read these docs and the relevant code before changing anything; preserve working code.
3. Every task reports: files changed, commands run, test results, migrations, known limitations.
4. Migrations, payment and security code get a manual review.
5. No stack or architecture change without written trade-offs and approval.
6. Definition of done: UI + server validation + authorization + loading/empty/error states + DB behaviour + tests + docs. Fake data or dead controls are not done.

## Decision log

Status: **Proposed** = awaiting your OK, **Agreed** = locked, **Open** = business decision still needed.

| ID   | Decision                                                                                                                                                                                                                                                                                                                                                                                                                          | Status |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| D-01 | Code lives in `D:\project wedding` (new git repo). Gulabi Dwaar repo stays untouched as reference.                                                                                                                                                                                                                                                                                                                                | Agreed |
| D-02 | **One pricing model: packages, per wedding.** Templates have a `tier` (STANDARD / PREMIUM) instead of their own price. Premium templates need Classic or above. Creating, editing and previewing is free; **publishing needs a paid package.**                                                                                                                                                                                    | Agreed |
| D-03 | **Purchases attach to a wedding.** `Order.weddingId` and `Entitlement.weddingId`; one package unlocks one wedding. Upgrades pay the difference.                                                                                                                                                                                                                                                                                   | Agreed |
| D-04 | **RSVP supports both modes.** Open RSVP on the public page (guest enters name + phone, picks events) and personal tokenised links when the couple imports a guest list. Open RSVPs create a `Guest` with `source = PUBLIC_RSVP`, deduplicated by phone.                                                                                                                                                                           | Agreed |
| D-05 | **One source of truth for content.** `InvitationSection` rows hold draft content; `Invitation` holds theme + status only. **Publishing writes an immutable `InvitationSnapshot`; the public page renders the latest published snapshot**, so autosaved half-edits never leak to guests.                                                                                                                                           | Agreed |
| D-06 | **A template is code + data.** Each template is a React component set in `src/templates/<key>/`; its `TemplateVersion.definition` JSON lists allowed sections, defaults and theme tokens. The DB row points at the code by `componentKey`.                                                                                                                                                                                        | Agreed |
| D-07 | Route fixes: add `/terms`, `/privacy`, `/refund-policy`, `/dashboard/settings`; guests move to `/dashboard/weddings/[id]/guests`.                                                                                                                                                                                                                                                                                                 | Agreed |
| D-08 | Section types gain **FAQ** (travel, stay, dress, weather). Music becomes a wedding-level setting with a **tap-to-play** button, never autoplay.                                                                                                                                                                                                                                                                                   | Agreed |
| D-09 | Add **Upstash Redis** (via Vercel Marketplace) for rate limiting RSVP and checkout (from Phase 7). _Revised in Phase 2:_ auth rate limits use Better Auth's own limiter stored in Postgres (D-17), so Upstash isn't needed yet.                                                                                                                                                                                                   | Agreed |
| D-10 | Move integrations to the phase that first needs them: Resend in Phase 2 (verification email), Cloudinary in Phase 4 (photos).                                                                                                                                                                                                                                                                                                     | Agreed |
| D-11 | **Auth library: Better Auth instead of Auth.js** (chosen by you, 17 Dec 2026). Auth.js v5 is still beta (`5.0.0-beta.32`); its Credentials provider forces JWT sessions (no server-side revocation, which the synopsis's security table requires) and leaves verification/reset to hand-build. Better Auth gives email + password, verification, reset, DB sessions and revocation with a Prisma adapter. See ARCHITECTURE.md §3. | Agreed |
| D-12 | Pin **Prisma 7.x stable** (`7.10.1`). The `prisma` CLI's `latest` tag currently points at `8.0.0-rc.43`, a release candidate; do not install it.                                                                                                                                                                                                                                                                                  | Agreed |
| D-13 | Package manager: **npm** (already installed, Node 22.18).                                                                                                                                                                                                                                                                                                                                                                         | Agreed |
| D-14 | Docs live at repo root, as the synopsis names them.                                                                                                                                                                                                                                                                                                                                                                               | Agreed |
| D-15 | **Contrast-safe brand use.** White on dusty rose is 2.43:1, so CTAs fill with dark rose `#9E6664` (4.63:1). New token rose ink `#8A5553` (5.65:1 on ivory) for rose text and CTA hover. Muted `#756D68` only on ivory/white (4.21:1 on cream fails). Dusty rose and sage are decoration only.                                                                                                                                     | Agreed |
| D-16 | shadcn now builds on **Base UI** (`render` prop, not `asChild`) and the `cn` package (shadcn's own). Link-styled buttons use `buttonVariants()`, which runs through `cn` so caller classes win conflicts.                                                                                                                                                                                                                         | Agreed |
| D-17 | **Auth rate limits live in Postgres** via Better Auth (`storage: "database"`): sign-in and sign-up 5/min, reset and verification emails 3 per 5 min, per IP and route. Works across serverless instances with no extra service.                                                                                                                                                                                                   | Agreed |
| D-18 | **Email transport switch** `EMAIL_TRANSPORT=resend\|file`. Production defaults to Resend and refuses to boot without `RESEND_API_KEY`; local and e2e write JSON files to `.mail/` (git-ignored).                                                                                                                                                                                                                                  | Agreed |
| D-19 | **Admin rights are granted only from the database** (`npm run user:role -- <email> ADMIN`). The `role` field is server-only (`input: false`), so sign-up can never set it; there is no web route that changes roles until Phase 9 adds an audited one.                                                                                                                                                                            | Agreed |
| D-20 | **Form inputs border `#948A83`** (3.4:1 on white, meets WCAG 1.4.11 for UI components). Extends D-15.                                                                                                                                                                                                                                                                                                                             | Agreed |
| D-21 | **Product renamed to Hitsim Studio** (chosen by you, 17 Dec 2026), replacing "Vow & Venue" everywhere users see it: logo (Hitsim _Studio_), site copy, page titles, emails, icon (HS), docs. Internal identifiers stay (`--vv-*` colour tokens, `vv` cookie prefix, local `vowvenue-dev` database, Vercel project slug until the deploy). The synopsis PDF keeps its original file name.                                          | Agreed |
| D-22 | **Gmail sends email until there's a domain.** New `EMAIL_TRANSPORT=smtp` (nodemailer) with a dedicated Gmail account and an app password; about 500 emails a day, fine for testing and early customers. Switch to Resend (one setting) once a domain is bought, before launch. Website uses the free `*.vercel.app` address meanwhile.                                                                                            | Agreed |

### Open business decisions (synopsis ch. 12): needed before Phase 8

| ID   | Question                                          | Placeholder until decided                                       |
| ---- | ------------------------------------------------- | --------------------------------------------------------------- |
| B-01 | How long does a published invitation stay online? | 12 months after the wedding date                                |
| B-02 | What happens when validity ends?                  | Page shows a "this invitation has ended" card; owner can extend |
| B-03 | Are packages transferable between weddings?       | No                                                              |
| B-04 | Refund policy after publication?                  | Full refund before publish; none after                          |
| B-05 | Custom domains: included or separate?             | Separate, Luxury only, post-MVP                                 |
| B-06 | Guest, storage and upload limits per package      | See PRD.md §6                                                   |
| B-07 | Final prices and GST display                      | ₹499 / ₹999 / ₹1,999 / ₹3,499 inclusive of GST                  |

Legal note: terms, privacy and refund policy need a review by a qualified professional before live payments. These docs are not legal or tax advice.

## Environment variables

Defined in ARCHITECTURE.md §9; `.env.example` lists every name with a comment. Phase 2 adds the database, auth and email variables. Locally nothing external is needed: `prisma dev` gives Postgres and `EMAIL_TRANSPORT=file` writes emails to `.mail/`.

## Commands

See [README.md](README.md). `npm run check` runs format check, lint, typecheck and unit tests; `npm run test:e2e` builds and runs Playwright on phone + desktop.

## Phase notes

### Phase 1 Foundation (17 Dec 2026)

- **Stack as installed:** Next.js 16.5.3 (Turbopack, Cache Components + Partial Prefetching on by default), React 19.3.1, Tailwind 4.3 (`@tailwindcss/turbopack` loader, tokens in `globals.css`), shadcn 4 on Base UI, Zod 4.6, motion 15, Vitest 5.1, Playwright 1.66, `@types/node` 22.
- **Routes:** `/`, `/explore`, `/how-it-works`, `/pricing`, `/faq`, `/about`, `/terms`, `/privacy`, `/refund-policy`, branded 404, `robots.txt`, `sitemap.xml`, SVG icon. All static.
- **Honest pre-launch content:** template cards say "In the studio" and aren't links (no detail pages until Phase 3); sample names are labelled; legal pages are marked Draft and `noindex`; no Sign in link until Phase 2; "Create invitation" goes to Explore.
- **Deferred from Phase 1:** `/contact` (needs a form + Resend, Phase 2); `/templates/[slug]` (Phase 3); explore filters (need real templates).
- **Not done: Vercel preview deploy.** The Vercel connector needs authorising (`/mcp`), or deploy with the Vercel CLI once you're signed in.
- **Gotchas (Phase 1):** `new Date()` in a server component breaks static prerender under Cache Components; `LayoutProps`/`PageProps` are generated types, so `typecheck` runs `next typegen` first; `@vitejs/plugin-react` conflicts with Vitest 5 peers and isn't needed.

### Phase 2 Identity (17 Dec 2026)

- **Installed:** Better Auth 1.7.30 (Prisma adapter, `nextCookies`), Prisma 7.10.1 + `@prisma/adapter-pg`, Resend, react-hook-form 7 + `@hookform/resolvers`.
- **Data:** `users` (with `role` CUSTOMER | ADMIN | SUPER_ADMIN), `sessions`, `accounts`, `verifications`, `rate_limits`; every timestamp is `timestamptz`. Migration `prisma/migrations/*_identity`.
- **Routes:** `/register`, `/login`, `/forgot-password`, `/reset-password`, `/verify-email`, `/dashboard` (empty state until Phase 4), `/dashboard/settings` (change password, sign out other devices), `/admin` (user counts by role), `/api/auth/*`. "Sign in" now shows in the marketing header and phone menu.
- **Flows:** sign-up sends a 1-hour confirmation link; signing in before confirming is refused and sends a fresh link; the link signs you in and lands on the dashboard. Password reset links last 1 hour, sign out every device and send a "password changed" email. Messages never reveal whether an email is registered.
- **Guards:** `src/proxy.ts` bounces signed-out visitors from `/dashboard`, `/editor`, `/admin` to `/login?next=…` (cookie check only). Pages then call `requireUser` / `requireRole` (real session lookup); a customer gets a 404 at `/admin`. Services check the role again (`countUsersByRole`).
- **Tests:** 19 unit (roles, `safeNextPath`, schemas, email escaping) and 11 auth e2e (full register → confirm → dashboard → sign out → sign in, unverified refusal, wrong password, one-time links, role escalation via sign-up, reset with other-device sign-out, no enumeration, open-redirect guard, guarded routes, cookie flags and headers, rate limit returns 429). The e2e suite reads emails from `.mail/`.
- **Local database:** `npx prisma dev --name vowvenue-dev --detach` (port 51217). It's PGlite, which takes one connection at a time, so `.env.local` sets `DATABASE_POOL_MAX=1`. Leave it unset on Neon. An older local server named `vowvenue` (port 51214) holds stale tables and can go: `npx prisma dev rm vowvenue`.
- **Accounts set up (17 Dec 2026):** Vercel project `hitsim-studio` (renamed from `vow-and-venue`; team `simmi2k25-4310s-projects`) is linked. Neon (free plan, Singapore `sin1`, Neon Auth off) is added through Vercel Marketplace and connected to the project; the identity migration is applied there. Mumbai isn't offered, so Singapore is the closest region.
- **Env rule:** Vercel holds the Neon URLs for deployments. `.env.local` keeps `DATABASE_URL` pointed at local `prisma dev`, so tests never write into the production database. Don't run `vercel env pull` into `.env.local` (it overwrites `DATABASE_URL`); pull into `.env.vercel` instead if you need to see them. To migrate Neon, run `prisma migrate deploy` with `DATABASE_URL_UNPOOLED` (direct, not pooled).
- **Live:** https://hitsim-studio.vercel.app (production, deployed 17 Dec 2026 with `vercel deploy --prod`; not yet auto-deploying from GitHub). `hitsim-studio.vercel.app` is a project domain, so it's public; the older auto-assigned `vow-and-venue-bay.vercel.app` also works but sign-in only works on the hitsim-studio address (`BETTER_AUTH_URL`).
- **Email:** production sends through Gmail `hitsimstudio@gmail.com` with an app password (D-22). Switch to Resend once there's a domain.
- **Deferred:** `/contact` (Phase 11, with the support inbox); Google sign-in (not in the MVP scope); account deletion (Phase 9 with data export).
- **Gotchas (Phase 2):** session reads must sit inside `<Suspense>` under Cache Components; Vitest aliases `server-only` to a stub; `npm run build` runs `prisma generate` first; Tailwind's `dark:` variant is class-based so a phone in dark mode can't grey out inputs.
