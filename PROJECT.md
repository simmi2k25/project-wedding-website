# Vow & Venue: project status

> Every love story deserves a beautiful invitation.

A premium, India-first, mobile-first SaaS for digital wedding invitations and shareable wedding websites.
Source of truth: `Vow_and_Venue_Product_Synopsis_and_Build_Guide.pdf` (v1.0, 17 Dec 2026), refined by the decisions below.

| | |
|---|---|
| **Current phase** | 0 Discovery: docs written, **waiting for approval of decisions D-01 to D-14 and the folder structure** |
| **Next phase** | 1 Foundation (Next.js app, design system, marketing site) |
| **Started** | 17 Dec 2026 |
| **Template reference** | `D:\gulabi-dwaar-images`: the Gulabi Dwaar static invite becomes the first template (Royal Gulabi) |

## Documents

| File | Holds |
|---|---|
| [PRD.md](PRD.md) | Users, stories, requirements, acceptance criteria, packages |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Stack, versions, boundaries, template system, folder structure, flows |
| [DATABASE.md](DATABASE.md) | ERD, models, constraints, indexes, migration policy |
| [ROADMAP.md](ROADMAP.md) | Phases, exit criteria, status, risks |
| SECURITY.md | Added in Phase 2 |
| README.md | Added in Phase 1 (setup and commands) |

## Working agreement (from synopsis ch. 18)

1. One phase at a time. Plan, build, test, report, commit, stop.
2. Read these docs and the relevant code before changing anything; preserve working code.
3. Every task reports: files changed, commands run, test results, migrations, known limitations.
4. Migrations, payment and security code get a manual review.
5. No stack or architecture change without written trade-offs and approval.
6. Definition of done: UI + server validation + authorization + loading/empty/error states + DB behaviour + tests + docs. Fake data or dead controls are not done.

## Decision log

Status: **Proposed** = awaiting your OK, **Agreed** = locked, **Open** = business decision still needed.

| ID | Decision | Status |
|---|---|---|
| D-01 | Code lives in `D:\project wedding` (new git repo). Gulabi Dwaar repo stays untouched as reference. | Agreed |
| D-02 | **One pricing model: packages, per wedding.** Templates have a `tier` (STANDARD / PREMIUM) instead of their own price. Premium templates need Classic or above. Creating, editing and previewing is free; **publishing needs a paid package.** | Proposed |
| D-03 | **Purchases attach to a wedding.** `Order.weddingId` and `Entitlement.weddingId`; one package unlocks one wedding. Upgrades pay the difference. | Proposed |
| D-04 | **RSVP supports both modes.** Open RSVP on the public page (guest enters name + phone, picks events) and personal tokenised links when the couple imports a guest list. Open RSVPs create a `Guest` with `source = PUBLIC_RSVP`, deduplicated by phone. | Proposed |
| D-05 | **One source of truth for content.** `InvitationSection` rows hold draft content; `Invitation` holds theme + status only. **Publishing writes an immutable `InvitationSnapshot`; the public page renders the latest published snapshot**, so autosaved half-edits never leak to guests. | Proposed |
| D-06 | **A template is code + data.** Each template is a React component set in `src/templates/<key>/`; its `TemplateVersion.definition` JSON lists allowed sections, defaults and theme tokens. The DB row points at the code by `componentKey`. | Proposed |
| D-07 | Route fixes: add `/terms`, `/privacy`, `/refund-policy`, `/dashboard/settings`; guests move to `/dashboard/weddings/[id]/guests`. | Proposed |
| D-08 | Section types gain **FAQ** (travel, stay, dress, weather). Music becomes a wedding-level setting with a **tap-to-play** button, never autoplay. | Proposed |
| D-09 | Add **Upstash Redis** (via Vercel Marketplace) for rate limiting RSVP, auth and checkout; in-memory fallback in local dev. | Proposed |
| D-10 | Move integrations to the phase that first needs them: Resend in Phase 2 (verification email), Cloudinary in Phase 4 (photos). | Proposed |
| D-11 | **Auth library: Better Auth instead of Auth.js.** Auth.js v5 is still beta (`5.0.0-beta.32`); its Credentials provider forces JWT sessions (no server-side revocation, which the synopsis's security table requires) and leaves verification/reset to hand-build. Better Auth gives email + password, verification, reset, DB sessions and revocation with a Prisma adapter. See ARCHITECTURE.md §3. | **Proposed: needs your call** |
| D-12 | Pin **Prisma 7.x stable** (`7.10.1`). The `prisma` CLI's `latest` tag currently points at `8.0.0-rc.43`, a release candidate; do not install it. | Proposed |
| D-13 | Package manager: **npm** (already installed, Node 22.18). | Proposed |
| D-14 | Docs live at repo root, as the synopsis names them. | Proposed |

### Open business decisions (synopsis ch. 12): needed before Phase 8

| ID | Question | Placeholder until decided |
|---|---|---|
| B-01 | How long does a published invitation stay online? | 12 months after the wedding date |
| B-02 | What happens when validity ends? | Page shows a "this invitation has ended" card; owner can extend |
| B-03 | Are packages transferable between weddings? | No |
| B-04 | Refund policy after publication? | Full refund before publish; none after |
| B-05 | Custom domains: included or separate? | Separate, Luxury only, post-MVP |
| B-06 | Guest, storage and upload limits per package | See PRD.md §6 |
| B-07 | Final prices and GST display | ₹499 / ₹999 / ₹1,999 / ₹3,499 inclusive of GST |

Legal note: terms, privacy and refund policy need a review by a qualified professional before live payments. These docs are not legal or tax advice.

## Environment variables

Defined in ARCHITECTURE.md §9. Nothing is set yet.

## Commands

None yet (Phase 1 creates the app).
