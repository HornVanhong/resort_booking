# Phase 2A — Refinement Handover (for Codex)

> **Source Audit:** [PHASE_2A_VISUAL_AUDIT.md](PHASE_2A_VISUAL_AUDIT.md) (Score: **`75 / 100`** · Verdict: **C. Major refinements required**)
> **Visual Reference:** [../mockups/phase-2/refinements/phase-2a-refinements.html](../mockups/phase-2/refinements/phase-2a-refinements.html)
> **Scope:** Targeted visual/UX fixes for **Phase 2A static listing only** (`/:locale/resorts`)
> **Status:** Ready for Codex once Product Owner authorizes the refinement task

---

## 1. Strict Guardrails

- Do **NOT** redesign the approved Phase 1.2 homepage.
- Do **NOT** modify `apps/api/`, Flyway migrations, requirement approval statuses, or hook scripts.
- Do **NOT** start Phase 2B (Resort Details) or Phase 2C (Booking Flow).
- Preserve all passing functional contracts (`SPEC-002`, `FR-018`, `FR-019`, `NFR-008`, `TC-027`–`TC-045`) and **zero axe WCAG 2.2 AA violations**.
- Keep existing `docs/design/screenshots/phase-2a/` untouched; save fresh re-audit screenshots in an isolated folder: **`docs/design/screenshots/phase-2a-refined/`**.
- Claim a refinement task in `TODO.md` before modifying `apps/web/`.

---

## 2. Prioritized Refinement Tasks

### Required Fixes (Block Approval Until Resolved)

#### 1. Fix Mobile Filter Drawer Sticky Footer Leak (`P2A-UI-001` — Critical)
**Files:** `apps/web/src/app/features/resorts/resort-list.component.html`, `.css`
- Convert `<section data-filter-dialog>` to a 3-zone flex column **without container padding around the scrollport**:
  - `flex flex-col p-0 overflow-hidden bg-cream h-full w-full max-w-md`
  - **Header (`shrink-0 flex items-center justify-between px-5 py-4 border-b border-cream-200`):** `<h2>` + `<button class="round" [attr.aria-label]="t('close')"><rb-icon name="close" [size]="20" /></button>` (replace raw `×` text).
  - **Scroll body (`flex-1 overflow-y-auto px-5 py-4`):** `<ng-container *ngTemplateOutlet="filterPanel; context:{ draftMode:true }" />` (drop `pb-24` spacer if no longer needed).
  - **Fixed footer (`shrink-0 border-t border-cream-200 bg-cream px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))] flex flex-wrap items-center justify-between gap-3`):** live count preview + `Reset filters` + `Show N stays` buttons (`whitespace-nowrap`).
- **AC:** Scrolling to the bottom reveals every checkbox clearly; **zero checkbox pixels ever appear underneath or below the footer buttons** at `375×812`, `390×844`, and `768×1024` in EN & KM. Focus trap, `Escape`, backdrop click, and trigger focus restore continue passing.

#### 2. Single-Row Desktop Search Criteria Bar & Separate Labels (`P2A-UI-002` — Major)
**Files:** `apps/web/src/app/features/resorts/resort-list.component.html`, `.css`
- Replace `lg:grid-cols-5` (which forces 6 items onto 2 rows) with a clean single-row desktop grid:
  ```html
  <div class="grid sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_0.65fr_0.65fr_0.65fr_auto] gap-3 items-end">
  ```
- Split merged `Children / Rooms` into **two distinct `<label class="criteria">` fields** so `Adults`, `Children`, and `Rooms` each have their own visible label at every width (`375px`–`1440px`). On mobile (`< 640px`), use a 3-column compact sub-row for `Adults` / `Children` / `Rooms` or crisp 2-col pairing.
- Wrap the criteria bar in a subtle clean card or hairline surface matching Phase 1.2 tokens.
- **AC:** Zero orphaned second row on `1024px`, `1280px`, and `1440px` in both EN & KM (verify Khmer `applySearch` text fits cleanly without overflow).

#### 3. Fix Desktop Filter Sidebar Visibility & Checkbox Scale (`P2A-UI-003` — Major)
**Files:** `apps/web/src/app/features/resorts/resort-list.component.html`, `.css`
- Remove the cramped `max-height: calc(100vh - 124px); overflow: auto` trap on `.filter-sidebar` (use natural height sticky `top-[96px]` only if shorter than viewport, or non-clipped natural flow so users see **Destination, Stay type, Price range USD, Amenities, Pay-at-property note, and Reset** effortlessly!).
- Refine `.filter-option` checkboxes from `26×26px` to crisp `18×18px` (`accent-forest-800 rounded-[4px]`) **while keeping the clickable `<label class="filter-option">` at `min-h-[44px]`** on mobile (and compact `min-h-[36px]` on desktop `lg:` if axe target-size permits — verify with axe `target-size`!).
- Add `border-b border-cream-200 pb-4` separators between fieldsets and place `Filters` heading + underlined `Reset all` link in the **sidebar header**.
- **AC:** On `1280×800` / `1440×900`, the sidebar reads cleanly like a luxury hospitality filter panel with clear grouping and zero truncated/hidden fieldsets; axe `target-size` passes 0 violations.

#### 4. Distinct Licensed Photos for the 6 Extended Sample Resorts (`P2A-UI-004` — Major)
**Files:** `apps/web/src/assets/images/`, `CREDITS.md`, `mock-marketplace.service.ts`
- Add 6 distinct licensed tropical resort photos (matching warm Option 4 grading) for `bokor-mist`, `heritage-palm`, `lazy-beach`, `mondulkiri-pine`, `kep-saltworks`, and `long-set-cove`. Document attributions in `CREDITS.md`.
- **AC:** Zero duplicate resort photos across all 12 sample stays, including `price-asc` sort and pagination page 2.

#### 5. Fix Evidence Capture Script (`P2A-UI-005` — Major)
**Files:** `apps/web/e2e/phase-2a-evidence.spec.ts`
- Capture `invalid-date-validation` and `search-criteria-editing` **on `/:locale/resorts`** (testing the listing search criteria bar itself!).
- Wait for skeleton dismissal (`await expect(page.locator('.listing-grid article')).toHaveCount(...)`) before capturing `applied-filter-chips`.
- Capture `loading-skeletons` cleanly without overlapping sticky header artifacts (`animations: 'disabled'`, scroll to top before `fullPage`).
- Save new captures into **`docs/design/screenshots/phase-2a-refined/`** (preserving `phase-2a/` untouched per `MIN-05`).
- **AC:** Every screenshot file depicts its exact named listing state with all visible images decoded.

---

### Recommended Minor Polish (Include in Same Pass)

- **`P2A-UI-006`:** Add `whitespace-nowrap shrink-0` to `#open-filters` so English `Filters (0)` stays on **one clean line** at `375px` & `390px`.
- **`P2A-UI-007`:** Change multi-line sample disclosure pill from `rounded-full` to `rounded-card sm:rounded-full` so mobile wraps gracefully; tighten repeated `"រីសតគំរូ"` phrasing and note copy for native Khmer editor review.
- **`P2A-UI-008`:** Add calm warning-tinted border + `<rb-icon name="info">` on `listingRecovery` banner; add centered icon + `flex flex-col items-center justify-center` on empty state; add `rounded-[6px]` corners on skeleton text bars and cap skeleton count to `Math.min(6, Math.max(1, sorted().length))`.
- **`P2A-UI-009`:** Replace raw `‹`/`›` glyphs in pagination with `<rb-icon name="left|right">` and standardize button border to `border-cream-200 hover:border-border-strong`.

---

## 3. Verification & Re-Audit Evidence Required

```sh
cd apps/web
npm run build
npm run test
npx tsc -p tsconfig.app.json --noEmit
AXE_PATH="$(node -p "require.resolve('axe-core/axe.min.js')")" PW_CHANNEL=chrome npm run e2e -- --reporter=list
```
From repo root:
```sh
python3 .claude/hooks/trace_check.py
python3 -m unittest discover -s .claude/hooks -p 'test_*.py'
python3 -m unittest discover -s .codex/hooks -p 'test_*.py'
```

### Required Screenshots in `docs/design/screenshots/phase-2a-refined/`
- All **12** viewport captures (`375`, `390`, `768`, `1024`, `1280`, `1440` × `en`/`km`)
- All **24** state captures accurately depicting **listing-page** states (desktop filters, mobile drawer scrolled top & scrolled bottom, draft filters, settled applied chips, skeletons, `price-asc` sort, page 2, empty state, invalid query recovery, keyboard focus, listing invalid date validation, listing search criteria editing)

### Regression Prevention Checks
- Phase 1.2 homepage (`en`/`km`) stays completely unchanged and passes `TC-001`–`TC-026` + `REG-01`–`REG-04`.
- All `TC-027`–`TC-045` remain green with 0 axe violations.
- No Phase 2B/2C features or detail links added prematurely.
