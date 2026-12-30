# Functional Requirements Document (FRD)

> **Project:** Resort Booking Cambodia
> **Owner:** Product owner
> **Status:** Production baseline FR-001–FR-008 and NFR-001–NFR-005 remains Draft. Phase 1 FR-009–FR-017 and NFR-006 are approved. Phase 2A FR-018, FR-019 and NFR-008 are approved for static mock behavior only. NFR-007 and all Phase 2B/2C requirements remain Draft.
> **Last Updated:** 2026-12-29

## 1. Functional requirements

### FR-001: Account registration and authentication
- **Links:** PRD-003, PRD-006
- **Priority:** Must
- **Requirement:** The system shall allow customers and resort owners to register, authenticate, log out and recover account access.
- **Acceptance (Given/When/Then):**
  - Given a valid registration payload, when the user submits it, then the system creates an account with the requested permitted role.
  - Given invalid credentials, when login is attempted, then the API returns a generic authentication error.
- **Status:** Draft

### FR-002: Resort listing and moderation
- **Links:** PRD-003, PRD-005
- **Priority:** Must
- **Requirement:** The system shall allow owners to submit resort listings and admins to approve, reject or suspend them.
- **Acceptance:**
  - Given a newly submitted resort, when public search is requested, then it is not returned until approved and published.
  - Given an owner requests another owner's resort, then the API denies access.
- **Status:** Draft

### FR-003: Resort search and details
- **Links:** PRD-001
- **Priority:** Must
- **Requirement:** The system shall search published resorts by destination, stay dates, guest count, room count and supported filters.
- **Acceptance:**
  - Given valid dates and guest counts, when search runs, then only resorts with matching available room inventory are returned.
  - Given check-out is not after check-in, then validation rejects the search.
- **Status:** Draft

### FR-004: Room and inventory management
- **Links:** PRD-003, PRD-004
- **Priority:** Must
- **Requirement:** The system shall allow authorized owners to configure room types, room counts, daily availability and prices.
- **Acceptance:**
  - Given an owner updates inventory, when the update is saved, then inventory constraints prevent negative or greater-than-total availability.
- **Status:** Draft

### FR-005: Transactional reservation
- **Links:** PRD-002
- **Priority:** Must
- **Requirement:** The system shall atomically reserve sufficient inventory for each night in the requested stay.
- **Acceptance:**
  - Given inventory is available for every night, when a valid booking is submitted, then one confirmed booking is created and inventory is decremented in one transaction.
  - Given insufficient inventory on any night, when a booking is submitted, then no booking is confirmed and no inventory is decremented.
  - Given two concurrent requests for the final room, when both are processed, then at most one succeeds.
- **Status:** Draft

### FR-006: Booking management
- **Links:** PRD-002, PRD-004
- **Priority:** Must
- **Requirement:** The system shall allow customers to view their bookings and cancel eligible bookings; owners can manage bookings for their resorts.
- **Acceptance:**
  - Given a customer requests another customer's booking, then the API denies access.
  - Given an eligible booking is cancelled, then its inventory is restored exactly once and status history is recorded.
- **Status:** Draft

### FR-007: Bilingual user experience
- **Links:** PRD-006
- **Priority:** Must
- **Requirement:** The system shall support English and Khmer for navigation, forms, validation and core workflows.
- **Acceptance:**
  - Given the user selects either supported locale, when a supported page is rendered, then translated UI labels and messages are shown.
- **Status:** Draft

### FR-008: Reviews
- **Links:** PRD-007
- **Priority:** Should
- **Requirement:** The system shall allow a customer to submit one review for an eligible completed booking.
- **Acceptance:**
  - Given a non-completed booking, when a review is submitted, then the API rejects it.
- **Status:** Draft

## 2. Non-functional requirements

These production requirements remain Draft. The parent links identify the affected product stories for traceability and do not approve their implementation.

### NFR-001: Security
- **Links:** PRD-003, PRD-005
- **Status:** Draft
- Enforce server-side authentication and resource-level authorization.
- Hash passwords with a modern adaptive password hash.
- Rotate refresh tokens and store only token hashes.
- Apply rate limits to authentication and booking endpoints.
- Validate and constrain uploaded files.

### NFR-002: Data integrity
- **Links:** PRD-002, PRD-004
- **Status:** Draft
- Use PostgreSQL transactions and row-level locks for inventory reservation.
- Use database constraints for unique references and valid inventory.
- Use idempotency protection for booking submission and cancellation.

### NFR-003: Performance
- **Links:** PRD-001, PRD-005
- **Status:** Draft
- Paginate resort search and administrative lists.
- Add indexes for common destination, status, resort and date queries.
- Define and measure performance budgets before production.

### NFR-004: Accessibility and localization
- **Links:** PRD-006
- **Status:** Draft
- Target WCAG 2.2 AA.
- Ensure Khmer fonts render legibly and layouts accommodate translated text.
- Support keyboard navigation and visible focus.

### NFR-005: Observability and recovery
- **Links:** PRD-005
- **Status:** Draft
- Structured logs with correlation IDs.
- Health/readiness endpoints.
- Automated database backups and restore drills.
- Audit sensitive operations.

## 3. Approved Phase 1 static UI

The product owner's 2026-12-29 decision covers discovery derived from FR-003, bilingual use derived from FR-007 and the accessibility target of NFR-004. The following records isolate the static scope. The production requirements retain their original acceptance criteria. In particular, the prototype cannot satisfy the inventory check in FR-003.

### FR-009: Browse the public homepage
- **Links:** PRD-008
- **Priority:** Must
- **Requirement:** Visitors shall be able to explore sample stays through the approved Option 4 public homepage.
- **Acceptance:**
  - Given the homepage, when it opens, then visitors see the responsive header, hero, search, category rail, destination mosaic, featured stays, promise band, owner invitation and footer in that order.
  - Given the sample catalog, when all stays are shown, then six destinations, eight categories and six approved sample cards appear. Each card has a photo, name, location, three amenities, illustrative rating and nightly USD rate. Sample data is identified, payment is at the property and no live inventory or verified review is implied.
  - Given a navigation link, when activated, then it reaches the matching section, localized homepage or labeled placeholder. No authentication, payment or booking is performed.
- **Status:** Approved

### FR-010: Select a destination
- **Links:** PRD-008
- **Priority:** Must
- **Requirement:** Visitors shall be able to choose or clear a destination.
- **Acceptance:**
  - Given the six Cambodian destinations, when a visitor selects one, then its localized name appears. When cleared, the search covers all destinations.
- **Status:** Approved

### FR-011: Choose stay dates
- **Links:** PRD-008
- **Priority:** Must
- **Requirement:** Visitors shall be able to select a valid stay in the Cambodia calendar.
- **Acceptance:**
  - Given a fresh visit, when the search opens, then check-in is a future date in Asia/Phnom_Penh and check-out is three calendar nights later.
  - Given today or later as arrival, when departure is at least one day later, then the range is accepted. Given missing dates, past arrival or equal or earlier departure, when submitted, then an inline localized error prevents navigation.
- **Status:** Approved

### FR-012: Set occupancy
- **Links:** PRD-008
- **Priority:** Must
- **Requirement:** Visitors shall be able to specify adults, children and rooms.
- **Acceptance:**
  - Given a fresh search, when opened, then it shows two adults, zero children and one room. When counts change, the summary reflects total guests and rooms. Counts cannot fall below one adult, zero children or one room.
- **Status:** Approved

### FR-013: Preview submitted criteria
- **Links:** PRD-008
- **Priority:** Must
- **Requirement:** Visitors shall be able to review a valid search without contacting a booking service.
- **Acceptance:**
  - Given valid inputs, when submitted, then the localized preview shows the optional destination, both dates, combined guest count and rooms from the URL. It explicitly says availability has not been checked.
- **Status:** Approved

### FR-014: Filter featured stays
- **Links:** PRD-008
- **Priority:** Must
- **Requirement:** Visitors shall be able to filter featured sample stays by category.
- **Acceptance:**
  - Given all six stays, when a category is selected, then only matching cards remain and the category link opens a localized preview. Selecting All stays restores the six cards.
- **Status:** Approved

### FR-015: Toggle a favorite
- **Links:** PRD-008
- **Priority:** Must
- **Requirement:** Visitors shall be able to save or unsave an example stay in memory.
- **Acceptance:**
  - Given a visible card, when the heart is toggled, then its visible and accessible pressed state changes independently of other cards. Filtering away and back preserves the choice for the session.
- **Status:** Approved

### FR-016: Read the prototype in English or Khmer
- **Links:** PRD-009
- **Priority:** Must
- **Requirement:** Visitors shall receive the complete Phase 1 experience in their selected language.
- **Acceptance:**
  - Given a supported page, when opened in English or Khmer, then the document language, navigation, content, forms, errors, accessible names, image descriptions and preview messages match the locale. The brand stays consistent and USD is used in both languages.
  - Given a missing translation during development, when displayed, then English is the fallback. Missing translations fail the catalog parity check.
- **Status:** Approved

### FR-017: Switch language without losing context
- **Links:** PRD-009
- **Priority:** Must
- **Requirement:** Visitors shall be able to change language from the header or footer while retaining their choices.
- **Acceptance:**
  - Given the root or an unsupported locale, when opened, then the visitor reaches the English homepage. Given an English or Khmer route, when switching in either direction, then the equivalent page retains its path, query parameters, unsent destination, dates, adult and child counts and rooms.
- **Status:** Approved

### NFR-006: Accessible bilingual prototype
- **Links:** PRD-009
- **Requirement:** The Phase 1 public experience shall target WCAG 2.2 AA in both languages.
- **Acceptance:**
  - Given either locale at 375, 390, 768, 1024, 1280 or 1440 CSS pixels, when the public pages render, then no unintended page overflow, overlap or clipped Khmer text occurs. Khmer uses upright, untracked type without uppercase transformations.
  - Given keyboard navigation, when operating any control, then focus is visible and the control is operable. The mobile drawer contains focus, closes on Escape and restores focus to its opener.
  - Given either locale, when inspecting the page, then headings and landmarks are meaningful, controls and informative images have localized accessible names or alternatives, errors are associated with inputs, decorative icons are hidden, overlay and button text contrast is at least 4.5:1, mobile targets are at least 44 × 44 CSS pixels and reduced motion is respected.
- **Status:** Approved

### FR-018: Filter, sort, paginate and synchronize sample stays
- **Links:** PRD-010
- **Priority:** Must
- **Requirement:** Visitors shall filter, deterministically sort and paginate the twelve typed local sample resorts on the localized listing route, with supported criteria synchronized to allowlisted URL query parameters.
- **Acceptance (Given/When/Then):**
  - Given the twelve approved-status mock fixtures, when the listing loads, then it shows sample data disclosures and six results per page without contacting an API or implying real platform approval or live availability.
  - Given destination or category selections, when multiple values are selected, then values within that group combine with OR and separate filter groups combine with AND. Given amenities, then every selected amenity must match. Given inclusive USD minimum and maximum values, then resorts at either boundary match.
  - Given recommended sorting, then the approved fixture order is used. Given price or sample-rating sorting, then ties use the fixture order as a stable secondary key.
  - Given a filter or sort change, then pagination returns to page one. Given page values below one or above the current page count, then the page is safely clamped. Six results appear per page.
  - Given active filters, when a chip is removed or reset is activated, then only the requested filter is removed or all filters return to defaults.
  - Given no matching fixtures, then a localized empty state and reset action appear. Given filter or sort changes, then a 300 ms sample loading state appears unless reduced motion requests a static state.
  - Given unsupported or malformed individual filter, sort, page or search values in the URL, then invalid values are normalized or removed using an allowlist. Invalid core date ranges restore valid Cambodia-local defaults and show a localized recovery notice. Untrusted query text is never rendered as markup.
  - Given resort cards before Phase 2B, then they do not navigate to an unimplemented detail route.
- **Status:** Approved (Phase 2A static mock behavior only)

### FR-019: Edit listing search criteria and apply mobile filters
- **Links:** PRD-010
- **Priority:** Must
- **Requirement:** Visitors shall edit destination, stay dates, guest counts and rooms on the localized listing and use an accessible draft-and-apply filter drawer below 1024 CSS pixels.
- **Acceptance:**
  - Given a new search, then default check-in is tomorrow in Asia/Phnom_Penh and checkout is three nights later. Same-day check-in is allowed, past arrival is rejected, checkout must be later than arrival, and the minimum stay is one night. Existing Phase 1.2 occupancy bounds and defaults apply.
  - Given dates and occupancy in the URL, when the listing opens, then valid values initialize the editable criteria. Given malformed or invalid ranges, when parsed, then valid defaults replace them and a localized recovery notice appears. Dates and occupancy are prototype criteria and never assert inventory availability.
  - Given desktop filters, when a value changes, then applied results update immediately and page resets to one.
  - Given the mobile filter drawer opens, then applied filters are copied to draft state. Editing drafts updates the preview count. Show N Stays applies the draft, synchronizes URL state and closes the drawer. Escape or dismissal discards changes. Reset clears draft values. Keyboard focus is trapped while open and restored to the opener on close.
- **Status:** Approved (Phase 2A static mock behavior only)

### NFR-008: Accessible bilingual Phase 2A listing prototype
- **Links:** PRD-010
- **Requirement:** The Phase 2A listing and its states shall provide equivalent English and Khmer content, target WCAG 2.2 AA and remain usable at 375, 390, 768, 1024, 1280 and 1440 CSS pixel widths.
- **Acceptance:**
  - Given either locale and each specified width, when listing, loading, empty, invalid-query, filtered and drawer states render, then no unintended page overflow, content overlap or clipped Khmer diacritics occurs and mobile targets are at least 44 × 44 CSS pixels.
  - Given keyboard-only use, then search inputs, filters, chips, sort, pagination and drawer controls are operable with visible focus; drawer focus is contained, Escape closes it and focus returns to its opener.
  - Given content or controls over imagery and color surfaces, then text contrast meets 4.5:1; meaningful controls have localized accessible names, result updates are announced appropriately, and reduced-motion preferences are respected.
  - Given a language switch, then equivalent route and allowlisted query state are preserved and all listing copy remains localized.
- **Status:** Approved (Phase 2A only)

### NFR-007: Accessible bilingual Phase 2 experience
- **Links:** PRD-010, PRD-011, PRD-012
- **Requirement:** All Phase 2A–2C routes, states, errors, lightbox, drawers, print views and disclosures shall provide bilingual parity, target WCAG 2.2 AA, keyboard operation, 44 × 44 CSS pixel mobile targets, reduced-motion support and clean layouts at 375, 390, 768, 1024, 1280 and 1440 CSS pixels.
- **Status:** Draft (cross-phase intent retained; Phase 2B and 2C unapproved)

## 4. Change log

| Date | ID | Change | Approved by |
|---|---|---|---|
| 2026-12-29 | FR-009 through FR-017, NFR-006 | Recorded the approved Phase 1 scope and acceptance criteria | Product owner |
| 2026-12-29 | NFR-004 | Linked to PRD-006. Production scope remains Draft. | Product owner (link only) |
| 2026-12-29 | NFR-001, NFR-002, NFR-003, NFR-005 | Documented draft parent mappings for matrix repair | Pending |
| 2026-12-30 | BR-008, PRD-010, FR-018, FR-019, NFR-008 | Approved Phase 2A static listing scope and isolated Phase 2A accessibility requirement | Product owner |
