# Phase 2A implementation report

## Executive summary

T-008 is implemented and verified under approved SPEC-002. The localized static listing replaces the former preview at `/en/resorts` and `/km/resorts`, uses a typed 12-resort local catalog, and supports deterministic filtering, sorting, pagination, editable criteria and URL state. The Phase 1.2 homepage and its original six resort fixtures remain intact.

The complete bilingual verification run passed **120/120 Playwright tests**, including TC-027 through TC-045, Phase 1.2 regressions, all six agreed widths, screenshot generation and axe scans. The independent Gemini visual audit is still pending; no visual score or design approval is claimed.

## T-008 and requirements

| Requirement | Implemented Phase 2A scope | Verification |
|---|---|---|
| BR-008 | Static guest discovery journey using local fixtures | TC-027–TC-045 passed |
| PRD-010 | Localized sample resort discovery and refinement | TC-027–TC-045 passed |
| FR-018 | Filters, stable sort, six-result pagination, chips, reset, URL state, empty/loading/recovery | TC-027–TC-035 and TC-041 passed |
| FR-019 | Editable dates/occupancy, search inheritance and mobile draft/apply drawer | TC-036–TC-040 passed |
| NFR-008 | English/Khmer, WCAG 2.2 AA target, keyboard and six responsive widths | TC-042–TC-045 passed; axe scans zero violations |

Only the approved Phase 2A static scope is verified. NFR-007 remains Draft; Phase 2B/2C and production search, inventory, authentication, reservations and payments remain unapproved and unimplemented.

## Implemented behavior

- `/en/resorts` and `/km/resorts` show editable destination, check-in/check-out, adult, child and room criteria initialized from the homepage-compatible query contract.
- Query values are allowlisted, validated, canonicalized and safely recovered. Defaults use `Asia/Phnom_Penh`, tomorrow and a three-night stay; same-day check-in remains valid.
- Twelve typed fixtures have unique stable IDs/slugs, English/Khmer text, destination/category/amenity fields, illustrative nightly USD prices, sample ratings and licensed local project photos. Homepage order and values are preserved.
- Destination and category selections use OR within each group; groups combine with AND. All selected amenities must match; price boundaries are inclusive. Recommended fixture order and stable sort tie-breaking are deterministic.
- Six resorts display per page. Filter/sort changes reset page one; invalid pages normalize or clamp.
- Desktop filters apply immediately. Below 1024px the drawer uses draft state, live result-count preview, apply/reset, Escape/backdrop/close dismissal, focus containment and focus restoration.
- Loading skeletons are deterministic and reduced-motion aware. Empty and invalid-query states are localized. Resort cards do not navigate to unimplemented details.
- Disclosures identify sample resort data, illustrative USD nightly prices, sample ratings and unchecked live availability. Existing public static routes remain available.

## SPEC-002 compliance and test results

TC-027 through TC-045 passed in English and Khmer. TC-042 ran at 375 × 812, 390 × 844, 768 × 1024, 1024 × 768, 1280 × 800 and 1440 × 900 in each locale. The full regression suite finished at **120 passed, 0 failed, 0 skipped**. The final suite included the starting failure migration described in the [regression resolution report](PHASE_2A_REGRESSION_RESOLUTION_REPORT.md).

| Verification | Result |
|---|---|
| `npm ci` | Pass; lockfile install completed |
| Angular production build | Pass; 411.17 kB raw initial bundle, estimated transfer 108.92 kB; listing chunk lazy loaded |
| TypeScript no-emit check | Pass |
| Unit tests | 8 passed, 0 failed |
| Bilingual Playwright E2E | 120 passed, 0 failed, 0 skipped |
| Axe WCAG 2.2 AA scans | English/Khmer homepage, listing and mobile drawer passed with 0 violations |
| Traceability | Pass: `[guard:trace_check] OK` |
| Claude guardrail suite | 19 passed |
| Codex guardrail suite | 19 passed |
| `git diff --check` | Pass |

Full command evidence is in [VERIFY-2026-12-30-phase-2a-implementation](../../verify/VERIFY-2026-12-30-phase-2a-implementation.md). Test statuses in TEST-PLAN and traceability now reflect executed evidence.

## Accessibility and responsive results

- Axe checked WCAG 2, 2.1 and 2.2 A/AA rules. It found and helped resolve a missing category-control target and an undersized checkbox target; the final scans report zero violations, including `color-contrast` and `target-size`.
- English and Khmer listing tests checked no page overflow, card title/rating collisions, amenity/price collisions, clipped text, undersized visible mobile controls and Khmer font loading.
- Keyboard operation verified visible focus, named controls, drawer focus containment, Escape/backdrop/close handling and opener restoration.
- Reduced-motion mode disables skeleton shimmer and drawer entrance animation.
- Full-page screenshots were reviewed in contact sheets across all viewport combinations; full-resolution mobile and drawer captures were visually checked for Khmer clipping and control visibility.

## Screenshot evidence

The [screenshot index](../screenshots/phase-2a/README.md) lists 36 fresh listing screenshots:

- 12 default captures: six viewport sizes × English and Khmer.
- 24 states: desktop filters, mobile drawer, draft filters, applied chips, sorted results, pagination, loading, empty state, invalid query, keyboard focus, invalid dates and search editing in both locales.

Earlier Phase 2A images remain in the same directory. Phase 1 and Phase 1.2 evidence was not overwritten.

## Changed files

- Angular routes and new public static route component.
- New resort listing component TypeScript, HTML and CSS.
- Typed listing resort and amenity models; extended local mock catalog/destinations; bilingual listing translations.
- Shared category rail gains a targetable results region reference.
- E2E search, home, locale, responsive and accessibility assertions migrated or extended; new TC-027–TC-045 listing tests and screenshot evidence tests.
- Marketplace catalog unit test.
- `axe-core` added as a dev-only dependency for the required automated scan.
- TODO/DONE, TEST-PLAN, traceability, execution checklist, screenshot index, regression report and verification report.

No backend source, database migration, requirement approval record, Phase 2B/2C feature, or homepage implementation was changed. The existing untracked Phase 2 design inputs were inspected and left unchanged.

## Design deviations

No material deviations from the approved Phase 2A mockup and Option 4 Hybrid identity. Native date and numeric inputs follow the established Phase 1.2 control system. On the narrowest widths the criteria controls stack vertically to preserve readable labels and touch targets. Shared category rail controls reference the listing results region instead of the homepage featured section on listing routes.

## Remaining issues and dependencies

- CHORE-002 remains open. `npm ci` reports 18 audit findings (13 moderate, 5 high). No `--force`, `--legacy-peer-deps` or auto-fix was used.
- MIN-01–MIN-05 remain non-blocking polish backlog items.
- Independent Gemini visual audit and Product Owner review remain outstanding.
- No implementation commit was created. Documentation checkpoint `2f683ba` and earlier Git history remain intact; implementation changes are in the working tree.

## Local preview and next action

Run `npm start` from `apps/web`. English: `http://localhost:4200/en/resorts`. Khmer: `http://localhost:4200/km/resorts`.

T-008 is ready for independent Gemini visual audit. Stop before Phase 2B and wait for the separate Product Owner approval.
