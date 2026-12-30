# Phase 2A regression resolution report

## Baseline and result

The implementation report’s starting baseline was **42 passed and 14 failed**. The failures were concentrated in seven bilingual Phase 1 test cases whose assertions described the former search-preview placeholder. Each English and Khmer execution is listed separately below. Historical Phase 1 verification files were preserved.

After migration and application fixes, the complete Playwright suite ran **120 passed, 0 failed, 0 skipped**. The suite included both Playwright locale projects, all 19 Phase 2A acceptance cases, Phase 1.2 regressions, responsive checks and axe scans. TC-027 through TC-045 passed in English and Khmer; TC-042 ran all six agreed viewports per locale.

## Classification matrix: original 14 failures

| Test | Locale / viewport | Expected behavior | Actual behavior | Root cause | Requirement | Class | Resolution and assertion retained |
|---|---|---|---|---|---|---|---|
| TC-002 links | English, desktop and mobile | Destination card opens the expected search-preview route and target navigation works | Route opened the listing and canonical query included listing criteria | Approved Phase 2A replaced preview content and initializes default criteria | FR-010, FR-017, FR-018 | A | Assert `/en/resorts`, selected destination, matching result count, locale links, privacy page and mobile drawer routes |
| TC-002 links | Khmer, desktop and mobile | Destination card opens the expected search-preview route and target navigation works | Route opened the listing and canonical query included listing criteria | Same approved listing-route change | FR-010, FR-017, FR-018 | A | Same assertions in Khmer; confirm selected destination and localized content |
| TC-014 category link | English, desktop | Featured category link opens a preview containing category and sample disclosure | Listing results rendered; placeholder summary was absent | Approved listing route supersedes placeholder summary | FR-014, FR-018 | A | Assert category query, matching listing results and the full localized sample disclosure |
| TC-014 category link | Khmer, desktop | Featured category link opens a preview containing category and sample disclosure | Listing results rendered; placeholder summary was absent | Same approved listing-route change | FR-014, FR-018 | A | Same listing assertions in Khmer |
| TC-018 localized content | English, desktop/mobile | Localized search labels, validation and former preview notice render | Homepage search remained localized; obsolete preview notice and old main landmark locator did not match listing structure | Test coupled valid search and validation intent to retired preview markup | FR-016, FR-019 | A | Keep locale, labels, dates and invalid-range checks; assert the listing disclosure on the new route through listing-specific tests |
| TC-018 localized content | Khmer, desktop/mobile | Localized search labels, validation and former preview notice render | Same approved route/markup difference in Khmer | Same placeholder-specific locator | FR-016, FR-019 | A | Preserve Khmer labels and validation assertions; listing disclosure is separately asserted in Khmer |
| TC-019 locale URL preservation | English to Khmer and back | Preserve supported route and query state when switching locale | Unsupported `tag` keys were removed and dynamic listing defaults were canonicalized | PD-02 allowlist supersedes arbitrary query passthrough | FR-017, FR-018, NFR-008 | A | Assert category, dates, occupancy, sort and page survive; assert unsupported parameters disappear |
| TC-019 locale URL preservation | Khmer to English and back | Preserve supported route and query state when switching locale | Same allowlist normalization in Khmer | Same approved query contract | FR-017, FR-018, NFR-008 | A | Same assertions in Khmer and English |
| TC-009 invalid dates | English, 390 × 844 | Invalid range stays editable; valid correction completes the preview | Validation stayed on the homepage; valid correction opened the listing instead of the preview heading | Approved destination changed after successful submit | FR-011, FR-019 | A | Preserve invalid-range alert and input association; assert corrected search reaches `/en/resorts` with the selected destination and results |
| TC-009 invalid dates | Khmer, 390 × 844 | Invalid range stays editable; valid correction completes the preview | Same approved listing route in Khmer | Same placeholder-specific final assertion | FR-011, FR-019 | A | Preserve Khmer validation and assert corrected criteria reach the listing |
| TC-011 search criteria | English, desktop | Destination, dates, guest total and rooms appear in the preview summary and URL | Listing renders editable adults/children/rooms and compatible `guests` query value | Exact placeholder URL/`<dd>` assertion did not cover the richer listing criteria presentation | FR-013, FR-019 | A | Assert destination, both dates, `guests`, rooms and rendered adult/child/room fields |
| TC-011 search criteria | Khmer, desktop | Same search fields appear in Khmer preview summary | Same listing criteria state in Khmer | Same obsolete output structure | FR-013, FR-019 | A | Preserve all query and displayed criteria checks in Khmer |
| TC-012 invalid preview data | English, desktop | Reject malformed preview data and show a reject-all screen | Listing allowlisted, normalized and recovered invalid values per PD-02 | Approved safe recovery contract replaced preview reject-all behavior | FR-013, FR-018 | A | Assert recovery notice, canonical removal, default dates, no unsafe rendered markup and no API request |
| TC-012 invalid preview data | Khmer, desktop | Same reject-all behavior in Khmer | Same approved safe recovery behavior localized in Khmer | Same superseded placeholder behavior | FR-013, FR-018 | A | Preserve malformed-input coverage and assert localized recovery and normalization |

**Class key:** A = expectation superseded by approved behavior; B = application regression; C = incomplete Phase 2A behavior; D = test infrastructure/environment issue.

## Additional findings resolved during subsequent reruns

These were found after the 42/14 starting summary and are not folded into that historical count:

- **B — Existing public routes:** the first listing route replacement sent `/terms`, `/privacy`, `/bookings`, `/cancel`, `/how`, `/faq`, and `/auth/*` to the listing wildcard. A localized public static-page component and explicit routes restore existing Phase 1 behavior. `/en/resorts` and `/km/resorts` remain the only listing routes.
- **B — Main landmark:** nested feature-level `<main>` caused duplicate main landmarks. The listing uses a section inside the shell’s single main landmark.
- **B — Category rail ARIA target:** shared rail buttons referenced a missing `#featured` target on listing pages. The component now accepts a results target ID; homepage still targets `featured` and listing targets `listing-results`.
- **B — Filter target size:** axe found an undersized drawer checkbox target. Checkbox dimensions and row spacing now pass axe target-size checks.
- **D — Locator ambiguity:** old and new tests selected generic `select`, reset-button and multi-card button locators. They now target accessible sort names or scoped controls while retaining behavior assertions.
- **A — More placeholder-only assertions:** TC-006 and TC-021 now assert destination clearing, responsive listing criteria, sample disclosure and result rendering. Their historical results were not rewritten.

## Before and after assertions

- Before: exact URL equality with a preview-era query or `<dd>` summary. After: supported query values are asserted individually and the editable listing controls must show the same destination, dates, occupancy and rooms.
- Before: malformed criteria had to reject the entire preview. After: the allowlist removes invalid values, valid filters survive, invalid core criteria recover to Cambodia-local defaults, and a localized notice is shown.
- Before: generic selectors selected the first of multiple controls. After: selectors target the actual labeled listing sort, reset, chip, drawer or result control; no assertion was removed.
- Before: card/filter coverage was mostly spot checks. After: dedicated TC-027–TC-045 cases exercise catalog integrity, filters, sorting, pagination, URL state, recovery, mobile draft/apply, keyboard operation, localization and responsive geometry.

## Final execution

| Check | Result |
|---|---|
| Angular production build | Pass; initial transfer estimate 108.88 kB |
| TypeScript (`npx tsc -p tsconfig.app.json --noEmit`) | Pass |
| Unit suite | 8 passed, 0 failed |
| Complete Playwright E2E suite | 120 passed, 0 failed, 0 skipped |
| Axe WCAG 2.2 AA scans | Pass in English and Khmer on homepage, listing and open filter drawer; 0 violations |
| Responsive listing checks | Pass at 375, 390, 768, 1024, 1280 and 1440 px in both locales; checked page overflow, card text collision/clipping and mobile target sizes |
| Khmer font checks | Pass; Noto Sans Khmer loaded at all six listing widths |

The final post-install execution record is in [Phase 2A implementation verification](../../verify/VERIFY-2026-12-30-phase-2a-implementation.md). Screenshot inventory is in [phase-2a screenshot index](../screenshots/phase-2a/README.md).

## Remaining issues

- Independent Gemini visual audit has not yet run; no visual approval score is claimed.
- **CHORE-002** remains tracked separately. `npm ci` reports 18 dependency audit findings: 13 moderate and 5 high. No audit auto-fix was run.
- MIN-01 through MIN-05 remain non-blocking visual polish backlog items.
- Phase 2B and 2C remain unauthorized and unimplemented.
