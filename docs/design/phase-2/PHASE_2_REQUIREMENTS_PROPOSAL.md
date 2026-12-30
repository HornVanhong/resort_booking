# Phase 2 — Proposed Requirements (Draft for Product Owner Approval)

> **Approval record (2026-12-30):** Product Owner approved BR-008, PRD-010, FR-018, FR-019 and the Phase 2A-only NFR-008. NFR-007 and PRD-011/012, FR-020–023 remain Draft/unapproved. SPEC-002 is pending Product Owner approval before implementation.  
> **Derived from:** Draft production requirements `FR-003`, `FR-005`, `FR-007`, `NFR-004` (which remain Draft).  
> **Follows pattern of:** Approved Phase 1 static prototype (`BR-006`/`BR-007`, `PRD-008`/`PRD-009`, `FR-009`–`FR-017`, `NFR-006`).

---

## 1. Proposed Business & Product Objectives

| Proposed ID | Type | Title | Derived From | Summary | Status |
|---|---|---|---|---|---|
| **BR-008** | BR | Validate staged static guest discovery journey | BR-001, BR-002 | Let travelers and stakeholders evaluate staged discovery and later simulated booking before backend integration. Phase 2A approval covers static discovery only. | Approved (Phase 2A objective only) |
| **PRD-010** | PRD | Explore, filter and compare sample resorts (2A) | PRD-001, BR-008 | Visitors can refine 12 sample Cambodian stays by destination, dates, guests, category, USD price range, amenities, and sort order without querying live inventory. | Approved (2A only) |
| **PRD-011** | PRD | Inspect sample resort details and rooms (2B) | PRD-001, BR-008 | Visitors can inspect galleries, overview, grouped amenities, room types, policies, location context, and USD estimates without genuine customer reviews or live availability claims. | Proposed (Draft) |
| **PRD-012** | PRD | Walk through a simulated pay-at-property booking (2C) | PRD-002, BR-008 | Visitors can enter guest details, review itemized USD totals, and view a clearly labeled simulated confirmation with a `SAMPLE-` reference — zero online payments, zero real reservations. | Proposed (Draft) |

---

## 2. Proposed Functional & Non-Functional Requirements

### Phase 2A — Search & Resort Listing
- **FR-018 (Proposed) — Filter, sort and paginate sample stays:**
  - Links: `PRD-010`
  - Requirement: Visitors shall filter the 12 approved sample stays by destination, category, USD price range, and amenities, sort by recommended/price/sample rating, and paginate (`6` per page) using URL-synced query parameters.
  - Key acceptance: Only `APPROVED` sample fixtures appear; active chips remove individual filters; `Reset filters` restores all 12; zero-match displays empty state; loading skeleton respects `prefers-reduced-motion`; malformed URL params display safe recovery.
- **FR-019 (Proposed) — Edit search criteria and use mobile filter drawer:**
  - Links: `PRD-010`
  - Requirement: Visitors shall edit destination, Cambodia-calendar stay dates, and guest/room counts from the listing page, and open/apply/reset filters via an accessible drawer below `1024px`.
  - Key acceptance: Date validation enforces `checkOut > checkIn` and arrival `>= today` in `Asia/Phnom_Penh`; drawer traps focus, closes on `Escape`, and restores trigger focus.

### Phase 2B — Resort Details
- **FR-020 (Proposed) — View resort details, gallery and lightbox:**
  - Links: `PRD-011`
  - Requirement: Visitors shall open `/:locale/resorts/:slug` to view localized title, sample address, check-in/out times, 5-photo mosaic (carousel on mobile), full-screen keyboard lightbox, overview, grouped amenities, policies, and non-live location info.
  - Key acceptance: Unknown `:slug` shows recovery view; lightbox supports `ArrowLeft`, `ArrowRight`, `Escape`, counter, and focus restoration; no fabricated customer reviews or verified badges appear.
- **FR-021 (Proposed) — Select sample room type and view USD estimate:**
  - Links: `PRD-011`
  - Requirement: Visitors shall compare 2–3 sample room types, select a room and quantity (`1..3`), and view live calculated USD estimates in a sticky summary (desktop) or fixed bottom bar (mobile).
  - Key acceptance: Continue action stays disabled until valid dates and a room are selected; no live inventory scarcity or hold is implied.

### Phase 2C — Static Booking Flow
- **FR-022 (Proposed) — Enter and validate guest details (prototype):**
  - Links: `PRD-012`
  - Requirement: Visitors shall complete a typed guest form (full name, email, Cambodia-friendly phone, optional special requests) with accessible inline validation and clear pay-at-property messaging.
  - Key acceptance: Zero payment card/KHQR/ABA fields exist; form state stays in memory only; prototype disclaimer banner is visible; invalid fields show `aria-invalid`, error rings, and move focus to first error on submit.
- **FR-023 (Proposed) — Review booking and simulate confirmation:**
  - Links: `PRD-012`
  - Requirement: Visitors shall review editable stay/guest summaries and itemized USD totals, acknowledge the prototype notice, and generate a simulated confirmation screen with a `SAMPLE-RBC-` reference.
  - Key acceptance: Separate status pills display `SIMULATED` and `UNPAID · Pay at property`; copy-reference triggers polite toast; print view hides chrome; `Cancel preview` modal updates local simulated status only. Direct visits with empty session state show safe recovery.

### Cross-Cutting Bilingual & Accessibility Quality
- **NFR-007 (Draft, cross-phase; unapproved): Accessible bilingual Phase 2 experience:**
  - Links: `PRD-010`, `PRD-011`, `PRD-012`
  - Requirement: All Phase 2A–2C routes, states, errors, lightbox, drawers, print views, and disclosures shall achieve full English/Khmer catalog parity, WCAG 2.2 AA contrast (`≥ 4.5:1`), keyboard operation, `44 × 44px` mobile hit targets, reduced-motion support, and clean layouts at `375`, `390`, `768`, `1024`, `1280`, and `1440px`.

---

## 3. Open Product Decisions (Before Production Integration)

These remain open from `BRD.md` / `PRD.md` and are intentionally **left as placeholders** in Phase 2 static UI:
1. Default cancellation policy window and owner override rules.
2. Whether bookings are instant-confirm or owner-approved (prototype reflects instant baseline concept clearly labeled simulated).
3. Final tax/service-charge inclusion wording for USD room totals.
4. Production photography licensing for dedicated room-type images beyond shared Phase 1 assets.
5. Real email confirmation & owner verification workflow (deferred to backend phase).


### Approved Phase 2A NFR scope
- **NFR-008 (Approved) — Accessible bilingual Phase 2A listing prototype:** The Phase 2A listing and its states shall provide equivalent English and Khmer content, target WCAG 2.2 AA and remain usable at 375, 390, 768, 1024, 1280 and 1440 CSS pixel widths. See FRD NFR-008 for testable acceptance criteria.
