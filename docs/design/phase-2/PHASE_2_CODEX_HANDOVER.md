# Phase 2 — Codex Implementation Handover

> **Status:** Design Prepared — **WAIT for Product Owner approval of requirements proposal before modifying `apps/web/`.**  
> **Visual Baseline:** Phase 1.2 Option 4 Hybrid (`90 / 100`) — **do NOT redesign the homepage.**  
> **Design Spec:** [PHASE_2_UI_UX_SPECIFICATION.md](PHASE_2_UI_UX_SPECIFICATION.md)  
> **Components:** [PHASE_2_COMPONENT_SPECIFICATION.md](PHASE_2_COMPONENT_SPECIFICATION.md)  
> **Proposed Requirements:** [PHASE_2_REQUIREMENTS_PROPOSAL.md](PHASE_2_REQUIREMENTS_PROPOSAL.md)  
> **Mockups:** [../mockups/phase-2/README.md](../mockups/phase-2/README.md)

---

## 1. Governance Prerequisite (Stop Gate)

Before writing any Phase 2 code under `apps/web/`:
1. Product owner reviews & approves the Phase 2 design package and proposed requirement IDs in [PHASE_2_REQUIREMENTS_PROPOSAL.md](PHASE_2_REQUIREMENTS_PROPOSAL.md).
2. Codex records approved IDs in `docs/requirements/` (`BRD`, `PRD`, `FRD`), authors `SPEC-002` (or `SPEC-002a/b/c`), adds `TC-###` entries to `docs/tests/TEST-PLAN.md`, updates `docs/traceability.md`, and claims rows in `TODO.md`.
3. Do **NOT** touch `apps/api/`, Flyway migrations, existing Phase 1 / production Draft requirement statuses, or hook scripts.
4. Preserve **Phase 1.2 screenshots** untouched; save new Phase 2 captures under **separate folders**:
   - `docs/design/screenshots/phase-2a/`
   - `docs/design/screenshots/phase-2b/`
   - `docs/design/screenshots/phase-2c/`

---

## 2. Independent Implementation Order

Each phase is shippable, testable, and auditable independently:

### Scope 2A — Search & Resort Listing (`/:locale/resorts`)
**Primary files:**
- Extend `marketplace.models.ts` + `mock-marketplace.service.ts` (12 approved sample stays, room counts, amenity catalog).
- Extend `translations.en.ts` + `translations.km.ts` (100% parity for filters, sorting, counts, pagination, empty/loading/error copy).
- Extend existing `rb-button`, `rb-badge`, `rb-icon`, `rb-category-rail` (`MIN-01`), `rb-resort-card` (`MIN-02` + `horizontal` layout + `nights` est. + link), and `rb-search-bar` (`compact` variant).
- Add `rb-breadcrumb`, `rb-filter-panel`, `rb-filter-chip`, `rb-pagination`, `rb-empty-state`, `rb-skeleton-card`, `rb-drawer`.
- Replace placeholder view inside `features/resorts/resort-list.component.ts` with full client-side search & listing workspace synced to URL query parameters.

**Key Tasks:**
1. Sync `destination`, `category`, `minUsd`, `maxUsd`, `amenities`, `sort`, `page`, `checkIn`, `checkOut`, `guests`, `rooms` cleanly with URL query params using strict allowlist validation.
2. Render desktop sticky filter sidebar (`lg:grid-cols-[276px_1fr]`) and mobile/tablet `rb-drawer` filter sheet with sticky `Reset` + `Show N stays` footer.
3. Implement `6` items/page pagination, `300ms` simulated loading skeletons (respecting `prefers-reduced-motion`), empty state with `Reset filters`, invalid URL recovery state, and removable filter chips.
4. Preserve complete sample disclosure pill (*"Sample stays & illustrative nightly USD rates · Pay at property · Availability has not been checked."*).
5. Preserve Phase 1.2 homepage regressions tests (zero homepage edits beyond shared `MIN-01`/`MIN-02` improvements).

---

### Scope 2B — Resort Details (`/:locale/resorts/:slug`)
**Primary files:**
- Add `ResortDetail` & `RoomTypeSample` fixtures in `mock-marketplace.service.ts` (all 12 sample stays with 2–3 rooms each and 5 curated gallery tiles reusing licensed assets).
- Add `rb-gallery`, `rb-lightbox`, `rb-room-card`, `rb-price-summary`, `rb-toast`.
- Add `features/resort-detail/resort-detail.component.ts` and register lazy route `resorts/:slug` in `app.routes.ts`.
- Wire `rb-resort-card` links on both homepage and listing page? *(Check: homepage card links may route to `/:locale/resorts/:slug` only after Phase 2B approval.)*

**Key Tasks:**
1. Breadcrumb + Share (copy link + toast) + Save heart synced with `MockMarketplaceService.saved()`.
2. 5-photo asymmetric desktop gallery / mobile scroll-snap carousel + accessible full-screen `<dialog>` lightbox (`ArrowLeft`/`ArrowRight`/`Escape`, focus restore).
3. Editorial overview, grouped amenities, **room type cards** with quantity selector (`1..3`) & selected highlight, check-in/out & sample policy section, abstract location block (no fake interactive map claim), and quiet future-reviews placeholder (zero fabricated customer reviews!).
4. Sticky desktop `rb-price-summary` + mobile fixed bottom action bar (`pb-24 lg:pb-0` clearance on `<main>`).
5. Unknown `:slug` recovery card with button back to `/:locale/resorts`.

---

### Scope 2C — Static Booking Flow (`/:locale/bookings/new` & `/:locale/bookings/preview/:reference`)
**Primary files:**
- Add `core/services/booking-draft.service.ts` (in-memory draft & snapshot state + integer-cent USD math + `SAMPLE-RBC-YYYY-XXXX` generator).
- Add `rb-stepper`.
- Add `features/booking/booking-flow.component.ts` (details + review steps) and `features/booking/booking-confirmation.component.ts` (simulated confirmation + cancel preview modal + print styles).
- Register lazy routes `bookings/new` and `bookings/preview/:reference` in `app.routes.ts`.

**Key Tasks:**
1. Display unmistakable **Prototype Notice Bar** on every Phase 2C screen in EN & KM.
2. Step 1 (`Guest details`): Typed Reactive Form (full name, email, Cambodia `+855` phone, optional special requests), inline accessible validation (`ring-status-danger`, `aria-invalid`, `aria-describedby`, focus first error), pay-at-property notice (**zero** card/KHQR/ABA fields).
3. Step 2 (`Review booking`): Read-only summary cards with `Edit` links preserving form data, itemized USD snapshot (`tabular-price`), separate `SIMULATED` and `UNPAID · Pay at property` badges, required prototype-acknowledgment checkbox, `Simulate confirmation →` button with single-submit spinner guard.
4. Step 3 (`Simulated confirmation`): Copyable `SAMPLE-RBC-YYYY-XXXX` reference, immutable snapshot, print summary (`@media print` hiding header/footer/buttons), and `Cancel preview` modal flipping local preview state cleanly.
5. Direct navigation to `/bookings/new` or `/bookings/preview/:reference` with empty session state displays a calm recovery card back to `/:locale/resorts`.

---

## 3. Verification & Acceptance Criteria (Per Scope)

### Automated Checks
```sh
cd apps/web
npm run build
npm run test
TZ=America/Los_Angeles npm run test
PW_CHANNEL=chrome AXE_PATH=<path-to-axe.min.js> npm run e2e -- --reporter=list
```
From repo root:
```sh
python3 .claude/hooks/trace_check.py
python3 -m unittest discover -s .claude/hooks -p "test_*.py"
```

### Visual Capture Matrix (Per Scope Folder)
Capture **both** `en` and `km` at `375×812`, `390×844`, `768×1024`, `1024×768`, `1280×800`, and `1440×900` plus key interaction states:
- **2A:** Default listing, filtered with chips, sort applied, pagination page 2, loading skeleton, empty results, invalid URL recovery, mobile filter drawer open.
- **2B:** Top gallery, lightbox open, room selected, sticky summary, unknown slug recovery, mobile sticky bottom bar.
- **2C:** Guest details filled, inline validation error state, review step, simulated confirmation, cancel preview modal, missing-state recovery.

### Quality Gate (Target ≥ 90 / 100)
- Zero horizontal page overflow at all 6 widths in both `en` and `km`.
- Zero mid-word title/amenity truncation on resort cards (`1024px+`).
- Zero clipped Khmer subscripts, zero Khmer italics/uppercase/tracking.
- WCAG 2.2 AA contrast ≥ `4.5:1`, axe zero violations, full keyboard & focus-trap operation, `44×44px` minimum mobile hit targets, `prefers-reduced-motion` honored.
- Zero live inventory, verified review, real reservation, or online payment claims anywhere in copy or UI.
- Phase 1.2 homepage regressions remain 100% green.

---

## 4. Non-Blocking Backlog Reminder
- **`MIN-01`–`MIN-05`** documented in [PHASE_2_COMPONENT_SPECIFICATION.md](PHASE_2_COMPONENT_SPECIFICATION.md) §5.
- **`CHORE-002`** (existing dev-dependency audit items: 13 moderate, 5 high) remains tracked separately in `TODO.md`.
