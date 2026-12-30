# SPEC-002: Phase 2A static search and resort listing

- **Status:** Approved for Phase 2A implementation
- **Requirements:** BR-008, PRD-010, FR-018, FR-019, NFR-008
- **Approval record:** Product Owner explicitly approved SPEC-002 and authorized T-008 Phase 2A implementation on 2026-12-30. Scope remains static listing only.
- **Design baseline:** Phase 1.2 Option 4 Hybrid, `DESIGN_SYSTEM.md`, Phase 2 UI/Component specifications, and approved decisions PD-01–PD-08.
- **Scope:** Angular 21 static listing at `/en/resorts` and `/km/resorts`, using local fixtures only.

## 1. Architecture

Use the existing standalone Angular feature architecture, Angular Router, Signals/computed state, typed models, RxJS where asynchronous router transitions are needed, and Tailwind CSS 3.4. Keep listing logic in the resorts feature and pure deterministic filtering/query parsing in typed core helpers. Reuse header, footer, brand/language, photo, icon, category rail, resort card, search bar, date calendar, and existing button/badge components where their current contracts fit. Add only listing components identified in the component specification. No new dependency, backend call, authentication, inventory, reservation, or payment code is in scope.

## 2. Data contract and honesty

Extend the current six fixture records to the exact twelve resorts and values enumerated in `PHASE_2_UI_UX_SPECIFICATION.md` §3. Preserve the existing six homepage records, their current values and order, and homepage’s six-card presentation. The listing catalog has twelve stable unique IDs/slugs, English/Khmer names, destination/category values, typed amenity values, USD nightly sample price, numeric sample rating/count, explicit fixture order, `APPROVED` prototype fixture status, and `PAY_AT_PROPERTY` mode. “Approved” is fixture eligibility metadata only, never a claim about real platform moderation. Use existing licensed project images and attribution. Do not add review text, reviewer identities, verified badges, live inventory claims, or real property approval claims.

Every result view discloses that resort information is sample data, prices are illustrative nightly USD, ratings are sample ratings, live room availability has not been checked, and editing dates does not check availability. USD is the only currency and pay-at-property is descriptive prototype copy only.

## 3. Routes and state

Register localized `/en/resorts` and `/km/resorts` while retaining all Phase 1 routes. Header/footer and language switching preserve equivalent localized route and supported query state. Cards remain non-navigable in 2A. Do not register a resort detail route.

Typed applied listing state includes destination slugs, category keys, nullable `minUsd`/`maxUsd`, amenity keys, sort key, page, `checkIn`, `checkOut`, guests, and rooms. Parse query parameters through explicit allowlists and typed validators. Serialize canonical stable keys/order and omit defaults and invalid values. Never bind raw query strings into HTML.

### Query recovery rules

- Unknown destination/category/amenity values are dropped individually. Repeated valid destination/category/amenity values are deduplicated and serialized in fixture/catalog order.
- `minUsd` and `maxUsd` must be finite non-negative whole USD numbers. Invalid individual bounds are dropped. If both valid bounds form `minUsd > maxUsd`, drop both and show localized recovery notice.
- Unknown sort normalizes to `recommended`. Page must be a positive integer. Invalid values normalize to 1; valid values above page count clamp to the last page after filtering.
- Check-in/out use strict `YYYY-MM-DD` calendar parsing in `Asia/Phnom_Penh`. Guests and rooms use the same strict integer bounds and defaults as Phase 1.2.
- If dates are missing, use dynamic default tomorrow and three nights later. If either is malformed, arrival is in the past, or checkout is not after arrival, replace the range with those valid defaults and show localized recovery notice.
- Missing/invalid occupancy values normalize independently to existing Phase 1.2 defaults/bounds. The UI states dates and occupancy are sample search criteria and availability is unchecked.
- Unsupported query keys are removed from the canonical URL. Recovery notice is visible when core search criteria are invalid. Filter-only normalization is silent apart from canonical URL correction.
- Canonical replacement does not create a back-history entry. User changes use normal router navigation and preserve unrelated supported search criteria.

## 4. Deterministic listing behavior

- Start from the twelve fixture records only.
- Filter groups combine with AND. Multiple destinations within destination and multiple categories within category combine with OR. Every selected amenity must match. USD bounds are inclusive.
- Recommended order uses explicit fixture order. Price ascending/descending uses numeric nightly USD; sample-rating descending uses numeric sample rating. Equal values use fixture order ascending as stable secondary ordering.
- Page size is six. Filtering or sorting changes page to 1. Query page values clamp into `[1, max(1, totalPages)]`. Empty state has zero visible cards and pagination is hidden.
- Filter chips represent each active value/bound and remove only that value. Reset clears filter/sort state and returns page 1, while preserving valid dates and occupancy.
- Search criteria edits update URL and displayed criteria deterministically. Valid date changes do not infer availability.
- Desktop filters apply immediately. Under 1024px, opening drawer clones applied filters into draft. Draft edits update a preview count only. Show N Stays commits draft to applied state and URL and closes. Escape, backdrop dismissal, and close discard draft. Reset clears draft. Focus is trapped while open and restored to opener on close.
- Filter/sort/page changes may show a 300ms deterministic simulated loading state. Under reduced motion, use a static state with no shimmer. Tests control/await this state deterministically.

## 5. UI and responsive behavior

Follow the approved Phase 2A UI specification: compact editable search criteria, breadcrumb, category rail, disclosure, desktop sidebar at widths >=1024px, mobile/tablet filter drawer below 1024px, results count, sort, chips, resort cards, pagination, loading skeletons and empty state. Preserve Phase 1.2 tokens, typography, component treatments, and homepage unchanged except explicitly approved shared-component reuse. Use one column at 375/390, two vertical columns at 768, and a readable one- or two-column/list arrangement at desktop as specified. No clipped text, page overflow, or below-target mobile controls.

## 6. Localization and accessibility

All labels, descriptions, query recovery, empty/loading messages, counts, filters, chips, sorting, pagination, disclosures, and drawer content have English/Khmer parity. Preserve Khmer font and line-height behavior. Target WCAG 2.2 AA, 4.5:1 text contrast, visible keyboard focus, semantic form labels and groups, announced result/loading updates, accessible current page, Escape behavior, focus trap/restore, reduced motion, and minimum 44x44px mobile targets. Language switching preserves supported query state.

## 7. Out of scope and future routes

No real API or production search, authentication, live inventory, resort details, room selection, real reservation, payment, owner/admin screens, or Phase 2B/2C behavior. Resort cards are not links until 2B receives separate authorization. MIN-01–MIN-05 remain non-blocking polish backlog items. CHORE-002 stays separately tracked.

## 8. Acceptance test links

TC-027–TC-044 in `docs/tests/TEST-PLAN.md` cover model/catalog, query parsing, filters, deterministic sort, pagination, chips/reset, empty/loading, mobile draft drawer, dates/occupancy, URL recovery, localization/state preservation, accessibility/responsive behavior, and Phase 1.2 homepage regression. All are **Not Run** until implementation and actual execution.
