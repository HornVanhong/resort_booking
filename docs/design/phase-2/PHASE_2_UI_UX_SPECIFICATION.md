# Phase 2 — UI/UX Design Specification (Static Resort Discovery & Booking Flow)

> **Project:** Resort Booking Cambodia  
> **Visual Baseline:** Approved **Phase 1.2** — Option 4 Hybrid (*Tonlé Editorial × Bayon Discovery*, `90 / 100`)  
> **Scope Mode:** Static UI preparation only (no live availability, no real booking, no online payment, no auth)  
> **Locales:** English (`/en`) · Khmer (`/km`)  
> **Currency & Payment:** USD (`$`) only · Pay at property  
> **Design System Reference:** [../DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md)  
> **Component Contracts:** [PHASE_2_COMPONENT_SPECIFICATION.md](PHASE_2_COMPONENT_SPECIFICATION.md)  
> **Requirements Proposal (Draft):** [PHASE_2_REQUIREMENTS_PROPOSAL.md](PHASE_2_REQUIREMENTS_PROPOSAL.md)  
> **Codex Handover:** [PHASE_2_CODEX_HANDOVER.md](PHASE_2_CODEX_HANDOVER.md)  
> **Interactive Mockups:** [../mockups/phase-2/README.md](../mockups/phase-2/README.md)

---

## 1. Visual Continuity & Non-Regression Rules

The approved **Phase 1.2 homepage is frozen** — do **not** redesign the hero, floating search bar, category rail, destination mosaic, featured cards, promise band, owner invitation banner, header, or footer.

Phase 2 extends that exact Option 4 visual language into the marketplace journey:

| Inherited Element | Exact Baseline Rule |
|---|---|
| **Palette** | Forest `#1B3B2F` / `#122820` / `#244B3A` · Cream `#F7F3EB` / `#EFEAE0` / `#E6E0D4` · Brass `#B8925A` / `#7A5D30` (AA text) / `#D7B477` (dark bg) · Ink `#1E2923` / `#5A665F` · Danger `#9C3D32` / `#FAE7E4` |
| **Typography** | `Playfair Display` + `DM Sans` (`en`) · `Noto Serif Khmer` + `Noto Sans Khmer` (`km`) · Zero italics/uppercase/letter-spacing in `:lang(km)` · `tabular-price` for all USD figures |
| **Surfaces & Radii** | `14px` cards/drawers/modals · `10px` form inputs & controls · `rounded-pill` buttons, badges & chips · Hairline `1px solid #E6E0D4` borders · Shadows only for elevated overlays |
| **Header & Footer** | Existing `rb-header` (`76px` desktop / `64px` mobile) and `rb-footer` (`#122820`) wrap every Phase 2 route |
| **Prototype Honesty** | Never imply live inventory, verified reviews, real user authentication, or confirmed reservations. Label sample prices, sample ratings, and simulated reservation outcomes clearly in **both** English and Khmer. |
| **No Online Payments** | Zero credit/debit card inputs, zero KHQR/ABA PayWay UI, zero payment processor logos anywhere in Phase 2. |

---

## 2. Independent Scopes & Route Map

Phase 2 is intentionally divided into **three independently implementable scopes** under existing `/:locale` (`en` | `km`) routing:

| Scope | Route | Screen | Standalone Value |
|---|---|---|---|
| **Phase 2A** | `/:locale/resorts` | Search & Resort Listing | Full client-side discovery, filtering, sorting, pagination & states over expanded Cambodian mock catalog |
| **Phase 2B** | `/:locale/resorts/:slug` | Resort Details & Rooms | Premium gallery, full-screen lightbox, overview, amenities, room cards, policies, location & sticky USD summary |
| **Phase 2C** | `/:locale/bookings/new` | Static Booking Flow (Info + Review) | Selected room/stay summary, validated guest form, itemized USD breakdown, pay-at-property notice & review step |
| **Phase 2C** | `/:locale/bookings/preview/:reference` | Simulated Confirmation | Clearly labeled prototype confirmation with `SAMPLE-` reference, immutable summary snapshot, print & simulated cancel modal |

*Invalid `:slug` or missing/malformed booking state redirects safely to an inline recovery state with a localized button back to `/:locale/resorts`.*

---

## 3. Realistic Cambodian Sample Catalog Extension

Extend `MockMarketplaceService` from 6 stays to **12 approved sample stays** (`status: 'APPROVED'`, `paymentMode: 'PAY_AT_PROPERTY'`) so filtering, sorting, pagination (`6` per page → `2` clean pages), and empty states feel authentic without padding or fake inventory claims:

1. **Song Saa Sanctuary Villa** — Koh Rong · `island`, `pool-villa` · `$285/nt` · `128` illustrative
2. **Praek Riverside Retreat** — Kampot · `riverside`, `wellness` · `$145/nt` · `74` illustrative
3. **Angkor Courtyard House** — Siem Reap · `heritage`, `pool-villa` · `$195/nt` · `212` illustrative
4. **Kep Cliffside Pavilion** — Kep · `island`, `wellness` · `$165/nt` · `63` illustrative
5. **Cardamom Canopy Lodge** — Koh Kong (shown as `Koh Kong` location; highlands/jungle filter) · `jungle`, `highlands` · `$240/nt` · `41` illustrative
6. **Saracen Bay Bungalows** — Koh Rong Samloem · `island` · `$178/nt` · `96` illustrative
7. **Bokor Mist Villa** — Kampot · `highlands`, `wellness` · `$158/nt` · `52` illustrative
8. **Heritage Palm Residence** — Siem Reap · `heritage`, `wellness` · `$220/nt` · `88` illustrative
9. **Lazy Beach Eco Cabins** — Koh Rong Samloem · `island`, `jungle` · `$115/nt` · `47` illustrative
10. **Mondulkiri Pine Sanctuary** — Mondulkiri · `highlands`, `jungle` · `$132/nt` · `39` illustrative
11. **Kep Saltworks Boutique** — Kep · `riverside`, `wellness` · `$128/nt` · `31` illustrative
12. **Long Set Cove Suites** — Koh Rong · `island`, `pool-villa` · `$320/nt` · `67` illustrative

**Honest Data Rule:** Do **not** invent customer review text, author names, or `"Verified guest"` badges. Any numeric star value on cards/details is explicitly qualified as `"Sample rating"` (`ការវាយតម្លៃគំរូ`). Every resort carries **2–3 sample room types** (e.g., Garden Terrace Room, Deluxe River Suite, Oceanfront Pool Villa) with `maxGuests`, `bedType`, `areaSqm`, `sampleNightlyUsd`, `sampleAmenities`, and `imageUrl` reusing licensed imagery from `assets/images/` with updated `CREDITS.md` if new photos are added.

---

## 4. Phase 2A — Search & Resort Listing (`/:locale/resorts`)

### Design Intent
Combine **Bayon Discovery's** rapid filtering and comparison clarity with **Tonlé Editorial's** warm cream canvas, serif headings, calm whitespace, and generous `4:3` photography.

### Desktop Layout Structure (`≥ 1024px`)
1. **Header (`rb-header`)** — Unchanged global sticky `76px` header.
2. **Search Results Header Band (`bg-white border-b border-cream-200`):**
   - Subtle breadcrumb: `Home / Resorts` (localized).
   - Compact **editable search bar (`rb-search-bar` variant `compact`)** allowing direct editing of Destination, Check-in, Check-out, Guests & Rooms with identical validation rules from Phase 1.2 (`Asia/Phnom_Penh` calendar, `checkOut > checkIn`, highlighted error rings).
   - **Category Icon Rail (`rb-category-rail`)** directly beneath — clicking a category updates the `category` query parameter live. Fix `MIN-01` (`scrollWidth - 8` threshold).
3. **Sample Data Disclosure Bar (`page pt-6`):**
   - Compact cream pill (`bg-cream-100 border border-cream-200 rounded-full`) with `info` icon:
     *"Sample stays & illustrative nightly USD rates · Pay at property · Availability has not been checked."*
4. **Two-Column Discovery Workspace (`grid lg:grid-cols-[276px_1fr] gap-8 pb-20`):**
   - **Left Sticky Filter Sidebar (`lg:sticky lg:top-[104px] self-start`):**
     - Card container (`bg-white border border-cream-200 rounded-card p-5`) with header `"Filters"` + `"Reset all"` link when active.
     - **Destination** — Checkbox group for the 6 selector destinations + `Koh Kong` (`other` or `All destinations` reset). Shows matching sample count in muted tabular numerals.
     - **Nightly Price Range (USD)** — Dual preset quick-chips (`Under $150`, `$150–$220`, `$220+`) + accessible numeric `Min USD` / `Max USD` inputs (`tabular-price`, inline error if `min > max`).
     - **Resort Category** — Synced checkbox/pill list mirroring the 8 categories.
     - **Amenities** — Checkboxes (`Private pool`, `Pool`, `Spa`, `Breakfast`, `Sea view`, `Beach`, `Garden`, `Kayaks`, `Trails`, `Snorkeling`).
     - **Payment Mode (Informational)** — Soft `forest-100` non-interactive note: `✓ Pay at property only (USD)`.
   - **Right Results Column:**
     - **Toolbar Row:** Results heading (`"12 sample stays"` or `"4 sample stays in Koh Rong · 3 nights"` in serif/sans) + Sort dropdown (`Recommended`, `Price: low to high`, `Price: high to low`, `Sample rating: high to low`).
     - **Active Filter Chips Row (`rb-filter-chip`):** Shows removable pills for every active filter + `"Clear all"` link when ≥ 2 active.
     - **Responsive Resort Grid:**
       - `1280px` / `1440px`: **2-column** or **horizontal editorial list** (`rb-resort-card` variant `horizontal`: `240px` photo left · title, location, amenities, calm sample label center · sample rating, nightly USD, optional `3-night est. $855`, `View stay →` button right). Horizontal list is the recommended default on `≥ 1024px` because it echoes Booking.com comparison clarity with generous luxury breathing room.
       - `1024px`: Single-column horizontal cards (zero mid-word truncation — respects `REG-03` fix!) or clean 2-column vertical cards.
       - `768px`: 2-column vertical `rb-resort-card` grid.
       - `375px` / `390px`: 1-column vertical `rb-resort-card` stack.
     - **Pagination (`rb-pagination`):** Centered accessible `<nav aria-label="Pagination">` with Previous / numbered pages / Next (`44×44px` hit targets, `aria-current="page"`). `6` stays per page.

### Mandatory States (All Mocked & Visually Designed)
1. **Loading Skeleton (`rb-skeleton`):** Brief simulated `300ms` shimmer transition when filters/sort change (disabled or static under `prefers-reduced-motion`). Exact card height reserved to avoid CLS.
2. **Empty Results (`rb-empty-state`):** Serene centered cream card (`min-h-[320px]`) with stroke icon, serif heading (*"No sample stays match those filters."*), helpful hint (*"Try widening your USD price range or removing a category filter."*), and `Reset filters` forest pill button.
3. **Invalid URL Query Recovery:** Reuses Phase 1.2 strict allowlist logic — malformed `checkIn`/`checkOut`/`guests`/`rooms` or unknown slugs display a calm alert banner with `Reset search` CTA (never raw/unsanitized markup).

### Tablet & Mobile Behavior (`< 1024px`)
- Compact summary bar (`"Koh Rong · 14–17 Jan · 2 guests"`) with `Edit` button opening an expandable search sheet.
- Inline toolbar shows `Filters (N)` button (`min-h-[44px]`) beside the Sort dropdown.
- Tapping `Filters (N)` opens an accessible **full-height slide-over / bottom drawer** (`rb-filter-drawer`) with a sticky bottom bar showing `"Reset"` and `"Show N stays"` (`bg-forest text-white`). Closes on `Escape`, traps focus, restores trigger focus.

---

## 5. Phase 2B — Resort Details (`/:locale/resorts/:slug`)

### Design Intent
Quiet editorial showcase (*Aman × Airbnb Luxe*) paired with Booking.com room-selection clarity. Every price, rating, and policy is transparently marked as **sample prototype data**.

### Desktop Layout Structure (`≥ 1024px`)
1. **Top Context Bar (`page pt-6 pb-4`):**
   - Breadcrumb (`Home / Resorts / Koh Rong / Song Saa Sanctuary Villa`) — accessible `<nav aria-label="Breadcrumb">`.
   - Right actions: `Save` heart toggle (`aria-pressed`, synced with `MockMarketplaceService.saved()`) + `Share` link button (copies URL with subtle toast confirmation).
2. **Editorial Title Header (`page pb-6`):**
   - Eyebrow: `ISLAND · KOH RONG` + subtle `Sample listing` pill (`bg-cream-100 border border-cream-200`).
   - Serif `H1`: Resort name (`clamp(32px, 3.8vw, 48px)`).
   - Meta row: Location pin + sample address · `Sample rating ★ 4.9` (explicitly labeled illustrative — **zero** fabricated quote counts framed as verified reviews) · `Check-in 14:00 · Check-out 12:00 (Asia/Phnom_Penh)`.
3. **Premium 5-Photo Gallery (`rb-gallery`, `page pb-10`):**
   - Desktop (`≥ 1024px`): Asymmetric 5-photo mosaic (`grid-cols-4 grid-rows-2 gap-3 rounded-card overflow-hidden`), main photo spans `col-span-2 row-span-2`, right 4 secondary tiles maintain `aspect-[4/3]` consistency. Bottom-right frosted button: `View all photos (N)`.
   - Mobile/Tablet (`< 1024px`): Horizontal CSS scroll-snap carousel (`snap-x snap-mandatory`), subtle `1 / 5` frosted corner pill, tap image to open lightbox.
   - **Full-Screen Gallery Lightbox (`rb-lightbox`):** Native `<dialog>` modal with dark forest backdrop (`bg-forest-900/95`), high-res photo, bilingual caption (`alt`), `Previous` / `Next` arrow buttons (`44×44px`), keyboard `ArrowLeft`/`ArrowRight`/`Escape`, image counter (`2 / 5`), and focus restoration.
4. **Two-Column Content & Sticky Summary (`page grid lg:grid-cols-[1fr_360px] gap-10 pb-24`):**
   - **Left Column:**
     - **Sample Disclosure Pill:** *"Illustrative property details & sample USD rates. Availability is not checked in this prototype."*
     - **Overview (`#overview`):** Calm editorial paragraphs (`max-w-[68ch]`), key highlight strip (e.g., `Island access`, `Private pool`, `Breakfast included`, `Pay at property`).
     - **Amenities & Facilities (`#amenities`):** Clean 2–3 column hairline icon grid grouped into `Water & relaxation`, `Dining & comfort`, `Nature & activities`, `Arrival & services`. Optional `Show all amenities` toggle if > 8 items.
     - **Room Types (`#rooms`):**
       - Inline stay bar summarizing current `Check-in · Check-out · Nights · Guests` with `Change dates` trigger.
       - Vertical stack of `rb-room-card` entries (2–3 sample rooms per resort):
         - `16:10` photo left (`md:w-[240px]`), bilingual room name, occupancy (`Up to 2 guests`), bed configuration (`1 King bed`), floor area (`78 m²`), top 3–4 room amenities, **neutral note** (`"Sample room type · Live availability unchecked"` — no fake `"Only 2 left"`!).
         - Right/bottom price block: tabular USD `$285 / night`, calculated `$855 est. for 3 nights`, quantity `<select>` (`1`–`3` sample max), and `Select room` / `Selected ✓` toggle button (`border-2 border-forest` highlight when active).
     - **Check-in, Check-out & Property Policies (`#policies`):**
       - Structured hairline 3-column summary (`Check-in: 14:00`, `Check-out: 12:00`, `Timezone: Asia/Phnom_Penh`).
       - Clean rule rows: **Payment** (*"Pay at property in USD — no online payment collected"*), **Cancellation (Sample)** (*"Illustrative policy placeholder; final defaults require product-owner approval."*), **House Notes** (non-smoking, quiet hours, ID required at check-in).
     - **Location (`#location`):**
       - Calm styled Cambodia region visual card (clean abstract SVG map/terrain card — **zero** fake live interactive map claims), sample province coordinates, and transfer note (*"Illustrative boat/road transfer time — final directions provided after real booking launch."*).
     - **No Fake Reviews Rule:** Do **not** render fabricated customer review quotes, reviewer avatars, or verified badges (`PRD-007` / `FR-008` is post-MVP). Display at most a single quiet muted note: *"Guest reviews will appear here after verified completed stays launch."*
   - **Right Sticky Booking Summary (`rb-price-summary`, `lg:sticky lg:top-[104px] self-start`):**
     - Crisp white card (`border border-cream-200 rounded-card shadow-sticky p-6`).
     - Header: Nightly USD rate (or selected room title) + `"Sample estimate"` label.
     - Editable compact Dates & Guests summary trigger.
     - Selected Room chip (prompting `"Select a room below"` if none selected yet).
     - Itemized breakdown: `$285 × 3 nights × 1 room` → `$855.00`, `Taxes/fees note: Included or payable at property (sample)`, **Estimated Total (USD)** → **`$855.00`**.
     - Soft `forest-100` notice: *"Pay at property · No card required · Prototype only."*
     - Primary button: `Continue to booking preview →` (disabled with helper text until valid dates & room are selected; routes to `/:locale/bookings/new` preserving query/selection state).

### Mobile Sticky Booking Action Bar (`< 1024px`)
- Fixed bottom bar (`fixed inset-x-0 bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-cream-200 px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]`).
- Left: Selected room rate (`$285 / night` or `$855 est. · 3 nights`) + subtle `"Sample · Pay at property"`.
- Right: Forest pill CTA (`Select room` scrolling smoothly to `#rooms`, or `Continue →` once a room is selected).
- `<main>` adds `pb-24 lg:pb-0` so the footer and policies are never covered.

---

## 6. Phase 2C — Static Booking Flow (Prototype)

### Prototype Framing Rule (Non-Negotiable)
Every screen in Phase 2C carries a calm, unmistakable **Prototype Notice Bar** at the top:
- English: *"Design prototype — No room inventory is checked or reserved, and no payment is collected."*
- Khmer: *"គំរូរចនា — មិនមានការពិនិត្យ ឬកក់បន្ទប់ពិតប្រាកដ និងមិនមានការប្រមូលប្រាក់តាមអ៊ីនធឺណិតទេ។"*

### 3-Step Progress Stepper (`rb-stepper`)
1. `Guest details` (`/bookings/new`, step = `details`)
2. `Review booking` (`/bookings/new`, step = `review`)
3. `Simulated confirmation` (`/bookings/preview/:reference`)

Completed steps show forest check circle; active step shows solid forest numeral + bold label; upcoming steps show muted cream ring. On `375px` mobile, keep labels concise so Khmer wraps gracefully without overflow.

### Screen 2C-1 — Guest Information (`step: details`)
- **Two-Column Desktop Layout (`lg:grid-cols-[1.25fr_0.85fr] gap-10`):**
  - **Left Column (`bg-white border border-cream-200 rounded-card p-6 md:p-8`):**
    - Subtle `"Back to resort"` link preserving `:slug` and search criteria.
    - Heading: `"Guest information"` + concise helper note (*"Demo form — entries stay in browser memory only."*).
    - **Primary Guest (Typed Reactive Form):**
      - `Full name` (required, min 2 chars)
      - `Email address` (required, valid email format)
      - `Phone number` (required, Cambodia `+855` hint, basic digits/format check)
    - **Special Requests (Optional):** Textarea (`maxlength="400"`, character counter, e.g., estimated arrival time or pillow preference).
    - **Pay-at-Property Notice Card (`bg-forest-100 border border-forest-800/15 rounded-control p-4`):**
      - *"No online payment required. In the live marketplace, you will pay in USD directly at the resort upon check-in."*
      - **Zero card, bank, KHQR, or ABA PayWay fields.**
    - **Validation Behavior:** Show clear inline errors below offending fields (`ring-1 ring-status-danger`, tinted icon + message, `aria-invalid`, `aria-describedby`) on blur or submit. Focus moves to the first invalid control on failed continue.
    - Primary button: `Review booking →`.
  - **Right Column (`rb-price-summary` sticky):** Selected resort thumbnail, room name, dates, nights, guest/room counts, itemized USD breakdown, and separate status preview badges (`SIMULATED`, `UNPAID · Pay at property`).

### Screen 2C-2 — Booking Review (`step: review`)
- **Two-Column Desktop Layout:**
  - **Left Column:** Clean read-only review cards with `Edit` links returning to the corresponding step without losing inputs:
    1. *Your stay* — Resort name, location, room type, check-in/out times, dates, nights, guests, rooms.
    2. *Guest details* — Full name, email, phone, special requests (or `"None provided"`).
    3. *Payment method* — Static read-only row: `Pay at property (USD)` + `"No payment is collected online."`
    4. *Sample policy acknowledgment* — Required checkbox: *"I understand this is a static design preview and no real reservation will be created."* (inline validation error if unchecked).
    5. Primary CTA: `Simulate confirmation →` (disabled with brief simulated spinner during transition). Secondary button: `← Edit details`.
  - **Right Column (`rb-price-summary` sticky):** Full itemized USD snapshot (`nightly × nights × rooms`, `Sample discount: $0.00`, **Estimated total due at property: `$855.00 USD`**).

### Screen 2C-3 — Simulated Confirmation (`/:locale/bookings/preview/:reference`)
- **Centered Calm Editorial Confirmation (`max-w-3xl mx-auto`):**
  - Clear top **Prototype Banner** (soft brass-100 / amber-tinted neutral card, **not** alarming red): *"Simulated confirmation — Design preview only. No room has been held and no reservation exists in the database."*
  - **Hero Confirmation Card (`bg-white border border-cream-200 rounded-card p-6 md:p-10 text-center`):**
    - Calm forest check emblem (zero confetti!).
    - Eyebrow: `SIMULATED BOOKING PREVIEW`
    - Serif `H1`: *"Your sample booking summary is ready."*
    - **Copyable Sample Reference:** `SAMPLE-RBC-2027-4K9M` (distinct `SAMPLE-` prefix so it can never be mistaken for a live booking ref) + `Copy reference` button with live-region toast feedback.
    - **Separate Status Badges (AGENTS.md Rule 9):**
      - Booking status badge: `SIMULATED` (neutral/info pill — **never** masquerading as live `CONFIRMED`)
      - Payment status badge: `UNPAID · Pay at property` (warning pill)
  - **Immutable Snapshot Card (`bg-white border border-cream-200 rounded-card p-6 md:p-8`):**
    - Resort thumbnail + localized name + sample address
    - Room type + quantity + guests + check-in/out dates + night count
    - Guest info summary
    - Itemized USD total breakdown (`tabular-price`)
  - **Actions:** `Print summary` (`window.print()` with clean `@media print` rules), `Explore more resorts` (`/:locale/resorts`), `Back to home` (`/:locale`), and secondary danger-outline button `Cancel preview` (opens calm confirmation modal demonstrating the future cancellation copy without claiming real inventory restoration).

---

## 7. Responsive Layout Matrix (All 6 Standard Widths)

| Width | 2A · Search & Listing | 2B · Resort Details | 2C · Booking Flow |
|---|---|---|---|
| **375px** | Compact summary trigger · `Filters (N)` + Sort · 1-col vertical cards · bottom filter sheet | Swipe photo carousel · stacked sections · sticky bottom bar | 1-col form · summary accordion above or below · full-width CTA |
| **390px** | Same as 375px with slightly wider card padding | Same as 375px | Same as 375px |
| **768px** | Compact search strip · `Filters (N)` drawer · 2-col vertical cards | 1-col carousel/2-photo top · 2-col amenities · bottom bar | 1-col spacious card · compact summary bar |
| **1024px** | Full editable compact bar · `248px` sidebar + 1-col horizontal cards (untruncated!) | 5-photo mosaic · `1fr` + `320px` sticky summary | `1.2fr` + `0.8fr` sticky summary |
| **1280px** | Full editable bar · `276px` sidebar + roomy horizontal cards | 5-photo mosaic · `1fr` + `360px` sticky summary | `1.25fr` + `0.85fr` sticky summary |
| **1440px** | Same as 1280px capped cleanly inside `max-w-page (1280px)` | Capped inside `max-w-page` | Capped inside `max-w-page` |

---

## 8. Accessibility & Localization Checklist

- **Khmer (`km`) parity:** 100% of labels, filter titles, sort options, empty states, form errors, lightbox controls, stepper stages, print labels, and `SAMPLE-` disclaimers translated in `translations.km.ts` with zero italics, zero uppercase, zero letter-spacing, and unclipped diacritics.
- **Keyboard operation:** All filters, sort selects, pagination buttons, gallery tiles, lightbox arrows, room selectors, stepper transitions, and modals operable strictly via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, `ArrowLeft`/`ArrowRight`, `Escape`).
- **Focus management:** Move focus to heading or first invalid field on step changes/errors; trap focus inside filter drawer, lightbox, and cancel modal; restore trigger focus on close.
- **ARIA semantics:** `<nav aria-label="Breadcrumb">`, `<nav aria-label="Pagination">`, `aria-current="page"`, `aria-current="step"`, `aria-pressed` on saved hearts and selected rooms, `aria-invalid` + `aria-describedby` on form errors, `aria-live="polite"` on result count & toast notifications.
- **Contrast & touch targets:** Text contrast ≥ `4.5:1` everywhere (verified on `bg-brass-300`, `bg-forest-800`, `bg-cream-100`, and overlays); every interactive target ≥ `44 × 44px` on mobile.
- **Reduced motion:** Disable skeleton pulse animation, smooth-scroll overrides, and scale transitions under `@media (prefers-reduced-motion: reduce)`.
