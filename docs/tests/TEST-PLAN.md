# Test Plan

## 1. Tools and commands

| Area | Tool | Command |
|---|---|---|
| Angular unit | Vitest | `npm run test` |
| Angular build | Angular CLI | `npm run build` |
| Browser E2E | Playwright | `npm run e2e` |
| Backend unit/integration | JUnit 5, Spring Boot Test | `mvn test` |
| DB migration | Flyway | application startup / migration tests |
| Accessibility | axe-core | E2E accessibility checks |

## 2. Critical scenarios

- Authentication and role boundaries.
- Owner cannot access another owner's resort, room, inventory or bookings.
- Public search excludes pending, rejected and suspended resorts.
- Date and occupancy validation.
- Every stay night must have inventory.
- Two simultaneous requests for the last room cannot both succeed.
- Cancellation restores inventory once only.
- Booking price snapshot is immutable after confirmation.
- Khmer and English core flows.
- Upload MIME type, size and authorization checks.

### Phase 1 static UI · [SPEC-001](../specs/SPEC-001-phase-1-static-ui.md)

Paths are relative to apps/web. See the [T-002 execution report](../verify/VERIFY-2026-12-29-phase-1-static-ui.md) for evidence. Run browser cases in English and Khmer. A successful tooling smoke test does not execute these cases.

| ID | Requirement | Type | Setup, action and expected result | Test path or procedure | Status |
|---|---|---|---|---|---|
| TC-001 | FR-009 | e2e | Given a new visit, when either homepage opens, then the nine sections appear in FRD order with one h1 and the correct brand. | `e2e/home.spec.ts` | Pass |
| TC-002 | FR-009 | e2e | Given desktop or mobile navigation, when following brand, section, destination, owner, sign-in or footer links, then each reaches the expected localized anchor or placeholder and home remains reachable. | `e2e/home.spec.ts` | Pass |
| TC-003 | FR-009 | unit | Given the fixtures plus a pending resort, when selecting public content, then exactly six approved samples, six destinations and eight categories remain. Each card has bilingual metadata, three amenities and numeric USD rates. | `src/app/core/services/mock-marketplace.service.spec.ts` | Pass |
| TC-004 | FR-009 | e2e | Given both locales, when cards render, then nightly USD, pay-at-property and sample labels are visible. Ratings are marked illustrative and there is no live scarcity, verified-review claim or payment action. | `e2e/home.spec.ts` | Pass |
| TC-005 | FR-009 | e2e | Given blocked photo requests, when the homepage renders, then aspect boxes remain stable and fallbacks preserve readable text. | `e2e/home.spec.ts` | Pass |
| TC-006 | FR-010 | e2e | Given the six choices, when selecting Kampot then clearing, then the localized name appears and the cleared search submits without a destination. | `e2e/search.spec.ts` | Pass |
| TC-007 | FR-011 | unit | Given clocks at 2026-12-31T16:59Z and 17:00Z in a non-Cambodian browser zone, when initializing, then arrivals are Jan 1 and Jan 2, 2027 respectively and departures Jan 4 and Jan 5. | `src/app/shared/ui/search-bar/rb-search-bar.component.spec.ts` | Pass |
| TC-008 | FR-011 | unit | Given Cambodia today, when validating today plus one night or a leap-day range, then accept. Reject missing, impossible or past arrival dates, equal dates and reversed ranges. Recheck today after midnight. | `src/app/shared/ui/search-bar/rb-search-bar.component.spec.ts` | Pass |
| TC-009 | FR-011 | e2e | Given either language, when choosing dates and submitting an invalid range, then the URL stays unchanged and the associated error is localized. Correcting to a one-night stay clears the error and permits submission. | `e2e/search.spec.ts` | Pass |
| TC-010 | FR-012 | e2e | Given defaults 2 adults, 0 children and 1 room, when decrementing repeatedly, then stop at 1, 0, 1. Set 2, 1, 2 and expect 3 guests and 2 rooms. | `e2e/search.spec.ts` | Pass |
| TC-011 | FR-013 | e2e | Given Kampot, a valid stay, 2 adults, 1 child and 2 rooms, when submitting, then the preview matches all five query fields, labels availability unchecked and sends no marketplace request. | `e2e/search.spec.ts` | Pass |
| TC-012 | FR-013 | e2e | Given a direct preview URL with an unknown slug, invalid numbers, malformed dates or markup, when opened, then show a safe localized recovery path without executing markup, showing invented results or contacting an API. | `e2e/search.spec.ts` | Pass |
| TC-013 | FR-014 | unit | Given all categories, when each is selected, then the exact matching IDs remain, including a one-card category. All stays restores six. | `src/app/features/home/home.component.spec.ts` | Pass |
| TC-014 | FR-014 | e2e | Given Island is active, when following its category link, then the localized preview carries category=island and makes no availability claim. | `e2e/home.spec.ts` | Pass |
| TC-015 | FR-015 | unit | Given two cards, when one heart is toggled twice, then only that card changes visible style and aria-pressed from false to true and back. | `src/app/shared/ui/resort-card/rb-resort-card.component.spec.ts` | Pass |
| TC-016 | FR-015 | e2e | Given a saved card, when filtering it out, restoring all and switching language, then it stays saved. A fresh browser session starts empty. | `e2e/home.spec.ts` | Pass |
| TC-017 | FR-016 | unit | Given en and km catalogs, when comparing all keys, then both have nonempty copy. Inject a missing Khmer key and assert parity detection fails and the runtime lookup falls back to English. | `src/app/core/i18n/locale.service.spec.ts` | Pass |
| TC-018 | FR-016 | e2e | Given each locale, when loading home, previews and a validation error, then html lang, labels, copy, accessible names, badges, dates, alt text and footer match that language while USD and the wordmark stay consistent. | `e2e/locale.spec.ts` | Pass |
| TC-019 | FR-017 | e2e | Given / or /fr, when opening the URL, then reach /en. Given a localized preview with repeated query keys and a fragment, switching both ways via header and footer retains path suffix, query values and fragment. | `e2e/locale.spec.ts` | Pass |
| TC-020 | FR-017 | e2e | Given unsent Kampot dates, 2 adults, 1 child and 2 rooms plus an existing query, when switching twice, then all separate inputs and the query survive. Repeat with an invalid range and confirm the error changes language. | `e2e/locale.spec.ts` | Pass |
| TC-021 | NFR-006 | e2e | Given both locales at every width in §4, when loading home and preview, then document width fits the viewport, cards use 1, 2 or 3 columns as specified, and mobile controls measure at least 44 × 44 CSS pixels. | `e2e/responsive.spec.ts` | Pass |
| TC-022 | NFR-006 | manual | Given the full screenshot set, when compared with Option 4 and the type scale, then fonts, layout and photography match, no content overlaps and all Khmer vowel signs and stacked consonants are visible. | `§4` | Pass |
| TC-023 | NFR-006 | e2e | Given keyboard-only use, when tabbing through links, selectors, steppers, categories, hearts and locale controls, then focus is visible, activation works and no control traps focus unexpectedly. Escape closes popovers. | `e2e/accessibility.spec.ts` | Pass |
| TC-024 | NFR-006 | e2e | Given a mobile drawer, when opening, tabbing forward and backward and pressing Escape, then focus stays inside while open and returns to the opener on close. | `e2e/accessibility.spec.ts` | Pass |
| TC-025 | NFR-006 | e2e | Given both locales, when scanning the page, errors, drawer and preview, then landmarks, heading order, accessible names, image alternatives, hidden decorative icons and error associations are correct. Check reduced motion and run axe when available. | `e2e/accessibility.spec.ts` | Pass |
| TC-026 | NFR-006 | manual | Given real images and fallbacks in both locales, when sampling text overlays and buttons against the lightest or darkest relevant background, then all measured ratios are at least 4.5:1. | `§4` | Pass |

## 3. Release gate

All critical tests pass; no known critical/high security issue; migrations succeed from an empty database; backup and restore are demonstrated; traceability is current.

## 4. Phase 1 browser and manual checks

1. Run the app locally and open /en and /km in Playwright. Use 375×812, 390×844, 768×1024, 1024×768, 1280×800 and 1440×900 CSS pixels. Check the preview at the same widths. Wait for fonts and images before capture.
2. Save full-page homepage screenshots in docs/design/screenshots/phase-1/ as {locale}-home-{width}.png. Also capture the open mobile drawer and invalid date range in both languages. Record browser, viewport and evidence paths in the verification report.
3. TC-022 requires visual review because element bounds cannot establish Khmer glyph quality. Compare with [Option 4](../design/mockups/option4-hybrid-system-and-pages.html) and [the design system](../design/DESIGN_SYSTEM.md). Inspect hero and heading scale, card crops, section spacing, focus outlines, English italics, Khmer line breaks and the actual loaded fonts. Inspect every selector, error and drawer for clipped marks and overlap.
4. TC-026 requires sampling variable photographic backgrounds that automatic contrast checks may miss. Inspect the hero, destination overlays and buttons at each crop, including hover and focus states. Measure foreground against the composited background beneath the text with a contrast analyzer. Record the lowest ratio per state and flag any below 4.5:1. Repeat with photos blocked.
5. Record automated checks and manual findings separately. Mark a case Pass only with execution evidence. Report skipped scans and viewport gaps explicitly.

### Phase 2A static search and listing · [SPEC-002](../specs/SPEC-002-phase-2a-static-listing.md)

These acceptance cases are planned only. **Status is Not Run** until the Phase 2A implementation exists and evidence is recorded. Run applicable cases in both English and Khmer and across the six agreed viewport sizes.

| ID | Requirement | Type | Setup, action and expected result | Test path or procedure | Status |
|---|---|---|---|---|---|
| TC-027 | FR-018 | unit | Given the catalog, when validated, then twelve unique localized typed fixtures in approved prototype status and USD/pay-at-property mode match the approved design catalog; homepage six-card source/order remains unchanged. | listing catalog tests | Not Run |
| TC-028 | FR-018 | unit | Given valid, missing, repeated, unknown, malformed and unsupported query values, when parsing/canonicalizing, then allowlisted values normalize deterministically, unsupported keys disappear, invalid core dates recover to Cambodia defaults with notice, and unsafe text is never rendered. | query parser tests | Not Run |
| TC-029 | FR-018 | unit | Given each destination, category and price choice, when filtered, then group combinations use AND, destination/category selections use OR, and price endpoints are inclusive. | listing selector tests | Not Run |
| TC-030 | FR-018 | unit | Given zero or multiple selected amenities, when filtered, then all selected amenities must match and results remain stable. | listing selector tests | Not Run |
| TC-031 | FR-018 | unit | Given recommended, price ascending/descending and sample-rating sorts, when equal values occur, then fixture order is the stable secondary order. | listing selector tests | Not Run |
| TC-032 | FR-018 | unit/e2e | Given twelve or filtered results, when paging, then six appear per page, page resets on applied filter/sort changes, and invalid/out-of-range pages normalize or clamp safely. | listing pagination tests | Not Run |
| TC-033 | FR-018 | e2e | Given active filter chips, when removing one chip or resetting all, then only that value is removed or all filter/sort state resets while valid dates/occupancy remain. | listing E2E | Not Run |
| TC-034 | FR-018 | e2e | Given filters with no matching resorts, when results render, then localized empty state and reset action appear with no result cards. | listing E2E | Not Run |
| TC-035 | FR-018 | e2e | Given a filter/sort/page change, when simulated loading appears, then the 300ms state is deterministic, content space is reserved, and reduced-motion mode suppresses shimmer. | listing E2E | Not Run |
| TC-036 | FR-019 | e2e | Given homepage search criteria in the URL, when listing opens and criteria are edited, then destination, dates, guests and rooms initialize and synchronize correctly without implying availability. | listing E2E | Not Run |
| TC-037 | FR-019 | unit/e2e | Given Cambodia-local date edges, when defaults/validation run, then tomorrow and three-night defaults, same-day arrival, past-date rejection, checkout ordering and one-night minimum match Phase 1.2. | search criteria tests | Not Run |
| TC-038 | FR-019 | unit/e2e | Given occupancy defaults and boundaries, when parsed or edited, then Phase 1.2 adult/child/room limits and defaults are preserved. | search criteria tests | Not Run |
| TC-039 | FR-019 | e2e | Given the mobile drawer opens, when draft filters change, then preview count changes while applied results/URL do not; Show N Stays applies draft and closes. | listing E2E | Not Run |
| TC-040 | FR-019 | e2e | Given changed draft filters, when Escape, backdrop dismissal or close occurs, then draft is discarded. Reset clears draft. Focus is trapped, Escape works, and close restores opener focus. | listing accessibility E2E | Not Run |
| TC-041 | FR-018 | e2e | Given a result card before Phase 2B, when activated, then it does not navigate to an unimplemented detail route or imply a working booking. | listing E2E | Not Run |
| TC-042 | NFR-008 | e2e | Given both locales and all six viewport sizes, when listing, filters, loading, empty and recovery states render, then no page overflow/overlap/clipped Khmer appears, Khmer fonts load and mobile targets meet 44x44px. | responsive listing E2E | Not Run |
| TC-043 | NFR-008 | e2e/manual | Given keyboard use and axe scans, when operating all listing controls and drawer states, then focus, names, announcements, contrast, focus trap/restore, Escape and reduced motion satisfy the accessibility target. | accessibility E2E/manual contrast procedure | Not Run |
| TC-044 | NFR-008 | e2e | Given listing query state in English or Khmer, when switching language, then equivalent route, filters, dates, occupancy and pagination are preserved with fully localized content and sample disclosures. | listing locale E2E | Not Run |
| TC-045 | NFR-008 | e2e | Given the Phase 1.2 homepage in both locales, when Phase 2A routes and shared components are exercised, then homepage section order, six cards, disclosure, interactions, layout, and accessible controls remain unchanged. | existing and added Phase 1 regression E2E | Not Run |
