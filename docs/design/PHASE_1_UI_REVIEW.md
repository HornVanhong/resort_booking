# Phase 1 — Independent UI/UX Design Review

> **Reviewer Role:** Senior UI/UX Designer, Art Director & Frontend Design Auditor  
> **Project:** Resort Booking Cambodia — Option 4 Hybrid (*Tonlé Editorial × Bayon Discovery*)  
> **Review Date:** 2026-12-29  
> **Sources Audited:** [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md), [UI_UX_DESIGN_SPECIFICATION.md](UI_UX_DESIGN_SPECIFICATION.md), [CODEX_HANDOVER.md](CODEX_HANDOVER.md), [option4-hybrid-system-and-pages.html](mockups/option4-hybrid-system-and-pages.html), [SPEC-001](../specs/SPEC-001-phase-1-static-ui.md), [VERIFY-2026-12-29-phase-1-static-ui.md](../verify/VERIFY-2026-12-29-phase-1-static-ui.md), and all **16 screenshots** in `docs/design/screenshots/phase-1/` (plus read-only inspection of live templates/styles and `apps/web/src/assets/images/CREDITS.md`).  
> **Live Dev Server Check:** `http://127.0.0.1:4200/en` responded `200 OK` during audit.  
> **Recommendation:** **Approved with minor refinements**

---

## 1. Executive Summary

Codex delivered a **disciplined, cohesive, and technically sound Phase 1 static homepage**. The forest/limestone/brass palette reads genuinely premium, Khmer script renders cleanly with zero clipped subscripts or broken tracking, and all 16 captures show zero unintended horizontal overflow.

However, passing 26 functional tests and 46 Playwright checks does not equal luxury art direction. Auditing the actual rendered pixels against luxury hospitality benchmarks (*Aman, Song Saa, Belmond, Airbnb Luxe*) reveals **12 targeted visual, photography, hierarchy, and UX refinements** — notably: overly dark flat scrims on the hero and compact destination cards, unused mobile hero framing (showing dark stairs instead of the infinity pool), repetitive `"Pay at property"` photo badges stamped on all 6 resort cards, awkward `1024px` resort card wrapping, an under-designed flat owner invitation banner, a clipped mobile category rail edge, and tiny Khmer micro-labels.

None of these require a redesign. Fixing the targeted issues below will elevate the experience from a strong scaffold (**77 / 100**) to a publication-grade luxury tropical marketplace (**90+ / 100**) before replicating these components across Phase 2 pages.

---

## 2. Design Scorecard

Scores reflect **actual visual craft in the rendered screenshots**, independent of automated test pass rates.

| Category | Score (/10) | Evidence & Rationale |
|---|---:|---|
| Brand identity | **8.0** | Distinctive forest/brass/cream mood and clean monogram; slightly weakened by generic flat owner CTA banner and repetitive card stickers. |
| Visual aesthetics | **7.5** | Warm, serene, non-generic aesthetic; held back by heavy dark-green scrims smothering the hero and compact destination photography. |
| Layout and composition | **7.5** | Strong 9-section editorial rhythm; loses points for `768px` narrow/tall promise image, empty middle inside owner banner, and tall mobile above-the-fold stack. |
| Typography | **8.0** | Crisp `Playfair Display` + `DM Sans` editorial hierarchy and `tabular-nums` USD prices; minor deduction for tiny brand sub-label (`~8–9px`). |
| Color consistency | **8.5** | Disciplined use of `#1B3B2F`, `#F7F3EB`, `#EFEAE0`, `#B8925A`, `#D7B477`, `#1E2923`; minor distraction from stark white badges and button-like footer pills. |
| Photography | **6.5** | Hero, `Song Saa`, `Praek`, `Courtyard`, `Canopy`, and `Angkor` look aspirational; dragged down by dim/low-contrast `kampot.jpg` and `samloem.jpg`, unused `hero-mobile.jpg`, and shadowed stairs on mobile hero crop. |
| Component quality | **7.5** | Clean standalone primitives; deductions for 6× identical `"Pay at property"` pills, `1024px` card footer wrapping, no category edge-fade mask, and missing invalid-field borders. |
| User experience | **7.5** | Clear search flow and honest sample disclosures; deductions for non-interactive `01 / 04` caption, detached date error message, missing destination chevron, and un-signaled horizontal category rail. |
| Mobile responsiveness | **7.0** | Zero overflow and legible stacking; loses points for hero crop showing stairs instead of pool, tall vertical stack hiding the category rail below `390×844`, and abrupt clipped 6th category pill. |
| Khmer localization | **8.5** | Excellent shaping (`Noto Serif Khmer` + `Noto Sans Khmer`), zero clipped diacritics, zero Khmer italics/uppercase/tracking; tiny deduction for microscopic `"កម្ពុជា"` sub-label and slightly light eyebrow contrast. |
| Accessibility | **8.5** | Verified WCAG AA contrasts, keyboard focus trap in drawer, semantic landmarks, `aria-pressed`, axe zero violations; minor deduction for relying only on bottom red text (no error border/icon on invalid date inputs). |
| Overall design quality | **7.5** | Cohesive, classy, trustworthy baseline — one focused polish pass away from luxury launch craft. |

**Total Raw Score:** `92.5 / 120`  
**Overall Normalized Score:** **`77 / 100`** (`77.1%`)

---

## 3. Section-by-Section Visual Audit Notes

- **Header & Navigation:** Calm, uncluttered, crisp spacing on desktop (`1280px`/`1440px`). Minor polish needed: active locale indicator in `EN | ខ្មែរ` is too subtle; Khmer `"កម្ពុជា"` wordmark sub-label is too small for stacked Khmer strokes.
- **Hero Photography & Composition:** Desktop photo (`hero.jpg`) is gorgeous, **but** `.hero::before` (`rgba(10,31,23,0.92)` + `0.86` bottom layer) makes it feel moody/overcast rather than sunlit tropical luxury. On mobile (`375px`/`390px`), the crop lands on **dark wooden stairs**, hiding the infinity pool and horizon — even though `apps/web/src/assets/images/hero-mobile.jpg` exists in the repo unused! Caption `01 / 04` falsely implies a clickable carousel.
- **Hero Typography & Readability:** High contrast and gorgeous serif italic emphasis in English; crisp upright serif in Khmer. Slight eyebrow weight bump helps Khmer strokes on dark foliage.
- **Search Bar, Date Picker & Guest Selector:** Clean floating card geometry on desktop; well-proportioned `2×2` grid on tablet (`768px`). Missing subtle dropdown chevron on Destination (`<select>`); invalid state (`en-invalid-date.png`, `km-invalid-date.png`) shows red helper text below the submit button without highlighting the offending date fields.
- **Category Navigation:** Icons are crisp and consistent (`stroke-width: 1.6`). However, on `375px`/`390px`, the 6th item clips harshly (`W` / `សុខ`) with zero fade cue or scroll snap.
- **Resort Card Design:** Clean typography and tabular USD rates. Major visual noise from repeating the exact same stark-white `"Pay at property"` pill on **all 6 photos**. Opaque white heart circle feels stamped rather than frosted glass. At `1024px`, 2-line titles + stacked price/amenity rows make cards look chunky and uneven.
- **Destination Discovery Section:** Strong asymmetric `3 + 3` grid idea; `Koh Rong` and `Siem Reap` glow. However, `.compact::before` applies a near-solid dark-green band covering ~60–70% of `Kep`, `Koh Rong Samloem`, and `Mondulkiri`, turning the photography murky. `kampot.jpg` and `samloem.jpg` feel noticeably dimmer and flatter than the other destinations.
- **Editorial Promise Section (`#promise`):** Warm limestone surface (`#EFEAE0`) and clear 4-pillar typography feel authentic. At `768px`, rigid `min-h-[560px]` makes `promise.jpg` stretch into a skinny tall rectangle beside the text.
- **Owner Invitation Section:** Most generic/unfinished-looking section on the page — a flat dark rectangle with a headline, huge blank center gap, and one button. Needs supporting copy and subtle architectural/editorial depth.
- **Footer:** Deep forest `#122820` looks refined and authoritative. Only minor distraction: `"USD pricing"` and `"Pay at property"` sit inside outlined pill borders that look like clickable buttons.
- **Mobile Drawer (`en-drawer.png`, `km-drawer.png`):** Clean cream surface and crisp spacing, slightly bare in the lower half; adding a subtle bottom trust line + locale switcher repeat will balance the composition.

---

## 4. Actionable Improvements

### UI-01 · Major — Hero Desktop Over-Darkening & Unused Mobile Crop (`hero-mobile.jpg`)
- **Screenshots:** `en-home-1440.png`, `en-home-1280.png`, `en-home-375.png`, `en-home-390.png`, `km-home-375.png`
- **Affected Component:** `home.component.html`, `home.component.css`, `shared/ui/photo.component.ts`
- **Current Problem:**
  1. Desktop `.hero::before` stacks `rgba(10,31,23,0.92)` left-to-right **plus** `rgba(10,31,23,0.86)` bottom-to-top, dimming the infinity pool and golden sunset sky into dark shadow.
  2. Mobile loads `hero.jpg` centered on dark wooden stairs instead of using the existing `assets/images/hero-mobile.jpg` or adjusting framing to reveal water/palms.
  3. Non-interactive `01 / 04` implies a carousel that does not exist.
- **Recommended Improvement:**
  - Support optional responsive `mobileUrl` in `rb-photo` (via `<picture><source media="(max-width: 767px)" ...>`) and wire `assets/images/hero-mobile.jpg` (or tune `object-position` so pool, lounge deck, and palms remain clearly visible above the overlapping search card).
  - Soften desktop scrim to: `linear-gradient(90deg, rgba(12,34,26,0.78) 0%, rgba(12,34,26,0.52) 42%, rgba(12,34,26,0.06) 76%), linear-gradient(0deg, rgba(12,34,26,0.44) 0%, transparent 34%)`. Re-verify text contrast ≥ `4.5:1`.
  - Remove `01 / 04` and display only the honest location caption (`Koh Rong Archipelago` / `ប្រជុំកោះរ៉ុង` — optional subtle `"Sample imagery"` tooltip/meta).
- **Acceptance Criteria:** Infinity pool and sunset light read clearly on both desktop and `375px` mobile; hero text contrast ≥ `4.5:1`; no misleading slide counter remains.

---

### UI-02 · Major — Heavy Dark Scrim & Dim Photography on Destination Cards
- **Screenshots:** `en-home-1440.png`, `en-home-1024.png`, `km-home-1440.png`, `km-home-1024.png`
- **Affected Component:** `home.component.css`, `home.component.html`, `apps/web/src/assets/images/`
- **Current Problem:** `.compact::before` darkens up to `145px` out of `210px` (`~69%` height) at `rgba(9,29,22,0.80–0.95)`, making `Kep`, `Koh Rong Samloem`, and `Mondulkiri` look like flat dark-green slabs. `samloem.jpg` and `kampot.jpg` are noticeably lower-contrast/overcast than `angkor.jpg` and `rong.jpg`. Cards also lack tactile hover feedback.
- **Recommended Improvement:**
  - Increase `.compact` height from `210px → 240px` desktop (`190px → 210px` mobile).
  - Lighten `.place::before` and `.compact::before` to bottom-third natural gradients: `linear-gradient(0deg, rgba(9,29,22,0.86) 0%, rgba(9,29,22,0.56) 44%, transparent 74%)` (verify ≥ `4.5:1` on caption text).
  - Add `overflow-hidden` on `.place` and `transition-transform duration-500 ease-luxury group-hover:scale-[1.035]` on inner `rb-photo`.
  - Optionally replace or brighten `samloem.jpg` (target turquoise coastal cove) and `kampot.jpg` (target lush golden-hour river/hills) matching `rong.jpg` and `angkor.jpg` warmth. Update `CREDITS.md` if swapping photos.
- **Acceptance Criteria:** Upper 55%+ of every destination photo is unobstructed and luminous; caption contrast remains ≥ `4.5:1` across all breakpoints; subtle hover zoom works and respects `prefers-reduced-motion`.

---

### UI-03 · Major — Repetitive `"Pay at property"` Badges & `1024px` Resort Card Alignment
- **Screenshots:** `en-home-1440.png`, `en-home-1280.png`, `en-home-1024.png`, `km-home-1024.png`
- **Affected Component:** `shared/ui/resort-card/rb-resort-card.component.ts`
- **Current Problem:**
  1. All 6 cards stamp an identical opaque white `"Pay at property"` pill over the top-left of the photo — repetitive visual clutter competing with luxury photography.
  2. Heart toggle uses a flat opaque white circle instead of refined translucent frosted glass.
  3. At `1024px`, 3 titles wrap to 2 lines and `@container (max-width: 330px)` stacks amenities above prices, creating tall, visually uneven rows.
  4. No hover image scale interaction.
- **Recommended Improvement:**
  - Remove the universal `"Pay at property"` pill from every photo overlay; keep it **only once** in the section sub-header/pill (e.g., `"Pay at property · Sample USD rates"`) OR show subtle quiet inline text under the price/footer row. Reserve the top-left photo corner exclusively for optional *differentiating* tags (or leave photos pure and unobstructed — cleanest luxury option!).
  - Style heart toggle with `bg-white/85 backdrop-blur-sm hover:bg-white shadow-sm`.
  - Add `overflow-hidden rounded-t-card` wrapper + `group-hover:scale-[1.03] transition-transform duration-500 ease-luxury` on photo.
  - Lower `@container` stack breakpoint from `330px` to `265px` and add `line-clamp-1` (or concise `min-h-[2.6rem]` reserved title slot) on desktop `h3` + `truncate` on amenities so card footers align horizontally along one razor-clean baseline at `1024px`, `1280px`, and `1440px`.
- **Acceptance Criteria:** Photos feel calm and unobstructed; heart buttons look integrated over twilight and daylight photos; all 3 cards in each row share aligned bottom baselines at `1024px`, `1280px`, and `1440px`.

---

### UI-04 · Major — Sparse, Generic Owner Invitation Banner
- **Screenshots:** `en-home-1440.png`, `km-home-1440.png`, `en-home-768.png`, `en-home-375.png`
- **Affected Component:** `home.component.html` (Owner Invitation section)
- **Current Problem:** Plain flat `#1B3B2F` box with only a short heading, vast empty green space in the center, and one button — reads like an unfinished SaaS placeholder compared to the rich photography above.
- **Recommended Improvement:**
  - Upgrade to a refined **2-column editorial dark-forest card** (`grid md:grid-cols-[1.2fr_0.8fr]` or `flex` with subtle right-side architectural line motif + supporting copy):
    - Left column: Eyebrow (`FOR RESORT OWNERS`), serif `H2` (*"Share your corner of Cambodia."*), concise 1-sentence subtitle (*"Publish your sanctuary after review and welcome guests with transparent USD, pay-at-property bookings."*), and brass `List your resort →` CTA (`mt-6`).
    - Right column (`hidden md:block`): Soft warm-lit cropped resort terrace/villa photo (`aspect-[16/10]`, `rounded-[10px]`, subtle `ring-1 ring-white/10`) OR refined subtle brass arch hairline ornament.
  - Keep padding generous (`p-8 md:p-12 lg:p-14`).
- **Acceptance Criteria:** Banner matches the visual richness and polish of the Promise band above it across `375px`–`1440px` in both `en` and `km`.

---

### UI-05 · Major — Mobile Category Rail Abrupt Edge Clipping
- **Screenshots:** `en-home-375.png`, `en-home-390.png`, `km-home-375.png`, `km-home-390.png`, `en-invalid-date.png`, `km-invalid-date.png`
- **Affected Component:** `shared/ui/category-rail/rb-category-rail.component.ts`
- **Current Problem:** On mobile, the 6th category icon/label slices abruptly mid-character (`W` / `សុខ`) against the right screen edge with no visual cue that horizontal scrolling is available.
- **Recommended Improvement:**
  - Wrap the scrolling strip in a `relative` container with subtle cream edge fade masks (`pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-cream-50 to-transparent` — responsive/hidden when scrolled to end or desktop centered).
  - Add `snap-x snap-mandatory scroll-px-4 pr-10` and `snap-start` on buttons.
  - Hide ugly native scrollbar cross-browser (`scrollbar-width: none; ::-webkit-scrollbar { display: none; }`).
- **Acceptance Criteria:** Overflowing category items fade smoothly on mobile with clear swipe affordance; desktop centered layout remains crisp and arrow-free when all 8 categories fit.

---

### UI-06 · Major — Mobile Above-the-Fold Stack Height & Hero Density
- **Screenshots:** `en-home-375.png`, `en-home-390.png`, `km-home-375.png`, `km-home-390.png`
- **Affected Component:** `home.component.css`, `home.component.html`, `rb-search-bar.component.css`
- **Current Problem:** On `375×812` / `390×844`, the hero + 4-row stacked search card occupies > 100% of the initial viewport, completely hiding the category rail and giving zero visual peek of what's below.
- **Recommended Improvement:**
  - Below `640px`, lower hero minimum height (`min-h-[430px]`) and tighten hero copy vertical padding (`py-10 pb-14` instead of `py-20`).
  - Keep mobile intro paragraph concise (`text-[13.5px] leading-relaxed mb-5`).
  - Slightly tighten search card internal vertical padding on mobile (`py-2.5 px-3` per segment, `-mt-6` overlap) so users get a cleaner balanced opening screen with the category rail peeking near the fold on `390×844`.
- **Acceptance Criteria:** Mobile `390×844` displays header, tropical hero pool image, headline, CTA, and complete search bar comfortably with minimal wasted dark height.

---

### UI-07 · Major — Khmer Micro-Typography Sizes & Search Validation Highlighting
- **Screenshots:** `km-home-1440.png`, `km-home-375.png`, `en-invalid-date.png`, `km-invalid-date.png`
- **Affected Component:** `shared/ui/brand.component.ts`, `styles.css`, `shared/ui/search-bar/rb-search-bar.component.html`
- **Current Problem:**
  1. `"កម្ពុជា"` sub-label under `resortescape` renders at ~`8–9px`, where stacked Khmer consonants lose clarity.
  2. Khmer eyebrows (`12px` regular/muted) appear slightly delicate against dark foliage or cream canvas.
  3. On `en-invalid-date.png` and `km-invalid-date.png`, invalid date fields show **no red border/tint** — only a detached line of red text sitting below the `Search stays` submit button.
- **Recommended Improvement:**
  - In `brand.component.ts`, enforce `text-[10.5px] leading-snug` (`min 10.5px`) for `:lang(km)` sub-label `"កម្ពុជា"`.
  - Bump `:lang(km) .eyebrow` to `font-size: 12.5px; font-weight: 600;` (still `letter-spacing: 0; text-transform: none`).
  - In `rb-search-bar.component.html`, when `error()` is active, apply `ring-1 ring-status-danger bg-status-danger-bg/40` to the Check-in / Check-out triggers and add a subtle inline alert icon beside `#date-error` with soft tinted `bg-status-danger-bg/70 rounded-control px-3 py-2` styling (positioned neatly directly under the dates on mobile or full-width row below desktop segments).
- **Acceptance Criteria:** `"កម្ពុជា"` is crisply legible at `375px` and `1440px`; invalid date triggers are immediately visually identifiable even without relying on color alone (border + icon + message).

---

### UI-08 · Minor — Footer Policy Pills Mimic Buttons & Subtle Header Locale Pill
- **Screenshots:** `en-home-1440.png`, `km-home-1440.png`
- **Affected Component:** `shared/ui/footer/rb-footer.component.ts`, `shared/ui/brand.component.ts` (`rb-language`)
- **Current Problem:** Footer `"USD pricing"` and `"Pay at property"` sit inside outlined pill borders that look like clickable links/buttons. Header `EN | ខ្មែរ` switcher lacks a clear active-pill backing.
- **Recommended Improvement:**
  - Render footer notes as calm inline metadata with subtle brass check/wallet icons (`USD pricing · Pay at property`, no bordered pill).
  - In `rb-language`, give the active segment a soft `bg-cream-100 text-forest font-bold rounded-full px-2.5 py-1` chip inside the pill container (dark footer variant: `bg-white/15 text-cream-50`).
- **Acceptance Criteria:** Non-interactive footer text no longer looks clickable; active language is recognizable instantly in both header and footer.

---

### UI-09 · Minor — Destination Dropdown Chevron Affordance
- **Screenshots:** `en-home-1440.png`, `en-home-1280.png`, `en-home-768.png`
- **Affected Component:** `shared/ui/search-bar/rb-search-bar.component.html`
- **Current Problem:** Destination segment displays only a pin icon, giving no visual clue that clicking opens a dropdown list of 6 Cambodian destinations.
- **Recommended Improvement:** Add a subtle right-aligned chevron icon (`16px`, `text-ink-600`, `aria-hidden="true"`) inside the `.destination` label.
- **Acceptance Criteria:** Destination field visually signals selectability consistently across desktop, tablet, and mobile.

---

### UI-10 · Minor — Promise Photo Responsive Aspect Ratio at Tablet (`768px`)
- **Screenshots:** `en-home-768.png`, `km-home-768.png`
- **Affected Component:** `home.component.html` (`#promise`)
- **Current Problem:** Fixed `min-h-[320px] md:min-h-[560px]` forces `promise.jpg` into a tall skinny column at `768px`, awkwardly taller and narrower than the right text column.
- **Recommended Improvement:** Replace `min-h-[320px] md:min-h-[560px]` with responsive aspect ratio: `aspect-[4/3] md:aspect-[4/5] lg:aspect-auto lg:min-h-[520px] self-stretch` so the photo balances naturally with the 4 pillars on tablet and desktop.
- **Acceptance Criteria:** No overly skinny portrait crop on `768px` tablet; visual weight matches the right text stack.

---

### UI-11 · Minor — Mobile Drawer Lower-Half Balance
- **Screenshots:** `en-drawer.png`, `km-drawer.png`
- **Affected Component:** `shared/ui/header/rb-header.component.ts`
- **Current Problem:** Lower 55% of the slide-over drawer is bare empty cream.
- **Recommended Improvement:** Switch `<dialog>` inner layout to `flex flex-col justify-between`, placing a quiet bottom footer section inside the drawer with `<rb-language />` and concise muted text (`USD pricing · Pay at property`).
- **Acceptance Criteria:** Drawer feels balanced, intentional, and self-contained at `375×812` and `768×1024`.

---

### UI-12 · Minor — Refined Sample Disclosure Notice Styling
- **Screenshots:** `en-home-1440.png`, `en-home-375.png`, `km-home-1440.png`
- **Affected Component:** `home.component.html` (`#featured`)
- **Current Problem:** Plain unstyled grey sentence (`"Sample stays and rates · Ratings are illustrative · Availability hasn't been checked."`) feels like temporary dev copy sitting awkwardly between the heading and grid.
- **Recommended Improvement:** Style as a calm, compact inline pill/bar (`inline-flex items-center gap-2 rounded-full bg-cream-100 border border-cream-200 px-3.5 py-1.5 text-[12px] text-ink-600 mb-6`) with a tiny `info` stroke icon. Optionally fold `"Pay at property"` here once removed from the 6 photo corners (UI-03).
- **Acceptance Criteria:** Honest sample disclosure remains immediately visible in both EN/KM while looking intentional and editorial.

---

## 5. Refinement Mockups

Refined **Before vs. After** visual comparisons for the highest-impact affected sections (Hero scrim & caption, Category fade mask, Destination compact scrim, Resort Card badge & glass heart, Invalid date borders, and Editorial Owner banner) are saved at:

- [mockups/refinements/phase-1-refinements.html](mockups/refinements/phase-1-refinements.html)

---

## 6. Final Verdict

### **Approved with minor refinements**

- **Do NOT redesign Phase 1.** The Option 4 Hybrid direction, typography system, bilingual routing, and component architecture are strong and aligned with the brand.
- **Before starting Phase 2**, execute the targeted refinement pass documented in [PHASE_1_UI_REFINEMENT_HANDOVER.md](PHASE_1_UI_REFINEMENT_HANDOVER.md) (focusing first on the 7 Major issues: `UI-01` through `UI-07`).
- After Codex finishes those refinements and re-captures screenshots, run one quick visual sign-off, then unlock Phase 2 (Search & Listing, Resort Details, and Booking Flow).
