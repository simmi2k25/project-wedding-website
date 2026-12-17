# Hitsim Studio: product requirements

Version 0.1 · 17 Dec 2026 · Derived from the synopsis plus decisions in [PROJECT.md](PROJECT.md).

## 1. Product in one paragraph

A couple (or their family) chooses a wedding invitation design, fills in a guided editor (names, families, functions, venues, photos), previews it on phone and desktop, buys a package, publishes a page at `hitsimstudio.example/wedding/<slug>` and shares that one link on WhatsApp. Guests open it without an account, see every function, get directions, and RSVP per function. The couple watches responses come in and exports them. The platform owner curates templates and runs orders from an admin console.

**Positioning:** for couples and families who want a beautiful, easy-to-share wedding invitation, without design or coding skills.

## 2. Principles

| Principle           | In practice                                                            |
| ------------------- | ---------------------------------------------------------------------- |
| Design quality      | Five excellent templates at launch, not fifty average ones             |
| Mobile-first        | Guest pages are designed and tested at 360 px first                    |
| Guided editing      | Structured section forms; no freeform canvas in MVP                    |
| Trust               | Clear prices, verified payments, privacy controls, reliable publishing |
| Ownership isolation | A wedding is visible only to its owner and authorised admins           |
| Maintainability     | Templates, content, rendering, billing and guests are separate modules |

## 3. Users and roles

| Role                   | Can                                                                               | Cannot                                        |
| ---------------------- | --------------------------------------------------------------------------------- | --------------------------------------------- |
| **GUEST** (no account) | View a published page, RSVP, open directions, add events to calendar              | See drafts, other guests' data, any dashboard |
| **CUSTOMER**           | Create/edit/publish own weddings, manage own guests, buy packages, see own orders | Touch anyone else's records; call admin APIs  |
| **ADMIN**              | Manage templates, view customers and orders, issue refunds, manage coupons        | Change roles or platform settings             |
| **SUPER_ADMIN**        | Everything ADMIN can, plus role management, platform settings, audit log          | —                                             |
| Planner, Collaborator  | _Post-MVP_                                                                        | —                                             |

## 4. User stories (MVP)

### Customer

- **US-01** As a visitor I can browse templates by category, style and tier, and preview one on a phone frame, so I can pick a design before signing up.
- **US-02** I can register with email + password, verify my email, sign in, sign out and reset a forgotten password.
- **US-03** I can create a wedding project (couple names, date, city) and choose a template.
- **US-04** I can edit each section (Cover, Couple, Families, Story, Events, Venue, Gallery, Countdown, FAQ, RSVP, Contact, Footer), hide sections, and reorder the optional ones.
- **US-05** I can add several functions (Mehendi, Sangeet, Haldi, Wedding, Reception), each with its own time, venue, dress code and map link.
- **US-06** I can upload, reorder, caption and remove photos.
- **US-07** My work autosaves; I always see Saving / Saved / Offline / Error, and a failed save can be retried without losing edits.
- **US-08** I can switch the preview between phone and desktop.
- **US-09** I can buy a package for this wedding and get a receipt by email.
- **US-10** I can pick a slug, pass the publish checklist and publish; I get the link, a WhatsApp share button and a QR code. I can unpublish without losing my draft.
- **US-11** I can import a guest list from CSV, see row-level errors, assign guests to functions, and send personal RSVP links.
- **US-12** I can see per-function totals (accepted, declined, pending, head count) and export them as CSV.

### Guest

- **US-20** I open the link on my phone and the page loads fast on a slow connection.
- **US-21** I can see each function's date, time, venue, dress code, and open directions.
- **US-22** I can RSVP for each function separately (attending / not, number of people, message) without an account, and see a confirmation.
- **US-23** If I came from a personal link, my name is prefilled and I can change my answer later.

### Admin

- **US-30** I can create, edit, version, activate and retire templates.
- **US-31** I can search customers and orders, see payment state, and record a refund.
- **US-32** I can create coupons with dates and usage limits.
- **US-33** Every admin action is written to an audit log.

## 5. Functional requirements

| ID    | Requirement                                                        | Priority | Phase    |
| ----- | ------------------------------------------------------------------ | -------- | -------- |
| FR-01 | Register, login, logout, verify email, reset password              | Must     | 2        |
| FR-02 | Create, update, archive, delete own weddings                       | Must     | 4        |
| FR-03 | Browse, filter, preview active templates                           | Must     | 3        |
| FR-04 | Create invitation draft from a template version                    | Must     | 5        |
| FR-05 | Edit structured sections and wedding events                        | Must     | 4–5      |
| FR-06 | Upload, reorder, remove media (signed uploads)                     | Must     | 4        |
| FR-07 | Autosave with visible save/error state                             | Must     | 5        |
| FR-08 | Phone and desktop preview                                          | Must     | 5        |
| FR-09 | Publish/unpublish at a unique slug; drafts never public or indexed | Must     | 6        |
| FR-10 | Validated, rate-limited RSVP (open + tokenised, per function)      | Must     | 7        |
| FR-11 | Server-created orders, verified payment callbacks and webhooks     | Must     | 8        |
| FR-12 | Grant entitlement to a wedding only after verified payment         | Must     | 8        |
| FR-13 | Admin manages templates, customers, orders, coupons                | Must     | 3, 9     |
| FR-14 | Export guests and RSVPs (CSV)                                      | Should   | 7        |
| FR-18 | WhatsApp share + QR code on publish                                | Should   | 6        |
| FR-19 | Add-to-calendar per function (.ics / Google)                       | Should   | 6        |
| FR-15 | Custom domains                                                     | Could    | post-MVP |
| FR-16 | Collaborator access                                                | Could    | post-MVP |
| FR-17 | Freeform drag-and-drop builder                                     | Later    | —        |

FR-18 and FR-19 are new: Gulabi Dwaar already has both, and they cost little.

## 6. Packages and entitlements (proposal; see B-01 to B-07)

Prices include GST. One package = one wedding.

|                                | **Essential** ₹499 | **Classic** ₹999   | **Signature** ₹1,999    | **Luxury** ₹3,499       |
| ------------------------------ | ------------------ | ------------------ | ----------------------- | ----------------------- |
| Publish public page            | ✓                  | ✓                  | ✓                       | ✓                       |
| Template tier                  | Standard           | Standard + Premium | Standard + Premium      | Standard + Premium      |
| Functions (events)             | 2                  | 10                 | 10                      | 10                      |
| Gallery photos                 | 6                  | 30                 | 60                      | 100                     |
| RSVP                           | —                  | ✓ open RSVP        | ✓ open + personal links | ✓ open + personal links |
| Guest list + CSV import/export | —                  | —                  | ✓ (up to 1,000)         | ✓ (up to 3,000)         |
| Views and RSVP analytics       | basic count        | basic count        | ✓                       | ✓                       |
| Music                          | —                  | ✓                  | ✓                       | ✓                       |
| Online until                   | B-01               | B-01               | B-01                    | B-01                    |
| Priority support               | —                  | —                  | —                       | ✓                       |

**Free (no package):** account, unlimited drafts, full editor, owner-only preview. Nothing is public until paid.

Entitlements are stored as data (`Package.features` JSON, validated by Zod), so changing a limit is a data change, not a code change.

## 7. Non-functional requirements

| Area          | Target                                                                                                                                   |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Performance   | Public page: LCP < 2.5 s on throttled 4G, < 150 KB JS; images via CDN transforms                                                         |
| Accessibility | WCAG 2.2 AA: semantic headings, keyboard access, visible focus, labels, contrast; status never by colour alone; reduced-motion respected |
| Security      | Server-side authz on every operation, Zod on every input, rate limits, signed uploads, secrets server-only                               |
| SEO           | Marketing pages indexed; published invitations get OG/Twitter cards; drafts `noindex` and 404 to the public                              |
| Privacy       | Guest phone/email never in public responses or analytics                                                                                 |
| Reliability   | Webhooks idempotent and replay-safe; failed saves never silently dropped                                                                 |

## 8. MVP acceptance checklist

- [ ] Five templates render consistently on phone, tablet and desktop
- [ ] Customer creates a wedding and edits every required section
- [ ] Autosave, preview and publish work reliably
- [ ] Public page shows only the published snapshot
- [ ] Guest RSVPs per function without an account
- [ ] Owner sees per-function totals and exports CSV
- [ ] Entitlement granted only after verified payment; webhook replay is harmless
- [ ] Admin manages templates and orders
- [ ] IDOR, role-escalation and payment tests pass
- [ ] Terms, privacy and refund policy visible before checkout

## 9. Success metrics (baseline after launch, no targets yet)

Template view → signup · signup → first wedding · draft → publish (and time) · paid conversion and AOV · views and RSVP completion · webhook success rate · tickets per paid order.

## 10. Out of scope for MVP

Custom domains, collaborators, planner workspaces, freeform canvas, bulk SMS/WhatsApp automation, multi-language content, native apps, template-creator marketplace.
