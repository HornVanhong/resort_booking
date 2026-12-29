# SPEC-001: Phase 1 static public UI

> **Implements:** FR-009, FR-010, FR-011, FR-012, FR-013, FR-014, FR-015, FR-016, FR-017, NFR-006  
> **Author / role:** Codex / architect  
> **Status:** Approved by the product owner on 2026-12-29 for T-002  
> **Last Updated:** 2026-12-29

## 1. Summary

Deliver the [approved static experience](../requirements/FRD.md#3-approved-phase-1-static-ui) in the Angular starter. A visitor can explore examples in English or Khmer and preview search criteria. The only resort page is a localized placeholder.

## 2. Design

### Visual contract

Use the finalized [design system](../design/DESIGN_SYSTEM.md) as the visual source of truth. Apply §3's Tailwind 3.4 extension and CSS tokens, §4's fonts and type scale and §5's spacing and motion. Compare with the [Option 4 mockup](../design/mockups/option4-hybrid-system-and-pages.html). The [homepage specification](../design/UI_UX_DESIGN_SPECIFICATION.md#41-homepage-locale--phase-1-scope) and [handover](../design/CODEX_HANDOVER.md) define the complete sections, including the second destination row and owner invitation omitted in the illustrative mockup.

Use forest #1B3B2F, cream #F7F3EB, ink #1E2923, brass #B8925A for accents and #D7B477 on dark surfaces. Use 14px cards, 10px controls, pill buttons and the specified shadows. Preconnect to Google Fonts with display swap for Playfair Display, DM Sans, Noto Serif Khmer and Noto Sans Khmer. Use the Khmer type scale and line heights, zero tracking, no italics or uppercase transforms, wrapping labels and no tight fixed text heights.

### Angular 21 structure

- Bootstrap standalone components. AppComponent owns the sticky header, router outlet and deep forest footer. HomeComponent renders main. Use Signals, typed inputs and outputs, computed views, Reactive Forms and built-in template control flow. No new UI framework.
- Place rb-button, rb-badge, rb-header, rb-footer, rb-search-bar, rb-category-rail and rb-resort-card under shared/ui. Share the locale switcher between header and footer. Keep form validation in the search feature and typed state outside translated text. Use submit, category and favorite events. Render decorative stroke SVGs with aria-hidden.
- The 1280px page container holds a 76px desktop or 64px mobile header. A full-bleed 540–680px infinity-pool hero uses a left scrim, brass CTA and desktop caption. Overlap the white 1120px search card by 32px. Follow with the scrollable category rail, asymmetric 3+3 destination mosaic, 4:3 featured cards, split photo and four promise pillars, owner invitation and footer.
- Below 640px stack search or use two columns with a full-width CTA and one card per row. At 640–1023px use a 2×2 search and two cards. Below 1024px show the mobile drawer. At 1024px and above use full navigation, horizontal search and three cards. Footer columns progress from one to two to four. Only intentional internal rails scroll horizontally.
- Use semantic landmarks and ordered headings, native buttons and links, visible focus, localized alternative text and control names, 44px minimum mobile targets and reduced motion. Label errors with aria-describedby and invalid state. Trap drawer focus, close with Escape and restore the trigger. Use keyboard-operable date controls and steppers. Verify overlay and button contrast against photos and fallback colors.

### Routing and state

Match only en and km as the first path segment. Redirect root and unsupported locales to /en. The empty child displays HomeComponent. Lazy-load the resorts preview. Use localized notices for deferred links without forms, auth or booking actions. Enable fragment scrolling to destinations and promise with sticky-header clearance.

LocaleService exposes locale, isKhmer and typed t(key). On initial navigation and each successful route change update the signal and document language. Bind all copy including accessible labels to the catalogs. Treat English fallback as a development safeguard and fail parity tests on missing keys. Use localized date labels and consistent tabular USD via Intl.NumberFormat with 0–2 fraction digits.

Switch only the locale segment of the parsed URL tree. Preserve the suffix, repeated query values and fragment. Store the draft in a root-scoped service independent of component lifetime. Keep raw date fields, separate counts and touched state even if invalid. Recompute displayed labels and errors after switching. Never infer the adult/child split from the combined query count or overwrite an edited draft with defaults.

## 3. Interfaces

| Boundary | Contract |
|---|---|
| Search draft | Optional destination slug, checkIn and checkOut as calendar YYYY-MM-DD strings, integer adults, children and rooms. Initialize 2, 0, 1. |
| Calendar | Derive today from a clock using Intl.DateTimeFormat parts in Asia/Phnom_Penh. Default to tomorrow and three nights later. Add calendar days across year and leap boundaries. Never derive local today by slicing a UTC timestamp. |
| Submission | Validate current Cambodia date again on submit. Emit a valid draft only. Navigate to /:locale/resorts with destination if selected, checkIn, checkOut, guests equal to adults plus children, and rooms. Destination or category links may supply only their own slug. |
| Preview | Read validated parameters, localize known values and show a sample summary with an availability-unchecked notice and return link. Empty query shows a generic notice. No search results. |
| Local catalog | MockMarketplaceService exposes bilingual destinations, categories and approved resort cards per the [data blueprint](../design/UI_UX_DESIGN_SPECIFICATION.md#6-realistic-local-mock-data-blueprint-phase-1). Compute the filtered list by category slug. Keep a signal of saved IDs in memory and replace its Set on toggle. |

Example navigation for two adults and one child with two rooms and valid example dates:

```text
/en/resorts?destination=kampot&checkIn=2027-01-14&checkOut=2027-01-17&guests=3&rooms=2
```

The localized preview shows Kampot, both dates, three guests and two rooms. Switching to Khmer changes only the first segment. There is no HTTP request or response contract.

## 4. Data changes

None. Map local IDs, slugs, name_en/name_km, alt_en/alt_km, status, timezone and USD base prices to view models per the [schema](../../apps/api/src/main/resources/db/migration/V1__initial_schema.sql). No connection to the [API](../architecture/API_DESIGN.md). Offer Koh Rong, Kampot, Siem Reap, Kep, Koh Rong Samloem and Mondulkiri. Keep the sample Koh Kong lodge's actual display location separate from the six selector choices.

Use the blueprint's six stays and eight categories. Only APPROVED samples appear. Label sample prices and illustrative ratings visibly in both languages. Avoid live scarcity badges and verified review language. Present the trust pillars as an explanation of the intended service, with no suggestion that an actual room has been checked or reserved. Pay at property only.

## 5. Edge cases and error handling

| Case | Expected behavior | Coverage |
|---|---|---|
| Blocked images or unapproved fixture | Retain layout and readable fallback. Exclude the fixture. | TC-003, TC-005 |
| Empty destination | Allow all destinations and omit the parameter | TC-006 |
| Cambodia midnight, missing, past or invalid dates | Revalidate against local today, allow same-day arrival and require at least one night. Keep invalid input for correction. | TC-007, TC-008, TC-009 |
| Occupancy lower bounds | Disable decreases at 1 adult, 0 children or 1 room | TC-010 |
| Invalid or hostile query | Allowlist known slugs, validate dates and positive counts, render escaped text and provide recovery | TC-012 |
| Sparse category or hidden favorite | Keep exact matches without padding and retain saved IDs | TC-013, TC-016 |
| Missing copy or unsupported language | English fallback, catalog test failure for missing copy, redirect invalid locale | TC-017, TC-019 |
| Locale change before submitting | Retain draft separately from query and relabel validation errors | TC-020 |
| Small screens, keyboard or motion sensitivity | Wrap text, preserve focus and suppress nonessential motion | TC-021 through TC-026 |

## 6. Acceptance criteria → test cases

Detailed inputs, paths and results belong in the [test plan](../tests/TEST-PLAN.md).

| Criterion (Given / When / Then) | TC ID | Type |
|---|---|---|
| FR-009 · Given either locale, when visiting home and following its links, then the nine sections and localized targets are available. | TC-001, TC-002 | e2e |
| FR-009 · Given sample data, when rendered, then only approved fixtures appear with sample disclosures, USD rates and a readable image fallback. | TC-003, TC-004, TC-005 | unit, e2e |
| FR-010 · Given the destination list, when choosing or clearing, then the selected scope is reflected in the form. | TC-006 | e2e |
| FR-011 · Given Cambodia's current date, when initializing or changing dates, then defaults and allowed ranges follow the local calendar and errors block submission. | TC-007, TC-008, TC-009 | unit, e2e |
| FR-012 · Given the occupancy controls, when changing counts, then minimums hold and the summary stays accurate. | TC-010 | e2e |
| FR-013 · Given submitted or direct URL criteria, when opening the preview, then it safely summarizes valid values without checking inventory. | TC-011, TC-012 | e2e |
| FR-014 · Given a category, when selected or reset, then the matching grid and category link update. | TC-013, TC-014 | unit, e2e |
| FR-015 · Given a card, when toggled and filtered, then its favorite state is accessible and session-local. | TC-015, TC-016 | unit, e2e |
| FR-016 · Given the selected locale, when rendering text, then the complete catalog and page metadata match the language. | TC-017, TC-018 | unit, e2e |
| FR-017 · Given a draft or preview, when switching language, then the URL context and separate inputs survive. | TC-019, TC-020 | e2e |
| NFR-006 · Given either locale, when rendering at each width, then labels, type and controls fit without clipping. | TC-021, TC-022 | e2e, manual |
| NFR-006 · Given keyboard or assistive technology use, when interacting, then focus, accessible names, errors and motion follow the design system. | TC-023, TC-024, TC-025 | e2e |
| NFR-006 · Given a text overlay or button, when measured in each state, then its contrast is at least 4.5:1. | TC-026 | manual |

## 7. Security and performance notes

Treat query values as untrusted. Never use raw HTML or infer permissions, verified status, inventory or prices from the URL. No network calls to marketplace endpoints, personal data, credentials, uploads or persistence. Use licensed photography with attribution records, responsive sizes, reserved aspect ratios, early hero loading and lazy below-fold images. Keep existing build budgets.

## 8. Files expected to change

Under apps/web during T-002:

- tailwind.config.js, src/styles.css, src/index.html, src/main.ts and angular.json for asset handling if needed.
- src/app/app.component.ts, app.routes.ts, core/i18n, core/models, core/services, shared/ui, features/home and features/resorts under src/app.
- src/assets/images and its photo license record, unit specs alongside components and services, playwright.config.ts and e2e specs in the test plan.

Verification evidence belongs in docs/design/screenshots/phase-1/ and docs/verify/. Track status in TODO.md, DONE.md, the test plan and traceability matrix. Backend, migrations and hooks are excluded.

## 9. Open questions

No unresolved product decision for this scope. The owner authorized T-002 on 2026-12-29. The broader production requirements remain Draft.
