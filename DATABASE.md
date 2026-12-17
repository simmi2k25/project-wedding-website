# Hitsim Studio: database design

Version 0.1 · 17 Dec 2026 · PostgreSQL (Neon) via Prisma 7.

This is the conceptual model to agree on before the first migration (Phase 2). Prisma syntax is written in Phase 2; auth tables follow whatever the chosen auth library's adapter requires (D-11).

## 1. ERD (MVP)

```
User 1─* Session                     User 1─* Account (auth adapter)
User 1─* Wedding ─1 Invitation ─* InvitationSection
                    Invitation ─* InvitationSnapshot   (publishedSnapshotId → one of them)
                    Invitation *─1 TemplateVersion *─1 Template
Wedding 1─* WeddingEvent
Wedding 1─* Guest 1─* GuestEventInvite *─1 WeddingEvent
                       GuestEventInvite 1─0..1 Rsvp
Wedding 1─* Media
Wedding 1─* Entitlement *─1 Package
User 1─* Order (weddingId) 1─* OrderItem
                           1─* Payment
Order *─0..1 Coupon
WebhookEvent (standalone, unique provider id)
AuditLog (actor → User)        Notification (→ User)
```

## 2. Models

Conventions: `id` is a `cuid2` string; every table has `createdAt`, and mutable tables `updatedAt`. Money is `Int` paise. Times are `timestamptz`; each wedding and event stores an IANA `timezone` (default `Asia/Kolkata`).

| Model                                | Key fields                                                                                                                                                                                                   | Notes                                                                             |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| **User**                             | name, email (unique, lower-cased), emailVerified, role `CUSTOMER\|ADMIN\|SUPER_ADMIN`, deletedAt                                                                                                             | Password hash lives where the auth library puts it                                |
| **Session / Account / Verification** | per auth adapter                                                                                                                                                                                             | Sessions revocable                                                                |
| **Wedding**                          | ownerId, title, slug (unique, nullable until chosen), status `DRAFT\|PUBLISHED\|ARCHIVED`, weddingDate, timezone, city, partnerOneName, partnerTwoName, hashtag, musicMediaId?, archivedAt                   | Slug reserved list: admin, api, login...                                          |
| **Template**                         | key (unique, = componentKey), name, category, style, tier `STANDARD\|PREMIUM`, description, isActive, sortOrder, previewImages JSON, currentVersionId                                                        | No price (D-02)                                                                   |
| **TemplateVersion**                  | templateId, version (int), definition JSON, changelog, publishedAt                                                                                                                                           | Unique (templateId, version). Immutable once used                                 |
| **Invitation**                       | weddingId (unique), templateVersionId, theme JSON, revision (int), publishedSnapshotId?, publishedAt?                                                                                                        | Theme = owner overrides only                                                      |
| **InvitationSection**                | invitationId, type, schemaVersion, content JSON, sortOrder, isVisible, revision                                                                                                                              | Unique (invitationId, type) in MVP. **Draft source of truth** (D-05)              |
| **InvitationSnapshot**               | invitationId, kind `PUBLISH\|AUTO\|MANUAL`, data JSON (template version, theme, sections, events, media refs), createdAt                                                                                     | Public page reads the published one; also version history                         |
| **WeddingEvent**                     | weddingId, name, kind (MEHENDI, SANGEET, HALDI, WEDDING, RECEPTION, OTHER), startsAt, endsAt, timezone, venueName, address, mapUrl?, lat?, lng?, dressCode?, note?, sortOrder, rsvpEnabled, isAddressPrivate | Relational, not JSON: RSVPs point here                                            |
| **Guest**                            | weddingId, name, phoneE164?, email?, groupName?, source `MANUAL\|CSV\|PUBLIC_RSVP`, partySizeMax?, tokenHash (unique)?, notes?                                                                               | Unique (weddingId, phoneE164) where phone present                                 |
| **GuestEventInvite**                 | guestId, eventId                                                                                                                                                                                             | Unique (guestId, eventId)                                                         |
| **Rsvp**                             | inviteId (unique), response `ATTENDING\|DECLINED`, partySize, message?, respondedAt, ipHash                                                                                                                  | One per invite; edits overwrite + bump updatedAt. "Pending" = invite without Rsvp |
| **Media**                            | weddingId, ownerId, provider, providerAssetId (unique), url, kind `IMAGE\|AUDIO`, width, height, bytes, altText, caption, sortOrder, deletedAt                                                               | Binaries never in Postgres                                                        |
| **Package**                          | code (unique: ESSENTIAL, CLASSIC, SIGNATURE, LUXURY), name, pricePaise, features JSON, isActive, sortOrder                                                                                                   | features Zod-validated                                                            |
| **Entitlement**                      | weddingId, packageId, orderId (unique), startsAt, expiresAt?, revokedAt?                                                                                                                                     | A wedding's effective package = highest active one                                |
| **Order**                            | userId, weddingId, status `PENDING\|PAID\|FAILED\|REFUNDED\|PARTIALLY_REFUNDED\|CANCELLED`, subtotalPaise, discountPaise, totalPaise, currency `INR`, couponId?, idempotencyKey (unique), paidAt?            |                                                                                   |
| **OrderItem**                        | orderId, packageId?, nameSnapshot, unitPricePaise, quantity                                                                                                                                                  | Snapshot survives price changes                                                   |
| **Payment**                          | orderId, provider, providerOrderId (unique), providerPaymentId (unique, nullable), amountPaise, status, method?, verifiedAt?, raw JSON (redacted)                                                            |                                                                                   |
| **WebhookEvent**                     | provider, providerEventId (unique), type, payloadHash, status `RECEIVED\|PROCESSED\|FAILED\|IGNORED`, error?, processedAt?                                                                                   | Dedup key                                                                         |
| **Coupon**                           | code (unique, upper-cased), kind `PERCENT\|FLAT`, value, startsAt, endsAt, maxRedemptions, redemptions, perUserLimit, isActive                                                                               | Redemption counted in the finalise transaction                                    |
| **Notification**                     | userId, channel `EMAIL\|IN_APP`, type, title, body, readAt?, deliveryStatus                                                                                                                                  |                                                                                   |
| **AuditLog**                         | actorId?, action, targetType, targetId, metadata JSON, ipHash?, createdAt                                                                                                                                    | Append-only                                                                       |

Deferred: `WeddingCollaborator`, `CustomDomain`, analytics rollups.

## 3. Why these shapes

- **Guest ↔ Event is many-to-many** through `GuestEventInvite`, and **RSVP hangs off the invite**, so a guest can accept the Mehendi and decline the Reception.
- **Events are relational, sections are JSON.** Events are queried and joined (RSVP totals per event); section content is template-specific and validated by Zod on read and write.
- **Snapshots** decouple what guests see from what the owner is typing (D-05) and give version history for free.
- **Order carries weddingId** (D-03) so payment unlocks exactly one wedding.

## 4. Constraints and indexes

Unique: `User.email`, `Wedding.slug`, `Template.key`, `(templateId, version)`, `Invitation.weddingId`, `(invitationId, type)`, `(weddingId, phoneE164)`, `Guest.tokenHash`, `(guestId, eventId)`, `Rsvp.inviteId`, `Media.providerAssetId`, `Package.code`, `Entitlement.orderId`, `Order.idempotencyKey`, `Payment.providerOrderId`, `Payment.providerPaymentId`, `WebhookEvent.providerEventId`, `Coupon.code`.

Indexes: every foreign key; `Wedding(ownerId, status)`, `Wedding(slug)`, `WeddingEvent(weddingId, startsAt)`, `Guest(weddingId, groupName)`, `Order(userId, createdAt)`, `Order(status, createdAt)`, `Template(isActive, sortOrder)`, `AuditLog(targetType, targetId)`, `AuditLog(createdAt)`.

## 5. Deletion policy

| Record                                 | Rule                                                                                                       |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Wedding with no orders                 | Hard delete (cascades sections, events, guests, media rows; media assets deleted from Cloudinary by a job) |
| Wedding with orders                    | Archive only; guest PII can be anonymised on request                                                       |
| User                                   | Soft delete + anonymise; orders and payments kept for financial retention                                  |
| Order, Payment, WebhookEvent, AuditLog | Never deleted by the app                                                                                   |
| TemplateVersion in use                 | Never deleted; templates are retired with `isActive = false`                                               |

## 6. Transactions

Order finalisation (payment + order + entitlement + coupon count), publish (snapshot + invitation + wedding status), RSVP submit (guest find-or-create + invites + rsvps), CSV import (all valid rows or none, row-level error report).

## 7. Migration policy

- `prisma migrate dev` locally against a Neon dev branch; every migration reviewed and committed.
- Preview/production run `prisma migrate deploy` as a build step; **never `db push` against shared databases.**
- Destructive changes go expand → backfill → contract over two deploys.
- Seed (`prisma/seed.ts`) creates packages and templates in every environment, and demo users only in development.
