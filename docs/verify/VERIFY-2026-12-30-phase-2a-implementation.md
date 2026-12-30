# Verification: Phase 2A static listing

**Task:** T-008  
**Specification:** [SPEC-002](../specs/SPEC-002-phase-2a-static-listing.md)  
**Requirements:** BR-008, PRD-010, FR-018, FR-019, NFR-008  
**Scope:** Local mock resort search and listing only. No Phase 2B or Phase 2C work.

## Definition of Ready and completion evidence

- Product Owner SPEC-002 approval and T-008 authorization are recorded in SPEC-002.
- Approved scope and PD-01 through PD-08 were implemented against typed local data.
- Routes, test cases, and traceability links are in place.
- English and Khmer parity and all six viewport widths were verified.
- Backend, migrations, production requirements, and deferred Phase 2 requirements were not changed.
- Full verification passed; no implementation commit was created.

## Commands and results

| Command | Result |
|---|---|
| `npm ci` | Pass; installed from lockfile. npm reports 18 audit findings (13 moderate, 5 high), retained under CHORE-002. |
| `npm run build` | Pass; Angular production build. Initial bundle estimated transfer: 108.92 kB. Resort listing remains lazy loaded. |
| `npx tsc -p tsconfig.app.json --noEmit` | Pass. |
| `npm run test` | Pass; 6 test files, 8 tests, 0 failed. |
| `AXE_PATH="$(node -p "require.resolve('axe-core/axe.min.js')")" npm run e2e -- --reporter=dot` | Pass; 120 passed, 0 failed, 0 skipped across English and Khmer projects. Axe ran with WCAG 2, 2.1 and 2.2 A/AA tags enabled. |
| `python3 .claude/hooks/trace_check.py` | Pass: `[guard:trace_check] OK`. |
| `python3 -m unittest discover -s .claude/hooks -p 'test_*.py'` | Pass; 19 tests. |
| `python3 -m unittest discover -s .codex/hooks -p 'test_*.py'` | Pass; 19 tests. |
| `git diff --check` | Pass. No custom `core.hooksPath` is configured; no commit was made, so commit hooks did not run. |

The final Playwright run includes the Phase 1.2 regression suite, TC-027 through TC-045, all responsive viewport cases, screenshot generation, English/Khmer language switching, and axe scans. No tests were skipped.

## Acceptance test results

| Cases | Result | Evidence |
|---|---|---|
| TC-027 | Pass | 12 typed bilingual fixtures; unique IDs/slugs and unchanged homepage order. |
| TC-028 | Pass | Query allowlist, repeated values, malformed values, recovery and unsafe text handling. |
| TC-029 | Pass | Destination/category OR groups, group AND, and inclusive USD bounds. |
| TC-030 | Pass | Selected amenities combine with AND. |
| TC-031 | Pass | Recommended, ascending/descending price, rating, and stable fixture tie order. |
| TC-032 | Pass | Six results per page, page reset, and invalid/out-of-range page clamping. |
| TC-033 | Pass | Individual chip removal, clear-all, and preservation of search criteria. |
| TC-034 | Pass | Localized empty state and reset. |
| TC-035 | Pass | Transient six-card skeleton and reduced-motion static treatment. |
| TC-036 | Pass | Homepage criteria parse, display, edit and synchronize on listing. |
| TC-037 | Pass | Cambodia-local tomorrow/three-night defaults, same-day arrival, past-date and invalid checkout recovery. |
| TC-038 | Pass | Adult, child and room defaults and boundaries. |
| TC-039 | Pass | Mobile draft count and apply behavior. |
| TC-040 | Pass | Draft reset, Escape/backdrop/close dismissal, focus containment and restoration. |
| TC-041 | Pass | Cards do not navigate to unimplemented detail routes. |
| TC-042 | Pass | English/Khmer at 375, 390, 768, 1024, 1280 and 1440; overflow, card collisions/clipping, font loading and mobile targets checked. |
| TC-043 | Pass | Axe WCAG 2.2 AA scans, accessible names, keyboard operation, reduced motion and drawer focus. |
| TC-044 | Pass | Supported filters, sort, page, dates and occupancy preserved on locale switch. |
| TC-045 | Pass | Phase 1.2 homepage regression and original six-card catalog preserved. |

All Phase 2A cases were executed in both locale projects. TC-042 was executed separately at each of the six agreed widths in each locale.

## Responsive and accessibility results

- No page-level horizontal overflow at any of the 12 locale/viewport combinations.
- Regression assertions found no resort title/rating or amenity/price collisions and no clipped card text.
- Khmer Noto Sans loaded at all six widths; full-page screenshots were inspected at mobile and desktop sizes and in contact sheets across the full viewport set.
- Axe reported zero violations in English and Khmer for homepage and listing surfaces, including the open mobile filter drawer. Checks included `color-contrast`, `target-size`, landmark and ARIA validity rules. The shared category rail now targets the listing results region, and the drawer checkbox targets meet axe target-size checks.
- Visible keyboard focus, keyboard-operated filters and pagination, Escape, backdrop and close behavior, focus containment/restoration, and reduced-motion behavior passed their automated checks.

## Screenshot evidence

Fresh evidence is under [docs/design/screenshots/phase-2a](../design/screenshots/phase-2a/README.md). It contains 12 default listing viewport captures (six widths × two locales) and 24 state captures (12 states × two locales). Earlier Phase 2A captures in that directory remain intact. Phase 1 and Phase 1.2 screenshot directories were not overwritten.

Representative fresh files:

- English mobile: [listing-en-375x812.png](../design/screenshots/phase-2a/listing-en-375x812.png)
- Khmer mobile: [listing-km-375x812.png](../design/screenshots/phase-2a/listing-km-375x812.png)
- English desktop: [listing-en-1440x900.png](../design/screenshots/phase-2a/listing-en-1440x900.png)
- Khmer desktop: [listing-km-1440x900.png](../design/screenshots/phase-2a/listing-km-1440x900.png)
- English mobile drawer: [listing-en-mobile-filter-drawer.png](../design/screenshots/phase-2a/listing-en-mobile-filter-drawer.png)
- Khmer mobile drawer: [listing-km-mobile-filter-drawer.png](../design/screenshots/phase-2a/listing-km-mobile-filter-drawer.png)
- English invalid-date state: [listing-en-invalid-date-validation.png](../design/screenshots/phase-2a/listing-en-invalid-date-validation.png)
- Khmer invalid-date state: [listing-km-invalid-date-validation.png](../design/screenshots/phase-2a/listing-km-invalid-date-validation.png)

## Changed files

- Application: `apps/web/src/app/app.routes.ts`; new `features/public-page/public-page.component.ts`; resort listing component TypeScript, template and CSS; marketplace models and local mock catalog; English and Khmer translations; shared category rail ARIA target.
- Tests: `apps/web/e2e/accessibility.spec.ts`, `fixtures.ts`, `home.spec.ts`, `locale.spec.ts`, `responsive.spec.ts`, `search.spec.ts`; new `listing.spec.ts` and `phase-2a-evidence.spec.ts`; marketplace service unit spec.
- Tooling: `apps/web/package.json`, `apps/web/package-lock.json` (test-only `axe-core`).
- Governance/evidence: `TODO.md`, `DONE.md`, `docs/tests/TEST-PLAN.md`, `docs/traceability.md`, execution checklist, regression resolution report, implementation report and screenshot index.
- Screenshots: the 36 fresh listing viewport/state PNG files listed in the screenshot index.

No backend, migration, requirement approval, Phase 2B/2C, or homepage source changes were made. The existing untracked `docs/design/mockups/phase-2/` design inputs were inspected and left unchanged.

## Risks and remaining issues

- CHORE-002 remains open: 18 npm audit findings (13 moderate, 5 high). No forced or legacy peer-dependency installation was used and no automatic audit fix was run.
- MIN-01 through MIN-05 remain non-blocking polish items.
- Independent Gemini visual audit is still pending. No visual score or approval is claimed.
- Phase 2B remains unauthorized. Resort cards stay non-navigable and all listing data is local sample data.
- No final implementation commit was created. Existing history and documentation checkpoint `2f683ba` remain preserved.

## Local preview

From `apps/web`, run `npm start`. Preview the English listing at `http://localhost:4200/en/resorts` and Khmer listing at `http://localhost:4200/km/resorts`.

## Readiness recommendation

T-008 implementation and automated verification are complete within SPEC-002. The Phase 2A implementation is ready for the independent Gemini visual audit and Product Owner review. Stop here; do not begin Phase 2B until separately approved.
