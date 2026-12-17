# Vow & Venue: project status

> Every love story deserves a beautiful invitation.

A premium, India-first, mobile-first SaaS for digital wedding invitations and shareable wedding websites.
Source of truth: `Vow_and_Venue_Product_Synopsis_and_Build_Guide.pdf` (v1.0, 17 Dec 2026), refined by the decisions below.

|                        |                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------- |
| **Current phase**      | 2 Identity (not started; waiting for your go-ahead)                                                |
| **Last completed**     | 1 Foundation, 17 Dec 2026 (Vercel deploy still pending, see Phase 1 notes)                         |
| **Started**            | 17 Dec 2026                                                                                        |
| **Template reference** | `D:\gulabi-dwaar-images`: the Gulabi Dwaar static invite becomes the first template (Royal Gulabi) |

## Documents

| File                               | Holds                                                                 |
| ---------------------------------- | --------------------------------------------------------------------- |
| [PRD.md](PRD.md)                   | Users, stories, requirements, acceptance criteria, packages           |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Stack, versions, boundaries, template system, folder structure, flows |
| [DATABASE.md](DATABASE.md)         | ERD, models, constraints, indexes, migration policy                   |
| [ROADMAP.md](ROADMAP.md)           | Phases, exit criteria, status, risks                                  |
| SECURITY.md                        | Added in Phase 2                                                      |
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
| D-09 | Add **Upstash Redis** (via Vercel Marketplace) for rate limiting RSVP, auth and checkout; in-memory fallback in local dev.                                                                                                                                                                                                                                                                                                        | Agreed |
| D-10 | Move integrations to the phase that first needs them: Resend in Phase 2 (verification email), Cloudinary in Phase 4 (photos).                                                                                                                                                                                                                                                                                                     | Agreed |
| D-11 | **Auth library: Better Auth instead of Auth.js** (chosen by you, 17 Dec 2026). Auth.js v5 is still beta (`5.0.0-beta.32`); its Credentials provider forces JWT sessions (no server-side revocation, which the synopsis's security table requires) and leaves verification/reset to hand-build. Better Auth gives email + password, verification, reset, DB sessions and revocation with a Prisma adapter. See ARCHITECTURE.md §3. | Agreed |
| D-12 | Pin **Prisma 7.x stable** (`7.10.1`). The `prisma` CLI's `latest` tag currently points at `8.0.0-rc.43`, a release candidate; do not install it.                                                                                                                                                                                                                                                                                  | Agreed |
| D-13 | Package manager: **npm** (already installed, Node 22.18).                                                                                                                                                                                                                                                                                                                                                                         | Agreed |
| D-14 | Docs live at repo root, as the synopsis names them.                                                                                                                                                                                                                                                                                                                                                                               | Agreed |
| D-15 | **Contrast-safe brand use.** White on dusty rose is 2.43:1, so CTAs fill with dark rose `#9E6664` (4.63:1). New token rose ink `#8A5553` (5.65:1 on ivory) for rose text and CTA hover. Muted `#756D68` only on ivory/white (4.21:1 on cream fails). Dusty rose and sage are decoration only.                                                                                                                                     | Agreed |
| D-16 | shadcn now builds on **Base UI** (`render` prop, not `asChild`) and the `cn` package (shadcn's own). Link-styled buttons use `buttonVariants()`, which runs through `cn` so caller classes win conflicts.                                                                                                                                                                                                                         | Agreed |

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

Defined in ARCHITECTURE.md §9. Phase 1 needs only `NEXT_PUBLIC_APP_URL` (defaults to `http://localhost:3000`). See `.env.example`.

## Commands

See [README.md](README.md). `npm run check` runs format check, lint, typecheck and unit tests; `npm run test:e2e` builds and runs Playwright on phone + desktop.

## Phase notes

### Phase 1 Foundation (17 Dec 2026)

- **Stack as installed:** Next.js 16.5.3 (Turbopack, Cache Components + Partial Prefetching on by default), React 19.3.1, Tailwind 4.3 (`@tailwindcss/turbopack` loader, tokens in `globals.css`), shadcn 4 on Base UI, Zod 4.6, motion 15, Vitest 5.1, Playwright 1.66, `@types/node` 22.
- **Routes:** `/`, `/explore`, `/how-it-works`, `/pricing`, `/faq`, `/about`, `/terms`, `/privacy`, `/refund-policy`, branded 404, `robots.txt`, `sitemap.xml`, SVG icon. All static.
- **Honest pre-launch content:** template cards say "In the studio" and aren't links (no detail pages until Phase 3); sample names are labelled; legal pages are marked Draft and `noindex`; no Sign in link until Phase 2; "Create invitation" goes to Explore.
- **Deferred from Phase 1:** `/contact` (needs a form + Resend, Phase 2); `/templates/[slug]` (Phase 3); explore filters (need real templates).
- **Not done: Vercel preview deploy.** The Vercel connector needs authorising (`/mcp`), or deploy with the Vercel CLI once you're signed in.
- **Gotchas:** `new Date()` in a server component breaks static prerender under Cache Components; `LayoutProps`/`PageProps` are generated types, so `typecheck` runs `next typegen` first; `@vitejs/plugin-react` conflicts with Vitest 5 peers and isn't needed.
