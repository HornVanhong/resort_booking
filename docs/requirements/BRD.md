# Business Requirements Document (BRD)

> **Project:** Resort Booking Cambodia
> **Owner:** Product owner
> **Status:** BR-001 through BR-005 remain Draft. BR-006/BR-007 are approved for Phase 1 static UI, BR-008 is approved for the static guest journey (Phases 2A–2C), and BR-009 is approved for static customer/owner/admin portal prototypes and their frontend integration only.
> **Last Updated:** 2026-12-29

## 1. Background & Problem

Travelers need a convenient way to discover and compare resorts in Cambodia and reserve rooms. Resort operators need a centralized way to publish property information, maintain room availability and manage reservations. The platform provides a shared marketplace connecting travelers and resort operators.

## 2. Objectives & Success Metrics

| ID | Objective | Metric | Initial target | Deadline |
|---|---|---|---|---|
| BR-001 | Make resort discovery easier | Customer can search and view published resort listings | Acceptance tests pass | MVP |
| BR-002 | Enable reliable reservations | Successful booking never exceeds available room inventory | Zero oversells in concurrency tests | MVP |
| BR-003 | Enable owners to manage listings | Approved owners can manage only their own resorts | Authorization tests pass | MVP |
| BR-004 | Establish trusted marketplace content | Resorts are not public until approved by an administrator | All public listings have approved status | MVP |
| BR-005 | Support local and international visitors | Core customer journeys available in English and Khmer | Both locales pass UI review | MVP |

### Phase 1 static experience

| ID | Objective | Success measure | Derived from | Status |
|---|---|---|---|---|
| BR-006 | Let travelers explore Cambodian resorts before live search is connected | Visitors can browse six sample stays, filter by category and preview their search criteria without querying inventory | BR-001 | Approved |
| BR-007 | Let English and Khmer readers evaluate the same public experience | Both locales pass the Phase 1 language, keyboard and responsive checks at all six agreed widths | BR-005 | Approved |

The prototype makes no reservation, customer review verification or live availability claim. Production policies in §7 remain open.

### Phase 2A static experience

| ID | Objective | Success measure | Derived from | Status |
|---|---|---|---|---|
| BR-008 | Validate the static guest discovery journey | Visitors can filter, compare, sort and page through twelve localized sample stays, edit search criteria, and inspect honest prototype disclosures without contacting live inventory | BR-001, BR-002 | Approved |

BR-008 supports a staged static guest prototype roadmap. Its static-only scope now includes resort details and a simulated booking flow. It does not approve real search, inventory, reservations, authentication or payments.

### Static portal prototype experience

| ID | Objective | Success measure | Derived from | Status |
|---|---|---|---|---|
| BR-009 | Let stakeholders evaluate connected customer, owner, and admin frontend experiences before backend integration | Localized portal pages demonstrate navigation and mock interactions without credentials, APIs, persistent operations, or production authorization | BR-003, BR-004, BR-005 | Approved (static frontend prototypes and integration only) |

BR-009 approval is limited to UI demonstrations. It does not approve account security, owner authorization, administrative enforcement, data persistence, or backend operations.

## 3. Stakeholders

| Role | Responsibility |
|---|---|
| Product owner | Approves requirements and scope |
| Customers | Discover resorts and make reservations |
| Resort owners/staff | Manage resorts, rooms, inventory and bookings |
| Platform administrators | Approve listings and manage users/content |
| Development team | Design, implement, test and operate platform |

## 4. Scope

**In scope**
- Multi-resort marketplace focused on Cambodia.
- Customer, owner and administrator roles.
- Resort, room, amenity, image and destination management.
- Availability search and reservations.
- Pay-at-property; no online payment processing.
- USD pricing.
- Khmer and English UI/content support.
- Reviews for eligible completed stays.
- Owner and admin dashboards.

**Out of scope for initial release**
- Online payments, card processing, KHQR and ABA PayWay.
- Native mobile applications.
- International marketplace expansion.
- Loyalty points and AI recommendations.
- Automated dynamic pricing.

## 5. Constraints & Assumptions

- Frontend: Angular 21.
- Backend: Java 21 and Spring Boot 3.
- Database: PostgreSQL with Flyway migrations.
- Architecture: modular monolith.
- All resort-local stay dates are interpreted using the resort's configured timezone.
- The platform initially displays prices in USD.
- Owners are responsible for keeping listing and inventory data accurate.
- Legal, tax, privacy and consumer-protection requirements require local review before production launch.

## 6. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Concurrent bookings oversell inventory | Medium | High | Transactional row locking and concurrency tests |
| Fraudulent or inaccurate listings | Medium | High | Admin approval and owner verification |
| Owner accesses another owner's data | Medium | High | Backend resource-level authorization tests |
| Missing Khmer translations | Medium | Medium | Translation review and fallback policy |
| Notification delivery failure | Medium | Medium | Retryable notification outbox and delivery logs |

## 7. Open Questions / Change Requests

- [ ] Confirm whether owner approval is required before every reservation; current baseline is instant confirmation after inventory reservation.
- [ ] Confirm cancellation policy defaults and who can configure exceptions.
- [ ] Confirm owner verification documents and retention rules.
- [ ] Confirm production hosting and email provider.

## 8. Change Log

| Date | ID | Change | Approved by |
|---|---|---|---|
| 2026-12-29 | BRD-BASE | Initial project baseline | Pending |
| 2026-12-29 | BR-006, BR-007 | Approved the Option 4 static UI objectives only | Product owner |
| 2026-12-30 | BR-008 | Approved Phase 2A static resort discovery scope only | Product owner |
| 2026-12-30 | BR-008 | Expanded approval to Phase 2B resort details and Phase 2C simulated booking only; production behavior remains excluded | Product owner |
| 2026-12-30 | BR-009 | Approved static customer, owner, admin portal prototypes and frontend integration only | Product owner |
