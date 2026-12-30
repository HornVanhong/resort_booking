# Phase 2A — Independent Professional UI/UX Visual Audit

> **Project:** Resort Booking Cambodia — Option 4 Hybrid (*Tonlé Editorial × Bayon Discovery*)
> **Scope Audited:** Phase 2A Static Search & Resort Listing (`/en/resorts`, `/km/resorts`)
> **Auditor Role:** Senior UI/UX Designer, Design System Architect, UX Researcher & Accessibility Specialist
> **Audit Date:** 2026-12-30
> **Mode:** Read-only on application source, backend, migrations, tests, traceability, task statuses, and existing screenshots
> **Score Progression:** Phase 1: `77 / 100` (`92.5 / 120`) · Phase 1.1: `76 / 100` (`91.5 / 120`) · Phase 1.2: `90 / 100` (`108.0 / 120`) · **Phase 2A: `75 / 100` (`90.0 / 120`)**
> **Final Recommendation:** **C. Major refinements required — do not approve Phase 2A yet.**

---

## 1. Executive Summary

Phase 2A builds a **technically disciplined, accessible, and accurately localized foundation**: all 120 bilingual Playwright checks, 8 unit tests, and axe WCAG 2.2 AA scans reportedly pass, sample data disclosures are honest, and the **reused Phase 1.2 resort cards, header, footer, category rail, and typography look cohesive and genuinely refined**.

However, **individual pixel inspection of all 36 fresh listing screenshots** reveals why automated tests cannot replace art-direction review:

1. **`P2A-UI-001` (Critical — Mobile Filter Drawer):** The sticky footer (`Reset filters` + `Show N stays`) floats `20px` above the drawer bottom edge due to `p-5` on the scrolling `<section>`, causing **scrolled checkboxes to visibly leak underneath the buttons** across all 4 English and Khmer drawer captures.
2. **`P2A-UI-002` (Major — Desktop Search Criteria Bar):** A 6-item grid inside `lg:grid-cols-5` strands **`Update search` on an orphaned second row**, while column 5 merges **two unlabeled numeric inputs under `"Children / Rooms"`** with no visible sub-label indicating which box is which.
3. **`P2A-UI-003` (Major — Desktop Filter Sidebar):** Oversized `26×26px` checkboxes inside `48px` rows combined with `max-height: calc(100vh - 124px); overflow: auto` **hide Nightly Price Range (USD), Amenities, the Pay-at-property note, and Reset filters** below an invisible inner scroll fold on `1024px`, `1280px`, and `1440px` viewports.
4. **`P2A-UI-004` (Major — Adjacent Duplicate Photography):** All 6 extended resorts reuse existing photos, placing **identical photographs side-by-side** when sorted by price ascending (`hills.jpg` twice, `cliff.jpg` twice) and on page 2.
5. **`P2A-UI-005` (Major — Mis-Captured Evidence Set):** Four state captures (`invalid-date-validation`, `search-criteria-editing` in both locales) actually show the **homepage** (with `promise.jpg` unrendered as a solid green block in the invalid-date captures), and `applied-filter-chips` captured the **loading skeleton** rather than settled filtered results.

None of these require starting over. A focused, surgical refinement pass (`P2A-UI-001` through `P2A-UI-009`) will bring Phase 2A right up to the **90+ / 100** standard established by Phase 1.2.

---

## 2. Live Inspection & Limitations

- **Dev server check:** `http://localhost:4200/en/resorts` and `http://127.0.0.1:4200/en/resorts` both returned **`HTTP/1.1 200 OK`**.
- **Limitation:** No interactive browser automation tool was invoked directly in this read-only audit session; therefore **all visual and state assessments below rely on individual inspection of the 36 fresh Playwright screenshots** plus read-only source review of `resort-list.component.ts/.html/.css`, `mock-marketplace.service.ts`, `translations.km.ts`, and `phase-2a-evidence.spec.ts`. No live click-through interaction testing or test reruns are claimed.
- **Comparison baselines reviewed:** `DESIGN_SYSTEM.md`, `UI_UX_DESIGN_SPECIFICATION.md`, `phase-1.2-final-visual-audit.md`, `PHASE_2_UI_UX_SPECIFICATION.md`, `PHASE_2_COMPONENT_SPECIFICATION.md`, `PHASE_2_CODEX_HANDOVER.md`, `SPEC-002-phase-2a-static-listing.md`, `PHASE_2A_IMPLEMENTATION_REPORT.md`, `PHASE_2A_REGRESSION_RESOLUTION_REPORT.md`, `PHASE_2A_EXECUTION_CHECKLIST.md`, `VERIFY-2026-12-30-phase-2a-implementation.md`, `screenshots/phase-2a/README.md`, and mockups (`search-and-listing.html`, `mobile-interactions.html`).

---

## 3. Complete Evidence Inventory (36 / 36 Listing Screenshots Inspected)

Every single file listed in [screenshots/phase-2a/README.md](../screenshots/phase-2a/README.md) was individually opened and inspected:

### A. Listing Viewport Set (12 / 12)

| # | Screenshot | Locale | Viewport | Observed Findings |
|---:|---|---:|---|---|
| 1 | `listing-en-375x812.png` | EN | `375×812` | Clean header & 1-col cards; **tall 4-line capsule disclosure**, **2-line wrapped `Filters (0)` pill**, merged `Children / Rooms` label, raw `‹`/`›` pagination glyphs. |
| 2 | `listing-en-390x844.png` | EN | `390×844` | Same observations as 375px; crisp imagery and zero overflow. |
| 3 | `listing-en-768x1024.png` | EN | `768×1024` | Crisp 2-col vertical card grid & aligned footers; `Children / Rooms` still unlabeled per box; `Update search` spans nicely beside it. |
| 4 | `listing-en-1024x768.png` | EN | `1024×768` | Card typography unclipped (Phase 1.2 fix holds!); **orphaned `Update search` row**, **merged `Children / Rooms`**, **sidebar hides half of Stay type + all Price/Amenities/Reset**. |
| 5 | `listing-en-1280x800.png` | EN | `1280×800` | Clean spacious 2-col grid; **same orphaned `Update search`**, **hidden Price/Amenities/Reset in sidebar**, oversized `26px` checkboxes. |
| 6 | `listing-en-1440x900.png` | EN | `1440×900` | Balanced margins; **same orphaned `Update search`**, **sidebar cuts off inside Stay type (`Pool Villa`/`Highlands`/Price/Amenities/Reset hidden)**. |
| 7 | `listing-km-375x812.png` | KM | `375×812` | Excellent Khmer rendering & zero clipped diacritics; tall 4-line capsule disclosure, merged `កុមារ / បន្ទប់`, repeated `"រីសតគំរូ"` heading/count. |
| 8 | `listing-km-390x844.png` | KM | `390×844` | Same crisp Khmer shaping; `តម្រង (0)` fits neatly on one line! |
| 9 | `listing-km-768x1024.png` | KM | `768×1024` | Clean balanced 2-col Khmer grid; merged `កុមារ / បន្ទប់`. |
| 10 | `listing-km-1024x768.png` | KM | `1024×768` | Crisp cards; **orphaned `កែព័ត៌មានស្វែងរក` row**, **sidebar cuts off inside Stay type (`ព្រៃភ្នំ`)**. |
| 11 | `listing-km-1280x800.png` | KM | `1280×800` | **Orphaned CTA row**, **sidebar cuts off inside Stay type**. |
| 12 | `listing-km-1440x900.png` | KM | `1440×900` | **Orphaned CTA row**, **sidebar cuts off inside Stay type (`សុខភាព`)**. |

### B. State Set (24 / 24)

| # | Screenshot | Locale | Viewport | Observed Findings |
|---:|---|---:|---|---|
| 13 | `listing-en-desktop-filters.png` | EN | `1280×800` | Identical to default 1280px; confirms inner-scroll cutoff hiding Price/Amenities/Reset. |
| 14 | `listing-km-desktop-filters.png` | KM | `1280×800` | Same sidebar cutoff in Khmer. |
| 15 | `listing-en-mobile-filter-drawer.png` | EN | `390×844` | **CRITICAL (`P2A-UI-001`):** sticky footer sits `20px` above bottom edge; **checkbox visibly leaks underneath buttons**. Raw tiny `×` close glyph. |
| 16 | `listing-km-mobile-filter-drawer.png` | KM | `390×844` | **CRITICAL (`P2A-UI-001`):** identical leak (`ខ្ពង់រាប` checkbox peeks right below buttons). Khmer labels themselves are crisp. |
| 17 | `listing-en-mobile-draft-filters.png` | EN | `390×844` | Draft checkbox & `Show 2 stays` live count update accurately; **same CRITICAL footer leak**. |
| 18 | `listing-km-mobile-draft-filters.png` | KM | `390×844` | `បង្ហាញ 2 រីសត` updates accurately; **same CRITICAL footer leak**. |
| 19 | `listing-en-applied-filter-chips.png` | EN | `390×844` | Shows chip `Koh Rong ×` + `Clear all`; **captured during loading skeleton (`6` skeletons for `2` stays)** + sticky header overlaps mid-page during fullPage scroll. |
| 20 | `listing-km-applied-filter-chips.png` | KM | `390×844` | Shows chip `កោះរ៉ុង ×` + `សម្អាតទាំងអស់`; **same skeleton-instead-of-results capture** + mid-page sticky header. |
| 21 | `listing-en-loading-skeletons.png` | EN | `390×844` | Clean card-height reservation, sharp unrounded grey bar ends inside skeleton. |
| 22 | `listing-km-loading-skeletons.png` | KM | `390×844` | Same clean reservation in Khmer. |
| 23 | `listing-en-sorted-price-ascending.png` | EN | `390×844` | Sort order accurate (`$115→$165`); **duplicate adjacent photos** (`hills.jpg` for Mondulkiri & Bokor; `cliff.jpg` for Kep Saltworks & Kep Cliffside). |
| 24 | `listing-km-sorted-price-ascending.png` | KM | `390×844` | Accurate sort; same duplicate adjacent photos. |
| 25 | `listing-en-pagination-page-2.png` | EN | `390×844` | Page `2` active pill crisp & `›` disabled; **page 2 reuses 100% existing photos (`hills.jpg` twice on same page)**. |
| 26 | `listing-km-pagination-page-2.png` | KM | `390×844` | Same clean pagination state & reused photos in Khmer. |
| 27 | `listing-en-empty-results.png` | EN | `390×844` | Clear chip `Minimum USD $9999 ×` + brass `Reset filters`; could add calm icon & centered flex vertical balance. |
| 28 | `listing-km-empty-results.png` | KM | `390×844` | Crisp Khmer empty state copy & spacing. |
| 29 | `listing-en-invalid-query-recovery.png` | EN | `390×844` | Honest recovery text renders; **low visual distinction** (`bg-cream-100` blends into cream canvas, no border or icon). |
| 30 | `listing-km-invalid-query-recovery.png` | KM | `390×844` | Clear Khmer copy; same subtle low-contrast card treatment. |
| 31 | `listing-en-keyboard-focus.png` | EN | `390×844` | Strong brass focus ring on `Filters (0)` (`#8a672e`); sticky header overlaps `Children / Rooms` mid-page in fullPage capture; `Filters (0)` wraps 2 lines. |
| 32 | `listing-km-keyboard-focus.png` | KM | `390×844` | Strong brass focus ring on `តម្រង (0)`; sticky header overlaps mid-page during fullPage capture. |
| 33 | `listing-en-invalid-date-validation.png` | EN | `390×844` | **Wrong page captured** — shows **homepage** (not `/en/resorts`) AND `promise.jpg` unrendered solid green box! |
| 34 | `listing-km-invalid-date-validation.png` | KM | `390×844` | **Wrong page captured** — shows **homepage** AND `promise.jpg` unrendered solid green box! |
| 35 | `listing-en-search-criteria-editing.png` | EN | `390×844` | **Wrong page captured** — shows **homepage** guests popover, not listing search editing! |
| 36 | `listing-km-search-criteria-editing.png` | KM | `390×844` | **Wrong page captured** — shows **homepage** guests popover, not listing search editing! |

---

## 4. Responsive & Component-Level Audit

- **Header & Navigation:** Identical to approved Phase 1.2 baseline — calm, balanced, crisp active `EN | ខ្មែរ` segmented tabs. Strong continuity.
- **Search Criteria Bar:** Structurally functional, **visibly unrefined on desktop**: orphaned `Update search` button sits on a lonely left-aligned row below `Destination`, and `Children / Rooms` merges two numeric fields without per-input sub-labels. Raw native `<input type="date">` displays `31/12/2026` rather than matching the homepage's localized `31 Dec 2026` / `31 ធ្នូ 2026`.
- **Desktop Filter Sidebar:** Clean white card surface, **major usability flaw**: `max-height: calc(100vh - 124px); overflow: auto` + `26×26px` checkboxes hides Price range, Amenities, Pay-at-property note, and Reset filters on standard laptops (`1280×800`, `1440×900`, `1024×768`).
- **Mobile Filter Drawer:** **Critical visual defect (`P2A-UI-001`)** where scrolling content leaks underneath the sticky bottom bar inside the container's `p-5` bottom padding. Close icon uses raw text `×` rather than `<rb-icon name="close">`. Draft counter logic (`Show 12 stays` → `Show 2 stays`) works nicely.
- **Resort Cards:** Reusing Phase 1.2's serene cards pays off massively — **zero text truncation at `1024px`–`1440px`**, crisp frosted heart icons, aligned footers, clean tabular USD prices. Note two gaps: (1) **duplicate photos** across the 6 extended stays hurt luxury authenticity, and (2) implementation renders a **2-column vertical card grid** rather than the horizontal comparison cards sketched in `search-and-listing.html` (acceptable design evolution — recommend updating the spec rather than forcing horizontal cards!).
- **Results Toolbar & Chips:** Crisp `12 sample stays` heading and clean removable pills. Mobile English `Filters (0)` wraps awkwardly onto 2 lines inside a pill; `Sort` label sits slightly cramped beside its select.
- **Pagination:** Clean centered circles, clear active `#1B3B2F` page pill, disabled bounds; replace raw `‹`/`›` glyphs with `<rb-icon name="left|right">` and standardize borders to `border-cream-200`.
- **Loading, Empty & Recovery States:** Skeletons reserve height accurately (no CLS), empty state is calm and clear, recovery message is honest — polish with rounded skeleton bars, icon + flex centering on empty state, distinct warning tint + border on recovery banner, and capping skeleton count when filtered.
- **Sample Data Transparency:** Outstanding compliance — sample info, illustrative USD prices, sample ratings, pay-at-property, and unchecked live availability are unmistakably disclosed without implying real bookings or verified reviews.

---

## 5. English & Khmer Localization Review

- **Visual Rendering (Independently Observed):** Excellent shaping across every viewport (`Noto Serif Khmer` + `Noto Sans Khmer`), zero clipped diacritics, zero italics/uppercase/letter-spacing violations, natural line-height, and clean numeric USD tabular formatting in both locales.
- **Layout Parity:** Khmer actually fits **`តម្រង (0)`** on a single line cleanly where English wraps `Filters (0)` onto two lines! Both share the same sidebar cutoff, orphaned CTA row, and drawer leak bugs.
- **Copy & Linguistic Polish (Flagged for Native Khmer Editor Review):**
  - `"រីសតគំរូ"` appears `4×` near the top of `/km/resorts` (breadcrumb + H1 + disclosure + results count).
  - `"កែព័ត៌មានស្វែងរក"` on the CTA button is longer than necessary; consider testing a crisper button label (e.g., `"ស្វែងរក"` or `"ធ្វើបច្ចុប្បន្នភាព"`).
  - Native-speaker review should verify phrasing of `"ការប្ដូរកាលបរិច្ឆេទមិនពិនិត្យបន្ទប់ទំនេរទេ"` and `"សម្អាតទាំងអស់"`.

---

## 6. Accessibility Observations

- **Distinguishing automated vs. visual evidence:** Per `VERIFY-2026-12-30-phase-2a-implementation.md`, Codex's axe WCAG 2/2.1/2.2 A/AA scans reported **0 violations** (including `color-contrast` and `target-size`). These scans were **not re-run** during this read-only audit.
- **Independently observed strengths:** Crisp high-contrast `#8a672e` focus ring (`listing-en-keyboard-focus.png`, `listing-km-keyboard-focus.png`), visible `aria-current="page"` pill, clear form labels, `44px+` touch targets visible on pills/pagination/buttons, honest sample copy.
- **Independently observed concerns:**
  - `Children / Rooms` shares **one visual label** over two separate inputs (screen readers have `aria-label`, but sighted users must guess which box is which!).
  - Oversized `26×26px` desktop checkboxes solve target-size visually awkwardly; keeping a `44px` clickable `<label>` wrapper with crisp `18×18px` checkbox preserves WCAG 2.2 AA target size with luxury elegance.
  - Drawer close button uses raw `×` text character rather than clean SVG icon.
  - Sticky drawer footer leaks scrolled checkboxes underneath, hurting visual clarity for low-vision/magnification users.
- *This review does not constitute formal WCAG 2.2 AA certification.*

---

## 7. Independent 12-Category Design Scorecard

Using the **exact Phase 1 / Phase 1.2 rubric** (12 × 10 = `120` raw, normalized `/ 100`):

| Category | P1 | P1.1 | P1.2 | **P2A (/10)** | Evidence-Based Rationale |
|---|---:|---:|---:|---:|---|
| 1. Brand identity | 8.0 | 8.5 | 9.0 | **8.0** | Strong Phase 1.2 header/footer/card continuity; diluted slightly by `"Sample resort collection"` H1, orphaned button, and unstyled native inputs. |
| 2. Visual aesthetics | 7.5 | 7.0 | 9.0 | **7.5** | Serene cards & palette; dragged down by adjacent duplicate photos, tall mobile capsule disclosure, `26px` checkboxes, and lonely CTA row. |
| 3. Layout composition | 7.5 | 6.5 | 9.0 | **7.0** | **Critical drawer footer leak**, orphaned desktop `Update search`, and hidden sidebar filters behind inner scroll fold. |
| 4. Typography | 8.0 | 8.0 | 9.0 | **8.0** | Zero card truncation (`1024–1440px`), crisp Khmer/EN pairing, tabular USD; minor hits on 2-line `Filters (0)` pill and `×`/`‹`/`›` text glyphs. |
| 5. Color consistency | 8.5 | 8.5 | 9.5 | **8.5** | Faithful forest/cream/brass/ink tokens; minor hits on faint recovery banner and un-tokenized pagination borders. |
| 6. Photography | 6.5 | 7.0 | 8.0 | **6.5** | Core 6 photos shine, **but all 6 extended resorts duplicate existing photos**, placing identical photos adjacent in `price-asc` and page 2. |
| 7. Component quality | 7.5 | 7.5 | 9.0 | **6.5** | Drawer sticky-footer leak, merged unlabeled `Children / Rooms` box, trapped sidebar scroll, raw text icons. |
| 8. User experience | 7.5 | 8.0 | 9.0 | **7.0** | Solid filtering, URL sync, draft count preview; hurt by hidden desktop Price/Amenities/Reset, unlabeled dual inputs, and lonely `Update search`. |
| 9. Mobile responsiveness | 7.0 | 6.5 | 9.0 | **7.0** | Zero overflow and crisp stacks; hurt by **drawer footer leak**, 2-line `Filters (0)` pill, and 4-line capsule disclosure. |
| 10. Khmer localization | 8.5 | 9.0 | 9.5 | **8.5** | Crisp shaping, zero clipped diacritics, full parity; minor `"រីសតគំរូ"` repetition and wordy CTA button (native check recommended). |
| 11. Accessibility | 8.5 | 8.0 | 9.0 | **8.0** | Strong focus rings & reported 0 axe violations; visual ambiguity on `Children / Rooms` and leaking drawer footer checkboxes. |
| 12. Overall design quality | 7.5 | 7.0 | 9.0 | **7.5** | Solid functional base reusing Phase 1.2 luxury cards — one targeted polish pass away from `90+ / 100`. |
| **Raw Total (/120)** | `92.5` | `91.5` | `108.0` | **`90.0`** | — |
| **Normalized (/100)** | **`77 / 100`** | **`76 / 100`** | **`90 / 100`** | **`75 / 100`** | — |

---

## 8. Prioritized Findings (`P2A-UI-001` onward)

*(Existing Phase 1.2 backlog items `MIN-01`–`MIN-05` are tracked separately and not repeated as new Phase 2A bugs.)*

| ID | Severity | Component | Screenshots | Locale / Viewport | Problem, Spec Ref & Acceptance Criteria |
|---|---|---|---|---|---|
| **P2A-UI-001** | **Critical** | Mobile filter drawer | `listing-*-mobile-filter-drawer.png`, `listing-*-mobile-draft-filters.png` | EN & KM · `390×844` | **Problem:** `<section data-filter-dialog>` has `p-5 overflow-y-auto`, so `sticky bottom-0` action bar stops `20px` above bottom edge, visibly leaking scrolled checkboxes underneath buttons. Close icon uses raw `×`. **Spec:** `PHASE_2_UI_UX_SPECIFICATION.md` §4 & `mobile-interactions.html`. **Fix:** Flex-column drawer (`overflow-hidden p-0`) with fixed header (`border-b` + `<rb-icon name="close">`), `flex-1 overflow-y-auto` body, and `shrink-0` footer (`border-t bg-cream pb-[max(16px,env(safe-area-inset-bottom))]`). **AC:** Zero content ever appears below/behind footer buttons while scrolling at `375px`/`390px`/`768px`. |
| **P2A-UI-002** | **Major** | Search criteria bar | `listing-*-1024x768.png`, `1280x800`, `1440x900` (all widths for dual label) | EN & KM · `375–1440px` | **Problem:** 6 children in `lg:grid-cols-5` strands `Update search` on an orphaned 2nd row; `Children / Rooms` shares one label over two numeric boxes. **Spec:** `PHASE_2_UI_UX_SPECIFICATION.md` §4. **Fix:** Single-row desktop grid (`lg:grid-cols-[1.35fr_1fr_1fr_0.65fr_0.65fr_0.65fr_auto] gap-3 items-end`) with separate visible `Adults`, `Children`, `Rooms` labels and right-aligned button. **AC:** All 6 fields + button align on 1 horizontal baseline at `≥ 1024px` (check `1024px` EN & KM); every numeric field has its own visible label at all widths. |
| **P2A-UI-003** | **Major** | Desktop filter sidebar | `listing-*-desktop-filters.png`, `1024–1440px` | EN & KM · `≥ 1024px` | **Problem:** `max-height: calc(100vh - 124px); overflow: auto` + oversized `26px` checkboxes hide Price range, Amenities, Pay-at-property note, and Reset below inner scroll fold. **Spec:** `search-and-listing.html` & `PHASE_2_COMPONENT_SPECIFICATION.md` §2.2. **Fix:** Remove forced inner `max-height`/`overflow` on desktop sidebar (let sticky card or natural page flow reveal groups cleanly), tighten checkboxes to `18×18px` inside `min-h-[44px]` full-row `<label>` targets (still WCAG 2.2 AA!), add `border-b border-cream-200` dividers, and place `Filters` + `Reset all` link in the sidebar header. **AC:** Destination, Stay type, Price range, Amenities, and Reset are immediately scannable without trapped inner clipping. |
| **P2A-UI-004** | **Major** | Listing mock catalog photography | `listing-*-sorted-price-ascending.png`, `listing-*-pagination-page-2.png` | EN & KM · all widths | **Problem:** Extended 6 stays reuse existing photos, placing identical photos adjacent on `price-asc` (`hills.jpg` ×2, `cliff.jpg` ×2) and page 2 (`hills.jpg` ×2). **Note:** Permitted under `SPEC-002`, so this is an art-direction quality issue, not a spec violation. **Fix:** Source 6 distinct licensed Unsplash resort photos (record in `CREDITS.md`). **AC:** All 12 sample resorts display unique photography with cohesive warm tropical grading. |
| **P2A-UI-005** | **Major** | Evidence screenshot spec | `listing-*-invalid-date-validation.png`, `listing-*-search-criteria-editing.png`, `listing-*-applied-filter-chips.png` | EN & KM · `390×844` | **Problem:** `invalid-date-validation` & `search-criteria-editing` captured the **homepage** (with `promise.jpg` unrendered green box); `applied-filter-chips` captured the **loading skeleton**. **Fix:** Point `phase-2a-evidence.spec.ts` to `/resorts` listing controls, wait for loading skeleton dismissal before capturing chips, and wait for decoded images before fullPage capture. **AC:** Every filename in `phase-2a/` accurately depicts its named listing state. |
| **P2A-UI-006** | **Minor** | Mobile results toolbar | `listing-en-375x812.png`, `listing-en-390x844.png`, `listing-en-keyboard-focus.png` | EN · `375px`, `390px` | **Problem:** `Filters (0)` wraps onto 2 lines (`Filters / (0)`) inside dark pill next to cramped `Sort` label. **Fix:** Add `whitespace-nowrap shrink-0` to `#open-filters` and give toolbar `gap-2.5 flex-wrap`. **AC:** `Filters (N)` stays on one clean line at `375px` & `390px`. |
| **P2A-UI-007** | **Minor** | Page heading & mobile disclosure | `listing-*-375x812.png`, `listing-*-1440x900.png` | EN & KM · all widths | **Problem:** Multi-line disclosure uses `rounded-full` creating tall awkward capsule corners on mobile; `"Sample resort collection"` / `"រីសតគំរូ"` reads utilitarian and repeats `"រីសតគំរូ"` 4× in Khmer. **Fix:** Use `rounded-card sm:rounded-full` on multi-line disclosure bar; refine heading copy while keeping sample status unmistakable. **AC:** Balanced disclosure geometry on `375px` and reduced repetition in Khmer. |
| **P2A-UI-008** | **Minor** | Empty, recovery & skeleton polish | `listing-*-empty-results.png`, `listing-*-invalid-query-recovery.png`, `listing-*-loading-skeletons.png` | EN & KM · all widths | **Problem:** Recovery notice (`bg-cream-100`) blends into canvas with no border/icon; empty state lacks calm icon & vertical centering; skeleton bars lack `rounded` corners and show 6 cards for 2 filtered stays. **Fix:** Warning-tinted bordered recovery banner with icon; centered empty state with stroke icon; rounded skeleton bars matching expected count (`Math.min(6, sorted().length)`). **AC:** All three states feel unmistakably polished and distinct. |
| **P2A-UI-009** | **Minor** | Pagination icons & borders + spec sync | `listing-*-pagination-page-2.png`, `listing-*-1440x900.png` | EN & KM · all widths | **Problem:** Pagination uses raw `‹`/`›` text glyphs and default border color. **Fix:** Swap in `<rb-icon name="left|right">` and `border-cream-200 hover:border-border-strong`. Note: keeping the clean 2-col desktop vertical card grid is recommended — update `PHASE_2_UI_UX_SPECIFICATION.md` accordingly if approved. **AC:** Consistent stroke icons & border tokens. |
| **P2A-UI-010** | **Optional** | Native date format & Khmer copy review | `listing-*-1440x900.png` | EN & KM | Raw `<input type="date">` displays `31/12/2026` instead of localized month text; flag `"កែព័ត៌មានស្វែងរក"` & repeated `"រីសតគំរូ"` for native Khmer editor review. |

---

## 9. Refinement Mockups

Targeted **Before vs. After** visual comparisons for `P2A-UI-001`, `P2A-UI-002`, `P2A-UI-003`, `P2A-UI-006`, `P2A-UI-007`, and `P2A-UI-008` are saved at:

- [../mockups/phase-2/refinements/phase-2a-refinements.html](../mockups/phase-2/refinements/phase-2a-refinements.html)

---

## 10. Final Recommendation

# **C. Major refinements required — do not approve Phase 2A yet.**

- Independent score is **`75 / 100`** (`90.0 / 120`), below the `90 / 100` approval target established by Phase 1.2.
- **`P2A-UI-001` (Critical)**, **`P2A-UI-002`–`P2A-UI-005` (Major)**, and recommended minor polish items are cleanly documented in [PHASE_2A_REFINEMENT_HANDOVER.md](PHASE_2A_REFINEMENT_HANDOVER.md).
- **Do NOT start Phase 2B or Phase 2C.** Once Codex completes the targeted Phase 2A refinement pass and captures accurate fresh screenshots under `docs/design/screenshots/phase-2a-refined/`, re-audit visually to unlock Phase 2A approval.
