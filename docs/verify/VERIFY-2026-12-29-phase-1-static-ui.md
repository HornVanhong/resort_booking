# Phase 1 static UI verification · 2026-12-29

> **Requirements** — FR-009 through FR-017 and NFR-006 under [SPEC-001](../specs/SPEC-001-phase-1-static-ui.md)  
> **Environment** — master working tree before the first commit, Node 24.16.0, Angular 21.2.28, Tailwind CSS 3.4.19, Playwright 1.66.1, Chrome 159 on macOS  
> **Verified by** — Codex / QA

## 1. Commands run

In apps/web:

```sh
npm ci
npm run build
npm run test
TZ=America/Los_Angeles npm run test
node_modules/.bin/tsc --noEmit --skipLibCheck --moduleResolution bundler --module preserve --target es2022 --strict e2e/*.ts playwright.config.ts
export PW_CHANNEL=chrome AXE_PATH=$(find "$HOME/.npm/_npx" -name axe.min.js | head -1)
npm run e2e -- --reporter=list
npm audit --omit=dev
```

The final browser run used the production bundle at 127.0.0.1:4217 with an SPA fallback. The Playwright configuration starts the Angular dev server there when no server is running. AXE_PATH pointed to an existing axe-core 4.14.0 installation. Without that environment variable the browser tests still check semantics and reduced motion but skip axe. No package changes were required.

## 2. Results

The build emitted `Initial total | 383.40 kB | 101.93 kB` (raw and estimated transfer, excluding separately requested photos and fonts). Vitest reported `Tests  7 passed (7)` across six files. The count includes six scoped cases and the shell smoke test. Playwright reported `46 passed (1.0m)` across 18 distinct cases, both languages and the responsive matrix. No browser request to /api/ or uncaught page error was observed.

| TC ID | Requirement | Result | Evidence |
|---|---|---|---|
| TC-001 | FR-009 | Pass | Homepage sequence, single heading and wordmark · [e2e](../../apps/web/e2e/home.spec.ts) |
| TC-002 | FR-009 | Pass | Desktop navigation, mobile menu, anchors, deferred links and home return · [e2e](../../apps/web/e2e/home.spec.ts) |
| TC-003 | FR-009 | Pass | Six public sample records, eight categories and six destinations. Pending record excluded · [unit](../../apps/web/src/app/core/services/mock-marketplace.service.spec.ts) |
| TC-004 | FR-009 | Pass | Sample disclosure, USD prices, pay-at-property badges and illustrative ratings · [e2e](../../apps/web/e2e/home.spec.ts) |
| TC-005 | FR-009 | Pass | All 14 photo containers retained dimensions with blocked requests · [e2e](../../apps/web/e2e/home.spec.ts) |
| TC-006 | FR-010 | Pass | Kampot selection and clearing to all destinations · [e2e](../../apps/web/e2e/search.spec.ts) |
| TC-007 | FR-011 | Pass | Cambodia midnight and year boundary defaults · [unit](../../apps/web/src/app/shared/ui/search-bar/rb-search-bar.component.spec.ts) |
| TC-008 | FR-011 | Pass | One-night, leap-day, past, missing, equal and reversed dates · [unit](../../apps/web/src/app/shared/ui/search-bar/rb-search-bar.component.spec.ts) |
| TC-009 | FR-011 | Pass | Invalid range blocked with localized error. Corrected submission succeeded · [e2e](../../apps/web/e2e/search.spec.ts) |
| TC-010 | FR-012 | Pass | Initial counts, lower bounds, totals and Done control · [e2e](../../apps/web/e2e/search.spec.ts) |
| TC-011 | FR-013 | Pass | Five preview query fields and displayed summary · [e2e](../../apps/web/e2e/search.spec.ts) |
| TC-012 | FR-013 | Pass | Malformed dates, bad counts, unknown destination, markup and duplicate parameters · [e2e](../../apps/web/e2e/search.spec.ts) |
| TC-013 | FR-014 | Pass | Exact category matches and reset to six · [unit](../../apps/web/src/app/features/home/home.component.spec.ts) |
| TC-014 | FR-014 | Pass | Island category preview link · [e2e](../../apps/web/e2e/home.spec.ts) |
| TC-015 | FR-015 | Pass | Two independent favorite controls with visible and accessible state · [unit](../../apps/web/src/app/shared/ui/resort-card/rb-resort-card.component.spec.ts) |
| TC-016 | FR-015 | Pass | Favorite retained through filtering and language change, cleared by reload · [e2e](../../apps/web/e2e/home.spec.ts) |
| TC-017 | FR-016 | Pass | Catalog completeness, missing-key detection and English fallback · [unit](../../apps/web/src/app/core/i18n/locale.service.spec.ts) |
| TC-018 | FR-016 | Pass | Localized dates, navigation, validation, alternative text, accessible names and preview · [e2e](../../apps/web/e2e/locale.spec.ts) |
| TC-019 | FR-017 | Pass | Root redirect, unsupported locale, repeated query keys and fragment · [e2e](../../apps/web/e2e/locale.spec.ts) |
| TC-020 | FR-017 | Pass | Unsent selection, date range, individual counts and localized invalid state · [e2e](../../apps/web/e2e/locale.spec.ts) |
| TC-021 | NFR-006 | Pass | 12 viewport and locale combinations, open selectors, preview, font loading, grid and targets · [e2e](../../apps/web/e2e/responsive.spec.ts) |
| TC-022 | NFR-006 | Pass | Inspected 12 homepage captures, drawer, date errors and mobile controls against Option 4. See §4 · manual review |
| TC-023 | NFR-006 | Pass | Keyboard navigation, visible focus, calendar arrows, Escape and toggles · [e2e](../../apps/web/e2e/accessibility.spec.ts) |
| TC-024 | NFR-006 | Pass | Forward and reverse Tab containment, Escape and focus restoration · [e2e](../../apps/web/e2e/accessibility.spec.ts) |
| TC-025 | NFR-006 | Pass | Eight axe scans across two locales plus semantic and reduced-motion checks · [e2e](../../apps/web/e2e/accessibility.spec.ts) |
| TC-026 | NFR-006 | Pass | 48 crop and state measurements across both locales. See §4 · manual review |

## 3. Traceability check

From the repository root:

```sh
python3 .claude/hooks/trace_check.py
python3 -m unittest discover -s .claude/hooks -p "test_*.py"
python3 .codex/hooks/trace_check.py
python3 -m unittest discover -s .codex/hooks -p "test_*.py"
sh .githooks/pre-push
```

Both trace checkers and the pre-push check returned `[guard:trace_check] OK`. Both mirrored guard suites passed all 19 tests. The [matrix](../traceability.md) records static verification only. The protected FRD approval record and all production requirements retain their previous statuses.

## 4. Visual and accessibility evidence

The Playwright captures use CSS viewport sizes and full document height for homepages. No unintended horizontal page overflow or clipped Khmer marks were observed. The category strip intentionally scrolls within its container. Playwright checked that the specified faces loaded, English emphasis was italic and Khmer emphasis remained upright without tracking. I inspected the imagery, type, section order, wrapping, open selectors and validation states. The visual review by the product owner remains pending.

| Viewport | English | Khmer | Lowest hero contrast | Lowest destination contrast |
|---|---|---|---|---|
| 375 × 812 | [English](../design/screenshots/phase-1/en-home-375.png) | [Khmer](../design/screenshots/phase-1/km-home-375.png) | 4.83:1 | 5.24:1 |
| 390 × 844 | [English](../design/screenshots/phase-1/en-home-390.png) | [Khmer](../design/screenshots/phase-1/km-home-390.png) | 4.83:1 | 5.31:1 |
| 768 × 1024 | [English](../design/screenshots/phase-1/en-home-768.png) | [Khmer](../design/screenshots/phase-1/km-home-768.png) | 4.86:1 | 5.26:1 |
| 1024 × 768 | [English](../design/screenshots/phase-1/en-home-1024.png) | [Khmer](../design/screenshots/phase-1/km-home-1024.png) | 6.16:1 | 5.75:1 |
| 1280 × 800 | [English](../design/screenshots/phase-1/en-home-1280.png) | [Khmer](../design/screenshots/phase-1/km-home-1280.png) | 5.77:1 | 5.19:1 |
| 1440 × 900 | [English](../design/screenshots/phase-1/en-home-1440.png) | [Khmer](../design/screenshots/phase-1/km-home-1440.png) | 6.10:1 | 5.18:1 |

- [English drawer](../design/screenshots/phase-1/en-drawer.png) and [Khmer drawer](../design/screenshots/phase-1/km-drawer.png)
- [English date error](../design/screenshots/phase-1/en-invalid-date.png) and [Khmer date error](../design/screenshots/phase-1/km-invalid-date.png)

For TC-026 I sampled composited backgrounds in Chrome. I collected the text rectangles and computed foreground colors, made text transparent without changing layout, then measured the lowest relative-luminance contrast over the pixels in each rectangle. I repeated the measurements with the focus outline, hover colors and image scale, and with photography hidden to expose fallback colors. The button column covers the hero and header calls to action. The search and invitation use the same forest and brass button colors. Keyboard focus also received separate interactive checks.

| State | Hero | Destinations | Buttons |
|---|---|---|---|
| normal | 4.83:1 | 5.18:1 | 7.91:1 |
| focus | 4.83:1 | 5.18:1 | 7.91:1 |
| hover | 4.83:1 | 5.18:1 | 9.80:1 |
| fallback | 8.12:1 | 8.39:1 | 7.91:1 |

The axe scans covered home, invalid dates, the open mobile drawer and the search preview in each locale. They reported no violations for the selected WCAG A and AA rule tags. Verification is limited to the listed Chrome configurations. Full accessibility certification, assistive technology testing, physical device testing and review by a native Khmer editor are outside this evidence.

### Corrections during verification

- Fixed Chrome's English fallback for Khmer dates with localized calendar names. Corrected the brand's accessible name and reverse Tab handling in the drawer. Synchronized calendar focus with rendering before keyboard navigation resumed.
- Increased contrast behind the mobile hero eyebrow and the secondary destination captions at 1024px. Aligned pricing in narrow cards. The final production build bundles fonts directly and no longer reports a missing stylesheet.
- The original visual reference used illustrated placeholders. The implementation uses [licensed photos](../../apps/web/src/assets/images/CREDITS.md), locally hosted Google Fonts with OFL files, explicit sample disclosures and no live scarcity badges. The calendar uses a compact keyboard-accessible popover on mobile. The category rail offers a link to matching cards after selection.
- CHORE-002 remains open. npm ci reported 13 moderate and 5 high development dependency findings. The production audit reported `found 0 vulnerabilities`.

## 5. Verdict

**Pass for the Phase 1 static scope.** All 26 linked cases passed. The work has no merge or release status. No backend, authentication, live availability, booking, payment or Phase 2 functionality was added. The next decision belongs to the product owner after visual review.
