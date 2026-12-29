# UI/UX Design Specification — Resort Booking Cambodia

> **Approved Direction:** **Option 4 — Hybrid (Tonlé Editorial × Bayon Discovery)**  
> **Owner Approval Date:** 2026-12-29  
> **Status:** Finalized Baseline for Static UI Implementation  
> **Design Tokens & Components:** See [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)  
> **Implementation Handover:** See [CODEX_HANDOVER.md](CODEX_HANDOVER.md)  
> **Visual Mockups:** See [mockups/](mockups/README.md)

---

## 1. Strategic Concept Decision

Three homepage concepts were evaluated before finalizing this specification:

| Concept | Role in Approved Option 4 Hybrid |
|---|---|
| **Concept A — Tonlé Editorial** | **Primary identity & homepage:** Forest/limestone/brass palette, Playfair Display + Noto Serif Khmer editorial voice, full-bleed infinity-pool hero, floating overlapping search bar, asymmetric destination mosaic, calm pay-at-property trust band. |
| **Concept B — Bayon Discovery** | **Discovery & marketplace ergonomics:** Horizontal bilingual category icon rail, compact sticky pill search on inner pages, crisp `4:3` rounded resort cards, structured filter rail, horizontal comparison cards on `/resorts`, instant USD price visibility. |
| **Concept C — Mekong Pavilion** | Not selected (retained in `mockups/homepage-concepts-comparison.html` for design archive). |

**Why this hybrid wins:** It creates an unforgettable luxury tropical first impression for Cambodia on the homepage while delivering Airbnb/Booking.com-grade speed and clarity once travelers browse, compare, filter, and book.

---

## 2. Information Architecture & Routes

All public routes are locale-prefixed (`/en` or `/km`). Root `/` redirects to `/en` (or saved locale preference).

| Phase | Route | Screen | Concept Influence |
|---|---|---|---|
| **Phase 1** | `/:locale` | Homepage | Concept A hero + Concept B category rail & featured resort cards |
| Phase 2 | `/:locale/resorts` | Search & Listing | Concept B discovery layout + filters + sort |
| Phase 2 | `/:locale/resorts/:slug` | Resort Details & Rooms | Editorial gallery + sticky Booking/Airbnb price summary |
| Phase 2 | `/:locale/bookings/new` | Guest Details & Price Review | Calm 3-step checkout, pay-at-property only |
| Phase 2 | `/:locale/bookings/:reference` | Booking Confirmation | Reference snapshot, separate statuses, cancel modal |
| Phase 3 | `/:locale/bookings` | My Bookings | Upcoming / Completed / Cancelled tabs |
| Phase 3 | `/:locale/auth/login`, `/:locale/auth/register` | Authentication | Split tropical photography auth shell |

*Owner and Admin portal UIs will be specified separately after the public customer experience is approved.*

---

## 3. Navigation & Footer Specification

### Global Header (`rb-header`)
- **Height:** `76px` desktop, `64px` mobile. Sticky (`sticky top-0 z-40`), `bg-white/95 backdrop-blur-md border-b border-cream-200`.
- **Homepage / Default Variant:**
  - **Left:** Leaf/arch monogram + `resortescape CAMBODIA` → `/:locale`.
  - **Center (`hidden lg:flex`):** `Explore resorts` (`/:locale/resorts`), `Destinations` (`/:locale#destinations`), `Why us` (`/:locale#promise`), `My bookings` (visible when signed in).
  - **Right:**
    - Language switcher pill: `EN | ខ្មែរ` — swaps `/en ↔ /km` while keeping current path & query string, updates `<html lang>`.
    - `Sign in` text link (routes to `/:locale/auth/login`).
    - Primary compact forest pill button: `List your resort` (routes to `/:locale/auth/register?role=owner` in static phase).
- **Compact Search Variant (Phase 2 `/resorts`):** Replaces center nav links with a clickable search summary pill (`Kampot · 14–17 Jan · 2 guests`).
- **Mobile (`< 1024px`):** Brand left; compact `EN/ខ្មែរ` toggle + hamburger button right → accessible slide-over drawer with all nav links, auth action, and `List your resort`.

### Global Footer (`rb-footer`)
- **Surface:** `bg-forest-900 text-cream-50`, muted links `#BAC7BF`, hover `#D7B477`.
- **4-Column Desktop Grid** (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10`):
  1. Brand mark + concise tagline + quiet badges (`USD pricing`, `Pay at property`).
  2. **Destinations:** Koh Rong, Kampot, Siem Reap, Kep, Koh Rong Samloem, Mondulkiri.
  3. **Guests:** How booking works, Pay at property FAQ, Cancellation policy, My bookings.
  4. **Partners & Legal:** List your resort, Owner sign in, Terms of service, Privacy policy.
- **Bottom Legal Bar:** Hairline top border `border-white/15`, `© 2026 Resort Booking Cambodia`, language switcher repeat.

---

## 4. Page Specifications

### 4.1 Homepage (`/:locale`) — **Phase 1 Scope**

1. **Header (`rb-header`)**
2. **Full-Bleed Hero (`min-h-[540px] max-h-[680px]`):**
   - Atmospheric infinity-pool / Cambodian island photography (`object-cover`) with soft left dark forest gradient scrim (`#10241C/80 → #10241C/14`).
   - Left editorial block (`max-w-[600px]`):
     - Eyebrow: `CAMBODIA · CURATED TROPICAL STAYS`
     - `H1`: *"Find your own / *kind of paradise.*"* (italic brass `#D7B477` on EN; upright gold on KM)
     - Subtitle: 1 concise sentence on islands, riverside retreats, and heritage stays.
     - Primary Brass CTA: `Explore resorts →` (`/:locale/resorts`).
   - Bottom-right subtle caption (`hidden md:block`): `01 / 04 · Koh Rong Archipelago` (subtle static indicator or optional 4-slide hero selector).
3. **Floating Search Bar (`rb-search-bar` variant `hero`):**
   - Centered `max-w-editorial`, overlapping bottom edge of hero (`-mt-8 relative z-20 px-4`).
   - White card (`rounded-card shadow-search border border-cream-200`) with 4 segments + `Search stays` forest button:
     - **Destination** (province/destination combobox seeded from Cambodian destinations)
     - **Check-in** (`DATE`, resort timezone `Asia/Phnom_Penh`)
     - **Check-out** (`DATE`, validates `checkOut > checkIn`)
     - **Guests & rooms** (stepper popover: adults, children, rooms)
   - Mobile (`< 640px`): Clean 2-column compact card or stacked inputs with full-width `Search stays` button.
4. **Bilingual Category Icon Rail (`rb-category-rail` — from Concept B):**
   - Centered cleanly below search bar (`mt-10 md:mt-12`): `All stays`, `Island`, `Riverside`, `Jungle`, `Heritage`, `Wellness`, `Pool Villa`, `Highlands`.
   - Clicking a category filters the **Featured Stays** grid live via Angular Signals *and* offers a `"View all in [category]"` link to `/:locale/resorts?category=...`.
5. **Destinations Mosaic (`#destinations`):**
   - Section heading (*"Places worth getting lost in."*) + `Explore all destinations ↗`.
   - Asymmetric desktop layout (`grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr] gap-5`):
     - **Koh Rong** — Island life · Turquoise lagoons & overwater villas
     - **Kampot** — Slow living · Riverside calm & Bokor mist
     - **Siem Reap** — Heritage · Walled gardens & Angkor light
   - Secondary 3-column compact row (or clean scroll strip on mobile): **Kep**, **Koh Rong Samloem**, **Mondulkiri**.
6. **Featured Approved Stays (3-column `rb-resort-card` grid — Concept B ergonomics):**
   - Section heading (*"Handpicked sanctuaries."*) + `See all resorts ↗`.
   - Displays 6 realistic Cambodian resorts (filtered by active category pill; falls back smoothly if category has < 3 items).
   - Each card shows `4:3` image, optional `Pay at property` / `New` / `Only 2 left` pill, interactive favorite heart (`aria-pressed`), serif title, location, star rating, 3 concise amenity labels, and tabular USD price `/ night`.
7. **Editorial Promise Band (`#promise`, 2-column on `#EFEAE0`):**
   - Left: serene vertical resort photography (`rounded-card`).
   - Right: short narrative explaining curated quality, transparent USD rates, and direct pay-at-property hospitality.
   - 4 concise pillar rows:
     - **Admin-verified resorts** — Published only after marketplace review (`BR-004`).
     - **Transparent USD pricing** — Clear nightly rates, zero hidden online fees.
     - **Pay directly at property** — No credit card required to reserve.
     - **Instant confirmed inventory** — Rooms locked reliably per stay night (`BR-002`).
8. **Owner Invitation Banner (`bg-forest-800 rounded-card`):**
   - Calm dark-forest callout inviting Cambodian resort owners to list their property (`List your resort →`).
9. **Footer (`rb-footer`)**.

---

### 4.2 Resort Search & Listing (`/:locale/resorts`) — **Phase 2 Scope**
- **Sticky Search & Sort Strip:** Compact `rb-search-bar` + `Sort` selector (`Recommended`, `Price: low to high`, `Price: high to low`, `Top rated`).
- **Two-Column Desktop Layout (`lg:grid-cols-[280px_1fr] gap-8`):**
  - **Left Filter Rail (`lg:sticky top-[132px]`):** USD price range (min/max), Destination checkboxes, Landscape category, Amenities, Minimum rating (`4.0+`, `4.5+`), Pay-at-property informational badge.
  - **Tablet/Mobile:** Collapses to `Filters (N)` button opening a bottom sheet / drawer with sticky `Show N stays` CTA.
  - **Results Column:** Live result summary (*"6 approved stays in Koh Rong · 14–17 Jan · 3 nights"*), removable `rb-filter-chip` pills + `Clear all`, horizontal `rb-resort-card` stack on desktop (vertical on mobile), pagination footer.
- **Required States:** Skeleton loader, empty state (`Reset filters`), inline date validation error (`check_out` after `check_in`).

---

### 4.3 Resort Details (`/:locale/resorts/:slug`) — **Phase 2 Scope**
- Breadcrumb + `Share` & `Save (♥)` buttons.
- Serif `H1`, verified badge, bilingual address (with fallback to `primary_language`), rating, check-in / check-out times (`Asia/Phnom_Penh`).
- **5-Photo Asymmetric Gallery** (`grid-cols-4 grid-rows-2`, left photo `2×2`) + `View all photos` lightbox; mobile swipe carousel (`1 / N`).
- **Content + Sticky Summary (`lg:grid-cols-[1fr_360px] gap-10`):**
  - Left: About (`max-w-[68ch]`), Amenities grid, **Choose your room** (inline date/guest editor + `rb-room-card` list with remaining room count & quantity selector), Policies (check-in/out, cancellation, pay-at-property terms), Location/coordinates block, Reviews preview (`FR-008` post-MVP).
  - Right: Sticky `rb-price-summary` card (updates live as room/dates/qty change; CTA disabled until valid selection).
- **Mobile:** Fixed bottom booking bar (`From $285 / night` + `Select room`).

---

### 4.4 Booking Flow (`/:locale/bookings/new` & `/:locale/bookings/:reference`) — **Phase 2 Scope**
- **3-Step Indicator:** `1. Room & dates` → `2. Guest details & review` → `3. Confirmed`.
- **Guest Details & Review:**
  - Reactive Form: Primary guest (full name, email, phone `+855`), optional additional guests (`booking_guests`), special requests, terms acknowledgment checkbox.
  - Soft `forest-100` **Pay-at-property callout** — zero card inputs, zero KHQR/ABA PayWay elements.
  - Sticky `rb-price-summary` previewing immutable snapshot values, `CONFIRMED on submit` + `UNPAID` separate status badges, idempotent single-submit button state (`Confirm reservation`), and designed **409 conflict banner** preview (*"The final room for 15 Jan was just reserved — choose another room or adjust dates."*).
- **Confirmation Screen:**
  - Copyable `booking_reference` (e.g., `RBC-2027-4K9M2`).
  - Separate badges: `CONFIRMED` + `UNPAID · Pay at property`.
  - Immutable snapshot card (resort name, room name, dates, nights, quantity, USD breakdown, address, check-in time).
  - Actions: `View my bookings`, `Print summary`, `Cancel booking` (opens confirmation modal describing one-time inventory restoration per `FR-006`).

---

## 5. Responsive Adaptation Matrix

| Viewport | Breakpoint | Header | Hero Search | Resort Grid | Filters | Detail Summary |
|---|---|---|---|---|---|---|
| Mobile | `375px` (`< 640px`) | Brand + `EN/ខ្មែរ` + menu | Stacked / 2-col card | 1-col vertical | Bottom sheet | Fixed bottom bar |
| Tablet | `768px` (`640–1023px`) | Brand + `EN/ខ្មែរ` + menu | 2×2 grid card | 2-col vertical | Slide-over drawer | Sticky or stacked below rooms |
| Desktop | `1280px` (`1024–1439px`) | Full 3-zone sticky bar | Single horizontal bar | 3-col grid / horizontal list | Sticky `280px` left rail | Sticky `360px` right rail |
| Wide | `1440px+` | Full 3-zone (`max-w-page`) | Centered `1120px` | Capped at `1280px` | Sticky `280px` left rail | Sticky `360px` right rail |

---

## 6. Realistic Local Mock Data Blueprint (Phase 1)

Mirror backend field names from `V1__initial_schema.sql` and `API_DESIGN.md` so swapping mocks for `HttpClient` later requires minimal refactoring. **Never treat client prices as authoritative once connected to the API.**

### Recommended Seed Entities (Minimum for Phase 1)
- **6 Destinations (`destinations`):** Koh Rong (`កោះរ៉ុង`), Kampot (`កំពត`), Siem Reap (`សៀមរាប`), Kep (`កែប`), Koh Rong Samloem (`កោះរ៉ុងសន្លឹម`), Mondulkiri (`មណ្ឌលគិរី`).
- **8 Categories (UI filter taxonomy):** All stays, Island, Riverside, Jungle, Heritage, Wellness, Pool Villa, Highlands.
- **6 Featured Approved Resorts (`status: 'APPROVED'`, USD, pay-at-property):**
  1. `Song Saa Sanctuary Villa` (`សង្សារ សែងឈ័ររី វីឡា`) — Koh Rong · Island · Pool Villa · `$285/night` · `★ 4.9` (128) · `Only 2 left`
  2. `Praek Riverside Retreat` (`ព្រែក រីវើសាយ រីទ្រីត`) — Kampot · Riverside · Wellness · `$145/night` · `★ 4.8` (74)
  3. `Angkor Courtyard House` (`អង្គរ ខតយ៉ាត ហៅស៍`) — Siem Reap · Heritage · Pool Villa · `$195/night` · `★ 4.9` (212)
  4. `Kep Cliffside Pavilion` (`កែប ឃ្លីបសាយ ផាវីលាន`) — Kep · Island · Wellness · `$165/night` · `★ 4.7` (63)
  5. `Cardamom Canopy Lodge` (`ក្រវាញ ខាណូពី ឡត`) — Koh Kong / Highlands · Jungle · `$240/night` · `★ 4.9` (41) · `New`
  6. `Saracen Bay Bungalows` (`សារ៉ាសេន បេ បឹងហ្គាឡូ`) — Koh Rong Samloem · Island · `$178/night` · `★ 4.8` (96)

### Key TypeScript Interfaces (Draft Mirror)
```ts
export type Locale = 'en' | 'km';
export type ResortStatus = 'DRAFT' | 'PENDING_APPROVAL' | 'APPROVED' | 'REJECTED' | 'SUSPENDED' | 'ARCHIVED';
export type BookingStatus = 'CONFIRMED' | 'CHECKED_IN' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
export type PaymentStatus = 'UNPAID' | 'PAID_AT_PROPERTY' | 'REFUNDED';

export interface LocalizedText {
  en: string;
  km: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  eyebrow: LocalizedText;
  imageUrl: string;
  resortCount: number;
  featured: boolean;
}

export interface ResortCardItem {
  id: string;
  slug: string;
  destinationSlug: string;
  destinationName: LocalizedText;
  name: LocalizedText;
  categories: string[];
  imageUrl: string;
  imageAlt: LocalizedText;
  rating: number;
  reviewCount: number;
  nightlyPriceUsd: number; // Numeric USD only
  topAmenities: LocalizedText[];
  status: 'APPROVED'; // Only approved resorts appear in public lists
  paymentMode: 'PAY_AT_PROPERTY';
  remainingRoomsHint?: number;
  isNew?: boolean;
}
```
