# Hitsim Studio: architecture

Version 0.1 · 17 Dec 2026

## 1. Shape of the system

```
 Guest / Customer / Admin browser
            │  HTTPS
            ▼
 ┌─────────────────────────── Next.js (App Router) on Vercel ───────────────────────────┐
 │  Routes & layouts  ──►  Server Actions / Route Handlers                              │
 │        │                        │                                                    │
 │        │               auth (session)  ─►  authz helpers (role + ownership)          │
 │        │                        │                                                    │
 │        │                 Zod validation                                              │
 │        │                        ▼                                                    │
 │        │                 Domain services  (wedding, invitation, template, guest,     │
 │        │                                   rsvp, order, entitlement, media, admin)    │
 │        │                        │                                                    │
 │  Template renderer ◄── snapshot │ Prisma ──► Neon PostgreSQL                          │
 │  (public, no editor code)       │                                                    │
 │                                 └─► Integrations: Razorpay · Cloudinary · Resend ·   │
 │                                                   Upstash (rate limit) · Sentry      │
 └──────────────────────────────────────────────────────────────────────────────────────┘
        ▲ signed webhook                               ▲ signed direct upload
     Razorpay                                       Cloudinary
```

Rules:

- **Nothing in a route touches Prisma directly.** Routes call services; services call Prisma.
- **Every service function takes the acting user** and checks role/ownership itself. A forgotten check in a route can't open data.
- **Everything untrusted is parsed by Zod** at the boundary: params, query, body, webhook payloads, and JSON read back from the DB.
- **`server-only`** is imported by every file under `src/server/`, so secrets can't be bundled into client code.

## 2. Stack and versions (checked 17 Dec 2026 with `npm view`)

| Layer              | Choice                               | Current stable | Notes / risk                                                                                                                                                           |
| ------------------ | ------------------------------------ | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework          | Next.js App Router                   | 16.5.3         | Next 16 renamed `middleware.ts` to `proxy.ts`. Use Server Components by default.                                                                                       |
| UI runtime         | React                                | 19.3.1         | —                                                                                                                                                                      |
| Language           | TypeScript, `strict`                 | —              | Plus `noUncheckedIndexedAccess`.                                                                                                                                       |
| Styling            | Tailwind CSS                         | 4.3.5          | v4 is CSS-first: tokens live in `@theme` in `globals.css`, no `tailwind.config.js`.                                                                                    |
| Components         | shadcn/ui                            | CLI            | Copies source into `src/components/ui`; supports Tailwind 4.                                                                                                           |
| Motion             | `motion` (formerly Framer Motion)    | 15.0.3         | Package is now `motion`; import from `motion/react`. Respect `prefers-reduced-motion`.                                                                                 |
| Database           | Neon PostgreSQL                      | —              | Branch per environment.                                                                                                                                                |
| ORM                | Prisma                               | **7.10.1**     | Pin 7.x. The `prisma` CLI's `latest` tag points at `8.0.0-rc.43`, a release candidate. Prisma 7 uses `prisma.config.ts` and a driver adapter (`@prisma/adapter-neon`). |
| Auth               | **Better Auth** (D-11, agreed)       | —              | See §3.                                                                                                                                                                |
| Validation         | Zod                                  | 4.6.7          | Confirm `@hookform/resolvers` supports Zod 4 at install.                                                                                                               |
| Forms              | React Hook Form                      | 7.93.0         | v8 is beta; stay on 7.                                                                                                                                                 |
| Payments           | Razorpay (`razorpay` SDK)            | 2.9.8          | Test mode only until launch.                                                                                                                                           |
| Media              | Cloudinary                           | 2.12.0         | Signed direct uploads.                                                                                                                                                 |
| Email              | Resend (+ React Email)               | 6.48.0         | —                                                                                                                                                                      |
| Rate limit         | Upstash Redis + `@upstash/ratelimit` | —              | Phase 7 for RSVP/checkout (D-09). Auth uses Better Auth's Postgres-backed limiter (D-17).                                                                              |
| Charts             | Recharts                             | 3.11.3         | Dashboard/admin only, never on the public page.                                                                                                                        |
| Unit / integration | Vitest                               | 5.1.2          | —                                                                                                                                                                      |
| E2E / visual       | Playwright                           | 1.66.0         | —                                                                                                                                                                      |
| Monitoring         | Sentry (`@sentry/nextjs`)            | 11.27.0        | Optional until Phase 10.                                                                                                                                               |
| Hosting            | Vercel                               | —              | Preview per PR, production on `main`.                                                                                                                                  |

Exact versions are pinned in `package-lock.json` in Phase 1; this table is updated if anything changes.

## 3. Authentication: decision D-11 (Better Auth, agreed)

The synopsis names Auth.js. Two facts found on 17 Dec 2026 change the picture:

|                                    | Auth.js (`next-auth`)                                                 | Better Auth                             |
| ---------------------------------- | --------------------------------------------------------------------- | --------------------------------------- |
| Version state                      | v5 is still `5.0.0-beta.32`; stable v4 predates the App Router design | Stable releases                         |
| Email + password                   | Credentials provider, documented as discouraged                       | First-class                             |
| Session type with passwords        | **JWT only** with Credentials: no server-side revocation              | Database sessions, list/revoke built in |
| Email verification, password reset | Build them yourself                                                   | Built in (we send mail via Resend)      |
| Prisma                             | Adapter                                                               | Adapter                                 |
| Google sign-in later               | Yes                                                                   | Yes                                     |

The synopsis's security table requires "session revocation", and FR-01 requires verification and reset. Better Auth meets both out of the box, so it's the recommendation. If you'd rather stay with Auth.js as written, it works, but Phase 2 grows by the hand-built pieces and sessions can't be revoked.

Either way, the rest of the app only calls `getSession()` / `requireUser()` / `requireRole()` from `src/server/auth/`, so the library stays swappable.

## 4. Template system (D-06)

A template is **code plus data**:

```
src/templates/
  registry.ts                 componentKey → lazy import of the template
  _shared/                    section contracts, theme types, helpers every template uses
  royal-gulabi/               ported from Gulabi Dwaar
    index.tsx                 TemplateRoot: lays sections out, applies theme
    sections/Cover.tsx, Events.tsx, Faq.tsx, ...
    definition.ts             default TemplateVersion.definition (seeded into DB)
    assets/                   original artwork only
  floral-blush/ minimal-ivory/ traditional-indian/ modern-pastel/
```

`TemplateVersion.definition` (Zod-validated JSON):

```ts
{
  componentKey: "royal-gulabi",
  sections: [{ type: "COVER", required: true, defaults: {...} }, ...],  // allowed + order
  theme: { colors: {...}, fonts: { display, body }, radius },            // defaults, owner may override some
  editableTheme: ["colors.primary", "colors.accent", "fonts.display"],
  limits: { gallery: 30 }
}
```

Section types: `COVER, COUPLE, FAMILY, STORY, EVENT_LIST, VENUE, GALLERY, COUNTDOWN, FAQ, RSVP, CONTACT, FOOTER`. Each has a **versioned Zod schema** in `src/lib/validation/sections/`. Every template implements the same contract for each section it supports, which is what lets a wedding switch templates without losing content.

**Renderer:** `renderInvitation(snapshot)` takes `{ templateVersion, theme, sections, events, media }` and returns the template's component tree. It's used in three places:

| Where                    | Data source                   | Notes                                               |
| ------------------------ | ----------------------------- | --------------------------------------------------- |
| Editor preview           | Live draft (client state)     | Inside an iframe-like frame at phone/desktop widths |
| Owner preview link       | Draft from DB                 | `noindex`, owner-only                               |
| Public `/wedding/[slug]` | **Latest published snapshot** | Server-rendered, cached, revalidated on publish     |

The public route never imports editor code.

## 5. Key flows

### Autosave (FR-07)

Client keeps the draft in state → debounce 800 ms → `PATCH` section with `clientRevision` → server validates, checks ownership, applies optimistic concurrency (`revision` must match, otherwise 409 and the editor offers "reload or overwrite") → returns new revision. Unsaved changes are mirrored to `localStorage` until acknowledged. States: Saving / Saved / Offline / Error (retry).

### Publish (FR-09)

Owner clicks Publish → server: ownership → active entitlement for this wedding → checklist (required sections, at least one event, slug free and valid, media belongs to this wedding, template tier allowed by package) → transaction: write `InvitationSnapshot`, set `publishedSnapshotId`, `status = PUBLISHED`, `publishedAt` → `revalidatePath('/wedding/[slug]')` → return URL. Unpublish sets status back and the route returns 404; the draft and snapshots remain.

### RSVP (FR-10, D-04)

- **Open:** guest submits name, phone, events, responses → rate limit by IP and wedding → Zod → find-or-create `Guest` by (weddingId, normalised phone) → upsert `Rsvp` per `GuestEventInvite` in one transaction.
- **Tokenised:** `/wedding/[slug]?i=<token>` → token is a random 128-bit value, stored as a hash, scoped to one guest → can only update that guest's invites.
- Public responses never include other guests' data.

### Payment (FR-11, FR-12)

1. `POST /api/checkout { weddingId, packageCode, couponCode?, idempotencyKey }` → ownership → price computed **on the server** → `Order(PENDING)` + `OrderItem` snapshot → Razorpay order created → return `{ razorpayOrderId, keyId, amount }`.
2. Browser runs Razorpay Checkout → handler posts signature to `/api/checkout/verify` → server verifies HMAC → marks `Payment` verified. **This alone does not unlock anything visible until the order is finalised.**
3. `POST /api/webhooks/razorpay` → verify `X-Razorpay-Signature` against the raw body → insert `WebhookEvent` (unique provider event ID; duplicate = 200 and stop) → transaction: Payment + Order → PAID, create `Entitlement` → email receipt after commit.
4. Finalisation is one idempotent function, `finalizeOrder(orderId)`, called from both 2 and 3; whichever arrives first wins and the second is a no-op.
5. A reconciliation job (Phase 10) checks PENDING orders older than 30 min against the Razorpay API.

## 6. Code boundaries

| Layer                          | Folder                    | May import                                  |
| ------------------------------ | ------------------------- | ------------------------------------------- |
| Routes, layouts                | `src/app`                 | components, server (via actions), lib       |
| UI components                  | `src/components`          | lib, other components                       |
| Templates                      | `src/templates`           | lib, `_shared` (never server, never editor) |
| Domain services                | `src/server/services`     | db, authz, integrations, lib                |
| Auth / authz                   | `src/server/auth`         | db                                          |
| Integrations                   | `src/server/integrations` | lib (one adapter per provider)              |
| Validation, money, slug, dates | `src/lib`                 | nothing app-specific                        |

## 7. Proposed folder structure

```
project wedding/
├─ PROJECT.md  PRD.md  ARCHITECTURE.md  DATABASE.md  ROADMAP.md  SECURITY.md  README.md
├─ prisma/
│  ├─ schema.prisma
│  ├─ migrations/
│  └─ seed.ts                         packages, templates, an admin (dev only)
├─ prisma.config.ts
├─ public/                            favicons, OG defaults
├─ src/
│  ├─ app/
│  │  ├─ (marketing)/                 /, explore, templates/[slug], pricing, how-it-works,
│  │  │                               about, contact, faq, terms, privacy, refund-policy
│  │  ├─ (auth)/                      login, register, forgot-password, reset-password, verify-email
│  │  ├─ (dashboard)/dashboard/       page (home), weddings/, weddings/[id]/ (overview, guests,
│  │  │                               orders), orders/, settings/
│  │  ├─ editor/[weddingId]/          focused editor workspace
│  │  ├─ wedding/[slug]/              public invitation (+ opengraph-image)
│  │  ├─ admin/                       dashboard, templates, orders, users, coupons, audit
│  │  ├─ api/                         auth/[...all], checkout, webhooks/razorpay,
│  │  │                               public/rsvp, uploads/sign
│  │  ├─ globals.css                  Tailwind 4 @theme brand tokens
│  │  └─ layout.tsx
│  ├─ components/
│  │  ├─ ui/                          shadcn primitives
│  │  ├─ marketing/ dashboard/ editor/ admin/ shared/
│  ├─ templates/                      see §4
│  ├─ server/                         server-only
│  │  ├─ db.ts
│  │  ├─ auth/                        session, requireUser, requireRole
│  │  ├─ authz/                       canAccessWedding, assertOwner...
│  │  ├─ services/                    wedding, invitation, template, guest, rsvp,
│  │  │                               order, entitlement, media, coupon, audit
│  │  └─ integrations/                razorpay, cloudinary, resend, ratelimit, analytics
│  ├─ lib/
│  │  ├─ validation/                  Zod schemas (+ sections/)
│  │  ├─ money.ts  slug.ts  dates.ts  phone.ts  result.ts
│  └─ emails/                         React Email templates
├─ tests/
│  ├─ unit/  integration/  e2e/  fixtures/
├─ .env.example   .gitignore   eslint / prettier / tsconfig / vitest / playwright configs
```

## 8. API conventions

- Mutations from our own UI use **Server Actions**; anything called by third parties or public guests uses **Route Handlers** under `/api`.
- One result shape: `{ ok: true, data }` or `{ ok: false, error: { code, message, fields? } }`.
- Status codes: 200/201, 400 validation, 401 no session, 403 not allowed, 404 (also used for "exists but not yours", so IDs can't be probed), 409 conflict, 429 rate limited, 500 without stack traces.
- Lists are cursor-paginated.

## 9. Environment variables

| Variable                                                               | Scope                        | Needed from |
| ---------------------------------------------------------------------- | ---------------------------- | ----------- |
| `DATABASE_URL`                                                         | server (pooled)              | Phase 2     |
| `DIRECT_URL`                                                           | server (migrations)          | Phase 2     |
| `BETTER_AUTH_SECRET`                                                   | server                       | Phase 2     |
| `BETTER_AUTH_URL`                                                      | server                       | Phase 2     |
| `NEXT_PUBLIC_APP_URL`                                                  | public                       | Phase 1     |
| `DATABASE_POOL_MAX` (optional; `1` for local `prisma dev`)             | server                       | Phase 2     |
| `EMAIL_TRANSPORT` (`resend`, `smtp` or `file`)                         | server                       | Phase 2     |
| `SMTP_USER`, `SMTP_PASS` (+ optional `SMTP_HOST`, `SMTP_PORT`)         | server                       | Phase 2     |
| `RESEND_API_KEY`, `EMAIL_FROM`                                         | server                       | Phase 2     |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`                   | server                       | Phase 7     |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | server                       | Phase 4     |
| `RAZORPAY_KEY_ID`                                                      | server, returned to checkout | Phase 8     |
| `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`                       | server                       | Phase 8     |
| `SENTRY_DSN`                                                           | server + public DSN          | Phase 10    |

`.env` is git-ignored; `.env.example` lists names only. Variables are validated at boot with Zod (`src/server/env.ts`) so a missing key fails loudly.

## 10. Accounts you'll need (free tiers are enough until launch)

Neon · Vercel · Resend · Upstash · Cloudinary · Razorpay (test mode) · Sentry (optional) · GitHub.
