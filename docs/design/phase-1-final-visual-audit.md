# Phase 1.1 — Final Independent Visual Audit

> **Project:** Resort Booking Cambodia — Option 4 Hybrid (*Tonlé Editorial × Bayon Discovery*)  
> **Auditor Role:** Senior UI/UX Designer & Art Director (read-only on source code)  
> **Audit Date:** 2026-12-29  
> **Sources Reviewed:** [phase-1-refinement-report.md](phase-1-refinement-report.md), [PHASE_1_UI_REVIEW.md](PHASE_1_UI_REVIEW.md), [PHASE_1_UI_REFINEMENT_HANDOVER.md](PHASE_1_UI_REFINEMENT_HANDOVER.md), all **26 screenshots** in `docs/design/screenshots/phase-1/`, plus read-only inspection of `home.component.html`, `home.component.css`, `rb-category-rail.component.ts`, and `rb-photo.component.ts` to verify root causes.  
> **Previous Score (Phase 1):** `77 / 100` (`92.5 / 120`)  
> **Current Score (Phase 1.1):** **`76 / 100`** (`91.5 / 120`, **−1 pt**)  
> **Final Recommendation:** **Changes required**  
> **May Phase 2 Begin?** **No — hold Phase 2 until the 1 Critical + 2 Major regressions below are fixed and visually verified.**

---

## 1. Executive Verdict

Despite **48/48 passing Playwright E2E checks**, independent pixel-level inspection of all 26 updated captures reveals that **Phase 1.1 fixed most previous issues brilliantly, but introduced two significant visual regressions** (one **Critical** broken layout at `768px` tablet and one **Major** aesthetic regression on all six destination cards), plus **two polish regressions** at `1024px` and scroll-end of the category rail.

### What Genuinely Reached Launch Quality
- **Owner invitation banner** (`en-owner.png`, `km-owner.png`) is now a showpiece — balanced 2-column dark forest layout, crisp supporting copy, gorgeous courtyard photo, warm brass CTA.
- **Khmer cards & localization** (`km-cards.png`, `km-drawer.png`, `km-invalid-date.png`, `km-home-1440.png`) are standout-quality — crisp `"កម្ពុជា"` sub-label, stronger eyebrows, generous line heights, zero clipping, natural spacing.
- **Resort card serenity & frosted hearts** (`en-home-1440.png`, `km-cards.png`) look dramatically cleaner without the 6× repeated opaque `"Pay at property"` pills.
- **Search validation & mobile drawer** (`en-invalid-date.png`, `km-invalid-date.png`, `en-drawer.png`, `km-drawer.png`) look genuinely finished: highlighted red date rings, tinted alert pill, balanced drawer footer with locale chip + pay-at-property line.
- **Desktop hero scrim** (`en-home-1440.png`, `en-home-1280.png`) reveals far more water, sunlight, and foliage, and removing the misleading `01 / 04` counter was the right call.
- **Footer metadata & active locale chip** look calm, trustworthy, and unmistakably non-button.

### Why It Cannot Be Approved Yet
1. **Critical (`REG-01`) — Broken `768px` Tablet Layout:** In **both** `en-home-768.png` and `km-home-768.png`, `promise.jpg` expands horizontally past its `1fr` grid track and **physically covers half of the `"Stay a little longer"` text and 4 pillars**.
2. **Major (`REG-02`) — Boxy Dark Stickers on All 6 Destination Cards:** A tight rounded rectangle pseudo-element (`.place > div::before`) draws a sharp dark-green box behind every caption across all viewports (`en-home-1440.png` through `375px`, EN & KM), cutting awkwardly across `Koh Rong`, `Kampot`, `Siem Reap`, `Kep`, `Koh Rong Samloem`, and `Mondulkiri`.
3. **Major (`REG-03`) — Mid-Word Truncation on `1024px` English Resort Cards:** `en-cards.png` and `en-home-1024.png` chop property names and amenities mid-word (`"Song Saa Sanctuary Vi..."`, `"Angkor Courtyard Ho..."`, `"Cardamom Canopy L..."`, `"Breakf..."`).
4. **Minor (`REG-04`) — Static Category Rail Fade Mask Covers `Highlands` Focus Ring:** `en-rail.png` and `km-rail.png` show the right-edge gradient still active at scroll-end, washing out the final character and right side of the brass focus outline.

---

## 2. Previous vs. Current Design Score Comparison

| Category | Phase 1 (/10) | Phase 1.1 (/10) | Δ | Audit Justification |
|---|---:|---:|---:|---|
| Brand identity | 8.0 | **8.5** | +0.5 | Editorial owner banner, clean resort photos, active locale chip, quiet footer metadata strongly reinforced Option 4 identity. |
| Visual aesthetics | 7.5 | **7.0** | −0.5 | Hero, owner banner & desktop cards improved significantly, **offset by boxy dark rectangular caption patches** stamped across all 6 destination cards. |
| Layout and composition | 7.5 | **6.5** | −1.0 | **Critical `768px` `#promise` overlap** breaks the tablet layout in both EN and KM, overshadowing improved mobile fold & 2-col owner card. |
| Typography | 8.0 | **8.0** | 0.0 | Stronger Khmer micro-labels & eyebrows + crisp tabular USD; offset by mid-word title/amenity truncation (`Vi...`, `Ho...`, `L...`) at `1024px` EN. |
| Color consistency | 8.5 | **8.5** | 0.0 | Disciplined forest/cream/brass/ink tokens, frosted glass hearts, cohesive tinted error pill. |
| Photography | 6.5 | **7.0** | +0.5 | Lighter desktop hero scrim + warm courtyard owner photo + clean resort cards; dim `kampot`/`samloem` and dark stairs on mobile hero crop remain. |
| Component quality | 7.5 | **7.5** | 0.0 | Drawer, validation, chevron, owner card, frosted hearts are major wins; static rail fade & `1024px` truncation prevent higher score. |
| User experience | 7.5 | **8.0** | +0.5 | Removed fake `01 / 04` counter, added destination chevron, highlighted invalid date inputs, tighter mobile fold. |
| Mobile responsiveness | 7.0 | **6.5** | −0.5 | Phone widths (`375px`/`390px`) improved, **but `768px` tablet is visibly broken** (`#promise` overlap) and `rail` end-state fades focused item. |
| Khmer localization | 8.5 | **9.0** | +0.5 | Exceptional execution — `km-cards.png`, `km-owner.png`, `km-drawer.png`, `km-invalid-date.png`, and `km-home-1440.png` read cleanly and spaciously. |
| Accessibility | 8.5 | **8.0** | −0.5 | Zero axe violations, strong contrast & invalid-date rings; minor deduction for `768px` obscured text and faded focus outline in `en-rail.png`/`km-rail.png`. |
| Overall design quality | 7.5 | **7.0** | −0.5 | Multiple sections hit true launch quality, **held back by 1 critical tablet regression and 1 major destination-card regression**. |
| **Total Raw** | `92.5 / 120` | **`91.5 / 120`** | **−1.0** | — |
| **Score / 100** | **`77 / 100`** | **`76 / 100`** | **−1** | **Targeted fixes will immediately unlock ~90 / 100.** |

---

## 3. Evidence-Based Verification of Previous Refinements (`R-01`–`R-12`)

| Task | Status | Evidence from Screenshots |
|---|---|---|
| **R-01** Hero lighting, mobile crop, caption | **Partially Resolved** | Desktop scrim looks noticeably richer (`en-home-1440.png`, `km-home-1440.png`). `01 / 04` removed cleanly. However, `hero-mobile.jpg` still frames shadowed stairs prominently at bottom (`en-home-375.png`), and the desktop caption sits inside a slightly heavy dark pill (`bg-forest-900/70 rounded-pill`). |
| **R-02** Destination scrims, heights, hover | **Regressed** | `.compact` height bumped (`240px`) and hover zoom wired, **but** `.place > div::before` added a sharp-edged dark rectangle sticker behind every caption across all 6 cards and all viewports (`en-home-1440.png` → `375px`). Dim `kampot`/`samloem` photos unchanged (acceptable, minor). |
| **R-03** Resort card serenity, frosted heart, `1024px` | **Partially Resolved** | Removing 6× `"Pay at property"` pills + frosted glass heart + hover zoom are huge wins (`km-cards.png` looks gorgeous!). **Regressed** on `1024px` EN (`en-cards.png`): `line-clamp-1` mutilates titles (`Vi...`, `Ho...`, `L...`) and amenities (`Breakf...`). |
| **R-04** Editorial owner invitation banner | **Resolved (Excellent)** | `en-owner.png`, `km-owner.png`, `en-home-768.png`, `en-home-375.png` — balanced, warm, luxury-grade. |
| **R-05** Category rail mobile fade cue | **Partially Resolved** | Fade looks great at initial scroll (`en-home-375.png`, `km-home-375.png`), **but stays on permanently** when scrolled to `Highlands` / `ខ្ពង់រាប` (`en-rail.png`, `km-rail.png`), washing out the last letter and right focus ring edge. |
| **R-06** Mobile above-the-fold rhythm | **Resolved** | `en-home-375.png` / `390.png` and `km-home-375.png` / `390.png` are noticeably tighter — category rail now peeks right at the bottom edge of `390×844`! |
| **R-07** Khmer micro-sizing & invalid date highlight | **Resolved (Excellent)** | `"កម្ពុជា"` sub-label & Khmer eyebrows are crisp (`km-home-1440.png`, `km-home-375.png`). Invalid date triggers show clear red borders + soft tinted alert pill (`en-invalid-date.png`, `km-invalid-date.png`). |
| **R-08** Footer pills & active locale chip | **Resolved (Excellent)** | Footer shows quiet inline `$ USD pricing · ✓ Pay at property` metadata. Active `EN` / `ខ្មែរ` chip reads instantly in header, drawer, and footer. |
| **R-09** Destination dropdown chevron | **Resolved** | Clean chevron in `en-home-1440.png`, `en-destination.png`, `km-destination.png`; native dropdown aligns cleanly. |
| **R-10** Promise photo aspect ratio at `768px` | **Regressed (Critical)** | Combining `md:aspect-[4/5]` + `self-stretch` inside `grid-cols-2` forced the image container wider than its `1fr` column at `768px`, overlapping right on top of the heading and 4 pillars (`en-home-768.png`, `km-home-768.png`). |
| **R-11** Mobile drawer balance | **Resolved (Excellent)** | `en-drawer.png` and `km-drawer.png` look polished, calm, and balanced with bottom locale switcher + trust line. |
| **R-12** Sample disclosure pill | **Resolved (Excellent)** | Subtle pill with info icon + folded `"Pay at property"` reads honestly and intentionally (`en-home-1440.png`, `km-home-1440.png`). |

### Documentation Note
- [phase-1-refinement-report.md](phase-1-refinement-report.md) says *"Original screenshots remain under `screenshots/phase-1/` as baseline evidence... prior generated pass is available under `screenshots/phase-1-refined/`"* — in reality, `screenshots/phase-1/` contains the **26 refined Phase 1.1 captures** (and the report's "Remaining issues" paragraph contradicts itself by saying a final contrast rerun is needed, then immediately saying it passed 48/48). Clean this up on the next verification report.

---

## 4. Remaining Issues (Actionable Fix List)

### Critical

#### `REG-01` · `#promise` Photo Overlaps Right Text Column at `768px` Tablet
- **Screenshots:** `en-home-768.png`, `km-home-768.png`
- **Root Cause (`home.component.html:82`):** `md:aspect-[4/5]` + `self-stretch` inside `grid md:grid-cols-2`. Because the right text column is taller than `colWidth × 1.25`, `self-stretch` increases the photo div's height, and CSS `aspect-[4/5]` expands its **width** beyond `1fr`, spilling right over `"Stay a little longer"` and the pillars.
- **Fix:** Replace line 82 classes with:
  ```html
  <div class="relative w-full overflow-hidden aspect-[4/3] md:aspect-[4/5] md:self-center lg:aspect-auto lg:self-stretch lg:min-h-[520px] rounded-card">
  ```
- **Acceptance Criteria:** At `768×1024`, `promise.jpg` stays strictly inside its left column with full `gap-8` clearance before the right text column in both `en` and `km`.

---

### Major

#### `REG-02` · Hard-Edged Dark Rectangular Box Behind Destination Card Captions
- **Screenshots:** All 12 homepage screenshots (`en-home-1440.png` → `375px`, `km-home-1440.png` → `375px`)
- **Root Cause (`home.component.css:121-128`):** `.place > div::before` draws a tight `rounded-[12px]` semi-opaque dark box (`inset: -32px`) around the text block on top of `.place::before`.
- **Fix:** **Delete `.place > div::before` completely** and rely on **one seamless full-width bottom scrim** on `.place::before`:
  ```css
  .place::before {
    background: linear-gradient(
      0deg,
      rgba(9, 29, 22, 0.88) 0%,
      rgba(9, 29, 22, 0.72) 40%,
      rgba(9, 29, 22, 0.22) 68%,
      transparent 90%
    );
  }
  ```
  Re-run pixel-sampling contrast to verify ≥ `4.5:1` across all 6 cards, both locales, and all 6 viewports — increase opacity slightly along the full width only (never add an inner rectangular patch).
- **Acceptance Criteria:** Smooth edge-to-edge bottom gradient on every destination card with zero visible rectangular box corners cutting across the photo; text contrast ≥ `4.5:1`.

#### `REG-03` · Truncated Resort Titles & Amenities on `1024px` English Cards
- **Screenshots:** `en-cards.png`, `en-home-1024.png`
- **Problem:** `Song Saa Sanctuary Vi...`, `Angkor Courtyard Ho...`, `Cardamom Canopy L...`, and `Private pool · Spa · Breakf...` hurt luxury polish.
- **Fix:** In `rb-resort-card.component.ts`:
  - Replace `line-clamp-1` with natural wrapping (`line-clamp-2 min-h-[2.6rem]` or rely on `flex-1` + `mt-auto` footer — Khmer stays unclipped!).
  - Use compact horizontal padding at `lg:` (`p-4 xl:p-5`) and allow amenities to wrap nicely (`line-clamp-2` or keep concise 2-item amenities) — **or** use `grid sm:grid-cols-2 xl:grid-cols-3` if 3-column `1024px` remains tight.
- **Acceptance Criteria:** Zero mid-word truncated resort names or amenities on `1024px`, `1280px`, and `1440px` in both `en` and `km`, with aligned card bottom baselines per row.

---

### Minor

#### `REG-04` · Category Rail Fade Mask Overlaps Final Item & Focus Ring at Scroll End
- **Screenshots:** `en-rail.png`, `km-rail.png`
- **Root Cause (`rb-category-rail.component.ts:21`):** Static right-edge cream fade div stays visible even when scrolled all the way to `Highlands` / `ខ្ពង់រាប`.
- **Fix:** Track `canScrollRight` signal updated on `(scroll)` and `ResizeObserver` (`scrollLeft + clientWidth < scrollWidth - 2`); render the fade only when `canScrollRight()` is `true`. Add `pr-4` instead of forced `pr-10` when not overflowing.
- **Acceptance Criteria:** Fade cue appears when items are hidden to the right, and disappears completely at scroll-end so `Highlands` / `ខ្ពង់រាប` and its brass focus ring render crisp and unobstructed.

#### `REM-05` · Remaining Low-Priority Polish (Optional)
- **Hero mobile crop (`en-home-375.png`):** `hero-mobile.jpg` still shows dark stairs in the lower half; consider cropping slightly higher or swapping to a pool-forward portrait photo when sourcing final production assets.
- **Desktop hero caption (`en-home-1440.png`):** Subtle borderless text with faint floor scrim looks more editorial than the current pill (`bg-forest-900/70 rounded-pill`).
- **Dim destination photos:** `kampot.jpg` and `samloem.jpg` remain noticeably cooler/darker than `rong.jpg` and `angkor.jpg` — worth upgrading before final launch.
- **`en-guests.png` / `km-guests.png`:** Stepper popup aligns cleanly, though it overlaps the `"Explore all destinations"` link slightly on desktop (normal popover behavior, looks clean). Notice in `km-guests.png` Khmer label `"មនុស្សពេញវ័យ"` renders crisply with generous button height!
- **Documentation & Hygiene:** Reconcile `phase-1-refinement-report.md` remaining-issues contradiction and folder description; track existing dev dependency audit items under `CHORE-002`.

---

## 5. Final Recommendation & Phase 2 Gate

### Recommendation: **Changes required**
### May Phase 2 Begin? **No — wait for explicit owner approval after fixing `REG-01`–`REG-04`.**

This is a **very fast, surgical fix pass** (~3 files: `home.component.html`, `home.component.css`, `rb-resort-card.component.ts`, and `rb-category-rail.component.ts`). Once Codex fixes `REG-01`, `REG-02`, `REG-03`, and `REG-04`, re-runs the E2E + contrast suite, and updates the screenshots, Phase 1.1 should pass final sign-off cleanly at **~90 / 100** — giving Phase 2 (*Search & Listing, Resort Details, Booking Flow*) a genuinely launch-grade foundation.

> **Do not start Phase 2 automatically.** Wait for explicit product-owner approval after visual verification of the four fixes.
