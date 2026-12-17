# Hitsim Studio: roadmap

Version 0.1 · 17 Dec 2026 · Plan by deliverables, not dates. Rough solo estimate for the MVP: 6–10 focused weeks.

Status key: ✅ done · 🟡 in progress · ⏸ waiting on approval · ⬜ not started

| #   | Phase         | Deliverables                                                                                                                                                                                                        | Exit criteria                                                                            | Status                                 |
| --- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------- |
| 0   | Discovery     | PROJECT, PRD, ARCHITECTURE, DATABASE, ROADMAP; decisions D-01–D-14; folder structure                                                                                                                                | You approve the decisions and structure                                                  | ✅                                     |
| 1   | Foundation    | Next.js 16 + TS strict, Tailwind 4 tokens, shadcn, fonts, ESLint/Prettier, Vitest + Playwright wired, env validation, marketing layout + home, explore/pricing/how-it-works/faq/legal shells, Vercel preview deploy | Responsive public routes work at 360/768/1280; lint, typecheck, build pass               | ✅ (deploy pending)                    |
| 2   | Identity      | Prisma + Neon, auth library, register/login/logout/verify/reset (Resend), roles, `proxy.ts` guards, rate limits on auth, SECURITY.md                                                                                | Auth flows pass e2e; customer can't reach /admin; unauthenticated can't reach /dashboard | ✅ (Neon/Resend keys + deploy pending) |
| 3   | Marketplace   | Template + TemplateVersion models, registry, **Royal Gulabi** ported from Gulabi Dwaar, explore filters, template detail with phone/desktop preview, admin template CRUD                                            | Admin activates a template; visitor previews it; customer selects it                     | ⬜                                     |
| 4   | Wedding core  | Wedding CRUD, events (multi-function), couple/family data, Cloudinary signed uploads + media library, dashboard home                                                                                                | Owner manages a wedding end-to-end; IDOR tests pass                                      | ⬜                                     |
| 5   | Editor        | Section forms + Zod schemas, live preview (phone/desktop), autosave with revisions, snapshots/history, mobile editor layout                                                                                         | Edits persist, survive reload, conflict handled, failed save retryable                   | ⬜                                     |
| 6   | Publishing    | Slug picker, publish checklist, snapshot publish, public `/wedding/[slug]`, OG image, noindex drafts, share (WhatsApp, copy, QR), add-to-calendar                                                                   | Published page visible and fast; draft 404s; unpublish works                             | ⬜                                     |
| 7   | Guests & RSVP | Guest CRUD, CSV import/export with row errors, event invites, personal tokens, open RSVP, per-event totals                                                                                                          | RSVP per event works both ways; token can't touch another guest; export correct          | ⬜                                     |
| 8   | Commerce      | Packages + entitlements, checkout, Razorpay test mode, verify + webhook, idempotent finalise, coupons, receipts, publish gated by entitlement                                                                       | Verified payment unlocks; webhook replay harmless; failed payment unlocks nothing        | ⬜                                     |
| 9   | Admin         | Users, orders, refunds, coupons, template versions, analytics (Recharts), audit log                                                                                                                                 | Every admin action is role-checked and audited                                           | ⬜                                     |
| 10  | Hardening     | Security pass, a11y audit, performance budget, Sentry, reconciliation job, backups tested, **remaining 4 templates finished**                                                                                       | Critical test list green; Lighthouse targets met                                         | ⬜                                     |
| 11  | Launch        | Legal pages reviewed, support inbox, final pricing, production env, live keys, smoke tests                                                                                                                          | Operational sign-off                                                                     | ⬜                                     |

## Template production plan

Five templates are the biggest design cost, so they're spread out instead of left to the end:

| Template           | Direction                                                                                                                               | Built in                    |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Royal Gulabi       | Gulabi Dwaar port: palace doors, envelope, rose-gold, multi-function cards                                                              | Phase 3 (proves the system) |
| Floral Blush       | Soft botanical, blush + taupe, pocket-fold envelope opening (mood reference: the stationery photo you shared; artwork must be original) | Phase 5                     |
| Minimal Ivory      | Whitespace, serif type, no illustration                                                                                                 | Phase 6                     |
| Traditional Indian | Motifs, family introductions, long multi-event schedule                                                                                 | Phase 7                     |
| Modern Pastel      | Geometric pastel blocks, compact timeline                                                                                               | Phase 10                    |

Every template must pass the same visual test set (Playwright screenshots at 360 / 768 / 1280, long names, 1 vs 8 events, no photos vs full gallery).

## Critical test list (must be green before launch)

1. Customer A can't read or write Customer B's wedding by changing an ID.
2. Unauthenticated requests can't reach dashboard pages or save endpoints.
3. CUSTOMER can't call any admin action.
4. Draft and unpublished invitations return 404 publicly and are `noindex`.
5. Published page renders on phone, tablet, desktop.
6. An RSVP token can't modify another guest's response.
7. Replaying a webhook doesn't duplicate order or entitlement.
8. A failed payment doesn't unlock publishing.
9. Autosave failure is visible and retryable without losing edits.
10. Malformed CSV rows are rejected with row-level errors.
11. Price is computed server-side; a tampered client amount is ignored.
12. Uploads reject wrong type, oversize files, and another wedding's media IDs.

## Risks

| Risk                        | Mitigation                                                           |
| --------------------------- | -------------------------------------------------------------------- |
| Editor scope creep          | Structured sections only; freeform canvas is out of scope            |
| Too few polished templates  | Templates spread across phases (above)                               |
| Mobile defects              | 360 px first; visual tests per template                              |
| Payment state mismatch      | Single idempotent `finalizeOrder`, webhook dedup, reconciliation job |
| Guest privacy leak          | Public DTOs whitelist fields; tests 4 and 6                          |
| Auth library churn          | D-11; auth hidden behind `src/server/auth`                           |
| Prisma 8 RC tagged `latest` | Pin 7.x (D-12)                                                       |
| Unlicensed assets           | Original or licensed art only; record licences in `ASSETS.md`        |
| Unclear hosting validity    | Decide B-01/B-02 before Phase 8 and show it at checkout              |
| Solo support load           | FAQ, onboarding checklist, admin tools                               |

## Post-MVP

Custom domains · collaborators · WhatsApp automation · multi-language content · planner workspace · advanced analytics · template-creator marketplace · native app (only if data justifies it).
