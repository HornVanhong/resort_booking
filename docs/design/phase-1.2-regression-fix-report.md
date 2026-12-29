# Phase 1.2 regression fix report

## Executive summary

Four regressions from the independent Phase 1.1 audit were addressed with focused changes to the promise image sizing, destination scrim, resort card text layout, and category rail overflow cue. The approved Option 4 identity and existing static product scope remain intact. Phase 2 has not started.

## Root causes and resolutions

- **REG-01, promise section at tablet widths.** The 4:5 image ratio combined with `self-stretch` in a two-column grid let the image wrapper widen as its row height grew. It now has `w-full`, clipped overflow, and `md:self-center`; the desktop stretch remains at `lg`. Browser checks cover 768, 800, 900, and 1023px and verify image/text column bounds plus all four pillars.
- **REG-02, destination caption stickers.** `.place > div::before` created a separate rounded panel over the photograph. That pseudo-element was removed. One edge-to-edge bottom gradient now supplies the text contrast. Browser pixel sampling passed for all six cards, both locales, and all six standard widths. The external pixel sampler reported minimum ratios of 4.76:1 for copy in the sampled page states; the focused browser regression also passed its 4.5:1 threshold.
- **REG-03, resort title and amenity clipping.** `lg:truncate` forced one-line titles and the amenity row used `truncate`. Titles now wrap naturally, amenities may wrap, and smaller desktop card padding gives the text room. English sample names remain unchanged in source. Tests verify full names and no horizontal text clipping at 1024, 1100, 1280, and 1440px, with Khmer card text also checked for clipping.
- **REG-04, static category fade.** The fade rendered regardless of rail position. A signal now tracks remaining horizontal scroll, updated on scroll and with `ResizeObserver` for rail resizing. The cue disappears at scroll-end. A visible focus outline is preserved, and tests check the final category is within the viewport.

## Exact files modified

- `apps/web/src/app/features/home/home.component.html`
- `apps/web/src/app/features/home/home.component.css`
- `apps/web/src/app/shared/ui/resort-card/rb-resort-card.component.ts`
- `apps/web/src/app/shared/ui/category-rail/rb-category-rail.component.ts`
- `apps/web/e2e/refinements.spec.ts`
- `docs/design/phase-1-refinement-report.md`
- Added Phase 1.2 screenshots under `docs/design/screenshots/phase-1/`

## Before and after screenshot references

The existing Phase 1.1 captures under `screenshots/phase-1/` were preserved as before evidence. Phase 1.2 screenshots use the `*-12-*` prefix in that same folder. Key pairs include `en-home-768.png` and `en-12-home-768.png`, `km-home-768.png` and `km-12-home-768.png`, plus `en-12-promise-768.png` and `km-12-promise-768.png`. The report also includes 800, 900, and 1023px intermediate widths and both locale variants of 1024px resort cards, destinations, and rail end states.

## Build and test results

- `npm run build` — passed.
- Complete Playwright bilingual suite with axe enabled — **56 passed, 0 failed, 0 skipped**.
- The existing 48 E2E tests all passed. Eight additional assertions cover the four audit regressions in both locales.
- TC-006 locator correction remains intact, with original selection, clear, and query assertions passing.

## Accessibility and contrast

Axe scans passed in the existing accessibility scenarios for English and Khmer. The suite passed keyboard navigation and responsive viewport checks. Both expected Khmer font families were loaded in the existing responsive tests. Page horizontal overflow checks passed at the six standard widths. Destination contrast passed the pixel-sampling check in normal, focus, hover, and fallback states from the available contrast utility; the new focused browser test checks all destination cards at all standard widths and both locales.

## Screenshot inventory

The 12 required locale and viewport screenshots were regenerated with the `*-12-home-{width}.png` naming pattern. Additional captures include 768px promise sections, 1024px resort cards, destination sections, and rail end state for both locales. Intermediate full-page captures cover 800, 900, and 1023px. Phase 1.1 screenshots were retained unchanged.

## Remaining issues

The external visual design score has not been re-audited, so no score improvement is claimed. Existing development dependency findings remain tracked separately under CHORE-002. Manual device and native-speaker review are outside this automated evidence.

## Readiness recommendation

**READY FOR INDEPENDENT VISUAL RE-AUDIT.** Build, bilingual E2E, axe, responsive checks, targeted overlap checks, card clipping checks, destination contrast checks, and screenshot generation passed. This status is not final product approval and does not authorize Phase 2.
