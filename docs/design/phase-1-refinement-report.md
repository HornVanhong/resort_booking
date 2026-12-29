# Phase 1.1 refinement report

## Executive summary

The approved Phase 1 public homepage received a focused visual refinement across hero art direction, destination and resort cards, mobile navigation, the owner invitation, footer metadata, search controls, Khmer type sizing, and invalid date feedback. The Angular 21 standalone implementation and Tailwind 3.4 setup remain in place. No backend, migration, or requirement approval files were changed.

## Changes implemented

R-01 through R-12 are reflected in the homepage, shared UI, localized copy, and browser regression coverage. The hero uses its mobile crop and no longer shows a carousel count. Destination scrims were adjusted for clearer photography and legible localized labels. Resort cards remove repeated payment badges and keep one sample disclosure. The owner panel now includes supporting copy and a resort photo. The category rail supports snap scrolling, keyboard focus, and a mobile fade cue. Search validation, mobile density, footer metadata, locale controls, destination chevron, tablet photo proportions, and drawer balance were refined.

## Before and after comparison

The source audit reviewed the 26 Phase 1.1 captures under `screenshots/phase-1/`. Those files are the Phase 1.1 refined baseline, not the original Phase 1 baseline. The earlier generated pass under `screenshots/phase-1-refined/` is additional comparison evidence. Phase 1.2 captures use a `*-12-*` name prefix in `screenshots/phase-1/` so both audit baseline and current fix evidence are distinguishable.

## TC-006 root cause and resolution

TC-006 used `label [aria-hidden=true].last()` to find the selected destination text. Adding the approved decorative chevron introduced a later aria-hidden icon, so the locator selected the SVG icon instead of the displayed destination. The test now targets `label.destination span[aria-hidden=true]:not(rb-icon)`, retaining the same destination selection, clearing, and search assertions.

## Complete E2E test results

`AXE_PATH=.../axe-core/axe.min.js PW_CHANNEL=chrome npm run e2e -- --reporter=list` completed with **48 passed, 0 failed, 0 skipped** across English and Khmer. TC-006 passed in both locales. Existing coverage includes responsive sizes, keyboard use, locale state, sample disclosure, dates, and accessibility scans. A focused refinement spec also covers the mobile hero crop, category rail, validation associations, card layout, and owner content.

## Accessibility and contrast results

Playwright axe scans passed for the tested home, invalid-date, drawer, and preview states in both locales. Keyboard navigation and the mobile drawer focus trap passed. Responsive assertions check for horizontal page overflow at all six configured widths and Khmer font loading. A final pixel-sampling run across six viewport widths, two locales, and normal, focus, hover, and image-fallback states measured destination copy at a minimum of 4.76:1 on the sampled states. English and Khmer both exceeded 4.5:1 at every supported width. Axe scans reported no WCAG A/AA violations in the tested states.

## Screenshot inventory

The E2E responsive spec captures English and Khmer homepage screenshots at 375×812, 390×844, 768×1024, 1024×768, 1280×800, and 1440×900. Interaction specs capture mobile drawer, invalid date, mobile rail, destination selector, guest selector, resort cards, and owner invitation states. Phase 1.1 output is under `docs/design/screenshots/phase-1/`; Phase 1.2 evidence is identified by `*-12-*` filenames in that directory.

## Modified files

- `apps/web/src/app/features/home/home.component.html` and `.css`
- `apps/web/src/app/core/i18n/translations.en.ts` and `translations.km.ts`
- Shared photo, brand, category rail, resort card, footer, header, icon, and search bar components/styles
- E2E fixtures and accessibility, home, locale, search, and refinement specs
- `TODO.md`

## Remaining issues

The Phase 1.1 E2E run passed 48/48 and destination contrast sampling measured at least 4.76:1. Phase 1.2 subsequently identified and corrected the screenshot folder description. Current Phase 1.2 verification is documented in [phase-1.2-regression-fix-report.md](phase-1.2-regression-fix-report.md). Existing development dependency audit findings (13 moderate, 5 high) remain tracked separately under CHORE-002.

## Final readiness assessment

Visual changes are implemented and the full bilingual E2E suite passed on the immediately preceding build. Phase 1.1 is ready for visual review. The 12 required locale and viewport screenshots and additional interaction captures were regenerated in `screenshots/phase-1/`. No Phase 2 work is included.
