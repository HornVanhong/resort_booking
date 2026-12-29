# Phase 1 — UI Refinement Handover (for Codex)

> **Source Audit:** [PHASE_1_UI_REVIEW.md](PHASE_1_UI_REVIEW.md) (Score: **77 / 100** · Verdict: **Approved with minor refinements**)  
> **Visual Reference:** [mockups/refinements/phase-1-refinements.html](mockups/refinements/phase-1-refinements.html)  
> **Scope:** Targeted visual polish on **Phase 1 static homepage & shared UI only**  
> **Status:** Ready for Codex once owner authorizes the refinement task

---

## 1. Strict Constraints

- Preserve the approved **Option 4 Hybrid** identity (`#1B3B2F`, `#F7F3EB`, `#EFEAE0`, `#B8925A`, `#D7B477`, `#1E2923`, Playfair Display / DM Sans / Noto Serif Khmer / Noto Sans Khmer).
- **Do NOT** modify `apps/api/`, database migrations, `docs/requirements/*` approval statuses, or hook scripts.
- **Do NOT** start Phase 2 pages (Search results, Resort Details, Booking Flow, Auth).
- Keep all existing **26 acceptance cases** and **Khmer/English parity** green (`TC-001`–`TC-026`). Remember: keep sample disclosure visible, only `APPROVED` fixtures, USD only, pay-at-property only, no live scarcity claims.
- Claim/track this refinement task in `TODO.md` per repository governance before editing `apps/web/`.

---

## 2. Prioritized Refinement Tasks

### Batch A — Major Visual Impact (Required Before Phase 2)

#### R-01 · Hero Lighting, Unused Mobile Crop & Honest Caption (`UI-01`)
**Files:**
- `apps/web/src/app/shared/ui/photo.component.ts`
- `apps/web/src/app/features/home/home.component.html`
- `apps/web/src/app/features/home/home.component.css`
- `apps/web/src/app/core/i18n/translations.en.ts` / `translations.km.ts` (if caption copy changes)

**Changes:**
1. Extend `rb-photo` with an optional `mobileUrl = input<string>()`. When provided, render `<picture><source media="(max-width: 767px)" [srcset]="mobileUrl()!"><img ...></picture>`.
2. Pass `mobileUrl="assets/images/hero-mobile.jpg"` on the hero `<rb-photo>` and verify the infinity pool & palms remain visible above the search bar on `375×812` and `390×844` (adjust `object-position` if needed).
3. Replace desktop `.hero::before` with a lighter sunlit gradient:
   ```css
   background:
     linear-gradient(90deg, rgba(12, 34, 26, 0.78) 0%, rgba(12, 34, 26, 0.50) 44%, rgba(12, 34, 26, 0.06) 76%),
     linear-gradient(0deg, rgba(12, 34, 26, 0.44) 0%, transparent 34%);
   ```
   Tune stop opacity only if needed to preserve WCAG ≥ `4.5:1` contrast (re-measure in `accessibility.spec.ts` / contrast script).
4. Remove the misleading non-interactive `01 / 04` counter; show only `Koh Rong Archipelago` (`ប្រជុំកោះរ៉ុង`).

---

#### R-02 · Destination Card Scrims, Heights, Hover & Weak Photo Check (`UI-02`)
**Files:**
- `apps/web/src/app/features/home/home.component.css`
- `apps/web/src/app/features/home/home.component.html`
- Optional image swap: `apps/web/src/assets/images/kampot.jpg`, `samloem.jpg`, and `CREDITS.md`

**Changes:**
1. Increase `.compact` height: `min-height: 240px` desktop (`210px` below `768px`).
2. Lighten `.place::before` and `.compact::before` to a bottom-third ease:
   ```css
   background: linear-gradient(0deg, rgba(9, 29, 22, 0.86) 0%, rgba(9, 29, 22, 0.54) 44%, transparent 74%);
   ```
   Verify contrast ≥ `4.5:1` at `1024px`, `1280px`, `1440px`, `768px`, and `375px`.
3. Add `overflow-hidden` on `.place` and smooth hover scale (`transition-transform duration-500 ease-luxury group-hover:scale-[1.035]`) on the inner `<rb-photo>` (respects `prefers-reduced-motion`).
4. Optional art-direction boost: replace dim/flat `samloem.jpg` and `kampot.jpg` with warmer, higher-clarity licensed Unsplash shots matching `rong.jpg` and `angkor.jpg` tone (record attribution in `CREDITS.md`).

---

#### R-03 · Resort Card Photo Serenity, Frosted Heart & `1024px` Baseline Alignment (`UI-03`)
**Files:**
- `apps/web/src/app/shared/ui/resort-card/rb-resort-card.component.ts`
- `apps/web/src/app/features/home/home.component.html` (fold `"Pay at property"` into the disclosure line per `UI-12`)

**Changes:**
1. Remove the repetitive `<rb-badge>{{ t('pay') }}</rb-badge>` overlay from every photo corner in `rb-resort-card` so resort photography breathes cleanly. Display `t('pay')` quietly once in the featured section disclosure pill (`UI-12`) *and/or* as subtle muted metadata below the title/amenities line — update `home.spec.ts` assertion if it specifically checks the photo overlay slot while preserving visible pay-at-property messaging (`TC-004`).
2. Restyle the favorite heart button from opaque white to frosted glass: `bg-white/85 backdrop-blur-sm hover:bg-white shadow-sm`.
3. Wrap `<rb-photo>` in `overflow-hidden rounded-t-card` and add `transition-transform duration-500 ease-luxury group-hover:scale-[1.03]`.
4. Fix `1024px` wrapping imbalance:
   - Lower `@container` stack breakpoint from `330px` to `265px`.
   - Give card title `min-h-[1.5rem] lg:line-clamp-1` (careful with `:lang(km)` line-height — allow `leading-snug` / no tight fixed height clipping Khmer!) and truncate amenities cleanly so all card footers sit evenly across each 3-column row.

---

#### R-04 · Editorial Owner Invitation Banner (`UI-04`)
**Files:**
- `apps/web/src/app/features/home/home.component.html`
- `apps/web/src/app/core/i18n/translations.en.ts` / `translations.km.ts`

**Changes:**
1. Replace the sparse flat green rectangle with a refined **2-column editorial banner**:
   - Left: Eyebrow (`FOR RESORT OWNERS`), `<h2>` (*"Share your corner of Cambodia."*), new concise localized supporting line (`ownerText`), and brass `List your resort →` CTA (`mt-6`).
   - Right (`hidden md:block`): Cropped resort atmosphere image (`aspect-[16/10]`, `rounded-[10px]`, subtle `ring-1 ring-white/10`) reusing an existing warm image (e.g., `courtyard.jpg` or `song.jpg`) OR a clean decorative brass Khmer-arch SVG accent (`aria-hidden="true"`).
2. Padding: `p-8 md:p-12 lg:p-14`.

---

#### R-05 · Category Rail Scroll Fade Affordance (`UI-05`)
**Files:**
- `apps/web/src/app/shared/ui/category-rail/rb-category-rail.component.ts`

**Changes:**
1. Wrap the horizontal rail in a `relative` container with subtle right-edge cream fade overlay (`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-cream-50 to-transparent md:hidden` or dynamically toggled when scrollable).
2. Add `snap-x snap-mandatory scroll-px-4 pr-10` on the rail and `snap-start` on buttons.
3. Hide native scrollbars (`scrollbar-width: none` / `::-webkit-scrollbar { display: none }`).

---

#### R-06 · Mobile Above-the-Fold Rhythm (`UI-06`)
**Files:**
- `apps/web/src/app/features/home/home.component.css`
- `apps/web/src/app/features/home/home.component.html`
- `apps/web/src/app/shared/ui/search-bar/rb-search-bar.component.css`

**Changes:**
1. Below `640px`, adjust `.hero` to `min-height: 430px` with compact inner padding (`py-10 pb-14` instead of `py-20`).
2. Tighten mobile search segment padding (`py-2.5 px-3`) and overlap margin (`-mt-6`) so header + sunlit pool hero + CTA + search bar feel tight and balanced on `375×812` and `390×844` (allowing the top edge of the category rail to peek into view).

---

#### R-07 · Khmer Micro-Sizing & Invalid Date Field Highlighting (`UI-07`)
**Files:**
- `apps/web/src/app/shared/ui/brand.component.ts`
- `apps/web/src/styles.css`
- `apps/web/src/app/shared/ui/search-bar/rb-search-bar.component.html`

**Changes:**
1. Enforce `:lang(km)` minimum `10.5px` on the brand sub-label `"កម្ពុជា"` (`leading-snug`).
2. Bump `:lang(km) .eyebrow` to `font-size: 12.5px; font-weight: 600;` (keep `letter-spacing: 0; text-transform: none;`).
3. On `rb-search-bar.component.html`, when `error()` is truthy:
   - Highlight `#checkIn` and `#checkOut` triggers with `ring-1 ring-status-danger bg-status-danger-bg/40`.
   - Style `#date-error` with a subtle tinted container (`flex items-center gap-2 rounded-control bg-status-danger-bg/80 px-3 py-2 text-[13px] font-medium text-status-danger`).

---

### Batch B — Minor Polish (Recommended in Same Pass)

- **R-08 (`UI-08`):** `rb-footer.component.ts` — change bordered `"USD pricing"` / `"Pay at property"` pills into quiet inline metadata with small stroke icons (`USD pricing · Pay at property`). In `rb-language`, give the active locale a clear `bg-cream-100 text-forest font-bold` pill (footer variant: `bg-white/15 text-cream-50`).
- **R-09 (`UI-09`):** `rb-search-bar.component.html` — add a subtle trailing chevron icon (`aria-hidden="true"`) inside the destination `<label>`.
- **R-10 (`UI-10`):** `home.component.html` — replace `min-h-[320px] md:min-h-[560px]` on `#promise` photo with `aspect-[4/3] md:aspect-[4/5] lg:aspect-auto lg:min-h-[520px] self-stretch`.
- **R-11 (`UI-11`):** `rb-header.component.ts` — make mobile `<dialog>` flex column `justify-between` and repeat `<rb-language />` + quiet `USD pricing · Pay at property` caption at the bottom.
- **R-12 (`UI-12`):** `home.component.html` — wrap sample disclosure line in a soft `inline-flex items-center gap-2 rounded-full bg-cream-100 border border-cream-200 px-3.5 py-1.5 text-[12px] text-ink-600 mb-6` notice with info icon (including `"Pay at property"` if removed from card overlays in `R-03`).

---

## 3. Acceptance Criteria & Verification

Run from `apps/web/`:
```sh
npm run build
npm run test
TZ=America/Los_Angeles npm run test
PW_CHANNEL=chrome npm run e2e -- --reporter=list
```
Re-capture all **16 screenshots** into `docs/design/screenshots/phase-1/` (or `phase-1-refined/`) and confirm:
- [ ] Hero clearly shows sunlit infinity pool & sky on both desktop and `375px` mobile (contrast ≥ `4.5:1`).
- [ ] No misleading `01 / 04` counter.
- [ ] Compact destination cards reveal upper 55%+ of photography cleanly (contrast ≥ `4.5:1`).
- [ ] Resort cards have clean serene photos (no 6× repeated white badge), frosted heart toggle, and even baselines at `1024px`, `1280px`, `1440px`.
- [ ] Owner banner feels rich and balanced in EN & KM.
- [ ] Category rail fades smoothly on mobile overflow.
- [ ] `"កម្ពុជា"` sub-label & Khmer eyebrows read crisply with zero clipping.
- [ ] Invalid date state highlights the Check-in / Check-out triggers directly.
- [ ] All 26 acceptance cases and axe scans still pass with zero violations.
- [ ] Update `VERIFY` evidence and request owner sign-off before starting Phase 2.
