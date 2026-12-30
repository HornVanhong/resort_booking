# Phase 2 — Component Specification (Angular 21 & Tailwind CSS 3.4)

> **Visual Baseline:** Phase 1.2 Option 4 Hybrid (`DESIGN_SYSTEM.md`)  
> **Architecture:** Angular 21 standalone components · Signals (`signal`, `computed`, `input`, `output`) · `@if` / `@for` · Typed Reactive Forms · Tailwind CSS 3.4  
> **No new UI libraries required** (preserve lightweight bundle & strict accessibility control).

---

## 1. Existing Phase 1.2 Components Reused As-Is (or Lightly Extended)

| Component | Path | Phase 2 Reuse / Minimal Extension |
|---|---|---|
| `rb-header` | `shared/ui/header/rb-header.component.ts` | Reused unchanged on all Phase 2 routes. |
| `rb-footer` | `shared/ui/footer/rb-footer.component.ts` | Reused unchanged on all Phase 2 routes. |
| `rb-brand` / `rb-language` | `shared/ui/brand.component.ts` | Reused unchanged (switches `/en ↔ /km` preserving query/fragment). |
| `rb-button` | `shared/ui/button/rb-button.component.ts` | Extend `variant` input with `'secondary'` (white outline `border-border-strong text-forest hover:bg-cream-100`) and `'danger'` (outline `border-status-danger/40 text-status-danger hover:bg-status-danger-bg`). |
| `rb-badge` | `shared/ui/badge/rb-badge.component.ts` | Add optional `tone = input<'neutral' \| 'success' \| 'warning' \| 'info' \| 'danger'>('neutral')` for separate booking & payment status pills. |
| `rb-category-rail` | `shared/ui/category-rail/rb-category-rail.component.ts` | Reused on `/:locale/resorts`. Apply `MIN-01` fix (`scrollWidth - 8` threshold). |
| `rb-search-bar` | `shared/ui/search-bar/rb-search-bar.component.ts` | Add `variant = input<'hero' \| 'compact'>('hero')` and optional `initialSync` from URL query params on `/resorts`. Keep default `hero` behavior identical on homepage. |
| `rb-calendar` | `shared/ui/search-bar/rb-calendar.component.ts` | Reused by compact search bar and resort-detail inline date adjuster. |
| `rb-resort-card` | `shared/ui/resort-card/rb-resort-card.component.ts` | Add `layout = input<'vertical' \| 'horizontal'>('vertical')`, optional `nights = input<number | null>(null)` for estimated total display, and `link = input<string | any[] | null>(null)` to route cleanly to `/:locale/resorts/:slug`. Apply `MIN-02` spacing (`gap-3` between amenities & price). |
| `rb-photo` | `shared/ui/photo.component.ts` | Reused across listing thumbnails, 5-photo gallery, lightbox, room cards, and booking summaries (retains fallback background & `alt`). |
| `rb-icon` | `shared/ui/icon.component.ts` | Extend inline stroke `paths` map with: `filter`, `sort`, `bed`, `maximize`, `wifi`, `coffee`, `waves`, `sparkles`, `utensils`, `car`, `shield`, `copy`, `share`, `printer`, `alert`, `chevronDown`, `lock`. |

---

## 2. New Phase 2 Reusable Components (`apps/web/src/app/shared/ui/`)

### 2.1 `rb-breadcrumb` (`breadcrumb/rb-breadcrumb.component.ts`)
- **Inputs:** `items = input.required<readonly { label: string; link?: any[]; queryParams?: Record<string, string> }[]>()`
- **Markup:** `<nav [attr.aria-label]="t('breadcrumb')"><ol class="flex flex-wrap items-center gap-1.5 text-[13px] text-ink-600">`
- **Behavior:** Last item rendered as plain text with `aria-current="page"` (`text-forest font-medium`). Separator chevron `aria-hidden="true"`. Wraps gracefully on `375px` Khmer without clipping.

### 2.2 `rb-filter-panel` (`filter-panel/rb-filter-panel.component.ts`)
- **Used in:** Phase 2A desktop sidebar AND inside mobile `rb-filter-drawer` (single source of truth).
- **Inputs:** `destinations`, `categories`, `amenities`, `priceBounds`, `value` (filter state), `counts` (matching sample count map), `activeCount`.
- **Outputs:** `change = output<ListingFilters>()`, `reset = output<void>()`.
- **Sub-sections:**
  - Destination checkboxes (`aria-label` includes count)
  - Price range USD: 3 quick preset pills (`Under $150`, `$150–$220`, `$220+`) + `minUsd` / `maxUsd` number inputs (validated: `min <= max`, `>= 0`)
  - Category pills/checkboxes
  - Amenities checkboxes
  - Informational non-interactive row: `Pay at property only (USD)`
- **Tailwind spec:** Clean `divide-y divide-cream-200`, `min-h-[44px]` touch rows, forest checked accent (`accent-forest-800`), `.rb-focus`.

### 2.3 `rb-filter-chip` (`filter-chip/rb-filter-chip.component.ts`)
- **Inputs:** `label = input.required<string>()`, `removeLabel = input.required<string>()`
- **Output:** `remove = output<void>()`
- **Style:** `inline-flex items-center gap-1.5 rounded-pill bg-cream-100 border border-cream-200 px-3.5 py-1.5 text-[13px] text-forest font-medium min-h-[36px] md:min-h-[34px] hover:border-border-strong` (44px touch target padding on mobile via button area).

### 2.4 `rb-pagination` (`pagination/rb-pagination.component.ts`)
- **Inputs:** `page = input.required<number>()`, `totalPages = input.required<number>()`
- **Output:** `pageChange = output<number>()`
- **Behavior:** Previous / page buttons / Next (`min-w-[44px] min-h-[44px] rounded-full`). Active page: `bg-forest text-white aria-current="page"`. Disabled Prev/Next at bounds. Hidden cleanly when `totalPages() <= 1`.

### 2.5 `rb-empty-state` & `rb-skeleton-card` (`feedback/`)
- **`rb-empty-state`:** Inputs `title`, `description`, `actionLabel`, `icon`. Centered cream card with icon ring, serif `<h2>`, muted guidance copy, primary forest reset button.
- **`rb-skeleton-card`:** Input `layout = input<'vertical' | 'horizontal'>('horizontal')`. Pure Tailwind `bg-cream-100` blocks with gentle `motion-safe:animate-pulse` matching exact `rb-resort-card` dimensions to eliminate CLS.

### 2.6 `rb-drawer` (`drawer/rb-drawer.component.ts`)
- **Built on:** Native `<dialog>` (mirroring Phase 1.2 `rb-header` drawer pattern — proven focus trap & `Escape` handling!).
- **Inputs:** `title`, `side = input<'right' | 'bottom'>('bottom')`.
- **Outputs:** `closed = output<void>()`.
- **Slots:** Header (title + `44×44px` close button), scrollable body (`ng-content`), optional sticky footer (`ng-content select="[drawerFooter]"`).
- **Accessibility:** `role` native dialog semantics, `Tab`/`Shift+Tab` trap, `Escape` closes, returns focus to trigger element, locks body scroll via existing `body:has(dialog[open])`.

### 2.7 `rb-gallery` & `rb-lightbox` (`gallery/`)
- **`rb-gallery`:**
  - Inputs: `images = input.required<readonly GalleryImage[]>()`.
  - Output: `openAt = output<number>()`.
  - Desktop (`≥ 1024px`): 5-tile asymmetric mosaic (`grid-cols-4 grid-rows-2 gap-3 rounded-card overflow-hidden`, first tile `col-span-2 row-span-2`). Every tile is a native `<button>` with descriptive bilingual `alt` + `.rb-focus`.
  - `< 1024px`: Horizontal scroll-snap carousel (`snap-x snap-mandatory`), frosted corner counter (`1 / 5`).
- **`rb-lightbox`:**
  - Built on native `<dialog>` with dark `bg-forest-900/95` backdrop.
  - Controls: Close (`Escape`), Previous (`ArrowLeft`), Next (`ArrowRight`), counter (`2 / 5`), bilingual caption below image. All buttons `44×44px`, high-contrast white/cream icons with `.rb-focus`.

### 2.8 `rb-room-card` (`room-card/rb-room-card.component.ts`)
- **Inputs:** `room`, `nights`, `quantity`, `selected = input(false)`.
- **Outputs:** `select = output<void>()`, `quantityChange = output<number>()`.
- **Layout:** `grid md:grid-cols-[240px_1fr] lg:grid-cols-[220px_1fr_190px]` inside `rounded-card bg-white border transition-colors` (`border-forest border-2 ring-1 ring-forest/10` when `selected()`).
- **Details:** `16:10` photo, serif/sans room heading, specs row (`maxGuests`, `bedType`, `areaSqm`), room amenities, calm neutral prototype label (`Sample room type`), tabular USD rate/night + `est. for N nights`, quantity `<select>` (`1..3`), `Select room` / `Selected` button (`aria-pressed`).

### 2.9 `rb-price-summary` (`price-summary/rb-price-summary.component.ts`)
- **Inputs:** `resort?`, `room?`, `checkIn?`, `checkOut?`, `nights`, `guests`, `rooms`, `subtotalUsd`, `discountUsd = 0`, `totalUsd`, `mode = input<'estimate' | 'review' | 'snapshot'>('estimate')`, `ctaLabel?`, `ctaDisabled = false`, `loading = false`.
- **Outputs:** `cta = output<void>()`.
- **Rules:**
  - Always display USD with `tabular-price` and `minimumFractionDigits: 2, maximumFractionDigits: 2` on totals (`$855.00`).
  - Always show soft `bg-forest-100` notice: `"Pay at property · No online payment"`.
  - When `mode() !== 'estimate'`, render separate `rb-badge` pills: booking status (`SIMULATED`) + payment status (`UNPAID · Pay at property`).

### 2.10 `rb-stepper` (`stepper/rb-stepper.component.ts`)
- **Inputs:** `steps = input.required<readonly { id: string; label: string }[]>()`, `activeIndex = input.required<number>()`.
- **Accessibility:** `<ol aria-label="Booking progress">` with `aria-current="step"` on active item. Completed steps display check icon (`bg-forest-100 text-status-success`). Active: `bg-forest text-white`. Upcoming: `bg-cream-100 text-ink-600`.

### 2.11 `rb-toast` (`toast/rb-toast.component.ts`)
- **Inputs / Service:** Lightweight signal-driven `ToastService` (`show(message, tone)`).
- **Accessibility:** `role="status" aria-live="polite"`, positioned bottom-center mobile / bottom-right desktop, auto-dismiss `4000ms` (pauses on hover/focus).

---

## 3. Core Services & Data Models (`apps/web/src/app/core/`)

### Extended Models (`marketplace.models.ts`)
```ts
export interface GalleryImage {
  url: string;
  alt: LocalizedText;
  caption?: LocalizedText;
}

export interface RoomTypeSample {
  id: string;
  slug: string;
  name: LocalizedText;
  description: LocalizedText;
  maxGuests: number;
  bedLabel: LocalizedText;
  areaSqm: number;
  sampleNightlyUsd: number;
  amenities: LocalizedText[];
  imageUrl: string;
  imageAlt: LocalizedText;
}

export interface ResortDetail extends Resort {
  address: LocalizedText;
  description: LocalizedText;
  checkInTime: string;   // e.g. '14:00'
  checkOutTime: string;  // e.g. '12:00'
  timezone: 'Asia/Phnom_Penh';
  coordinates: { lat: number; lng: number };
  transferNote: LocalizedText;
  policyNotes: LocalizedText[];
  gallery: GalleryImage[];
  amenitiesByGroup: { group: LocalizedText; items: LocalizedText[] }[];
  rooms: RoomTypeSample[];
}

export interface ListingFilters {
  destination: string;
  category: Category;
  minUsd: number | null;
  maxUsd: number | null;
  amenities: string[];
  sort: 'recommended' | 'price-asc' | 'price-desc' | 'rating-desc';
  page: number;
}

export interface SimulatedBookingDraft {
  resortSlug: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
  acknowledgedPrototype: boolean;
}

export interface SimulatedBookingSnapshot extends SimulatedBookingDraft {
  reference: string;          // Always prefixed 'SAMPLE-RBC-'
  createdAtIso: string;
  resortName: LocalizedText;
  resortAddress: LocalizedText;
  roomName: LocalizedText;
  imageUrl: string;
  nights: number;
  nightlyUsd: number;
  subtotalUsd: number;
  discountUsd: number;
  totalUsd: number;
  bookingStatus: 'SIMULATED';
  paymentStatus: 'UNPAID';
}
```

### Root-Scoped Draft Service (`booking-draft.service.ts`)
- Holds `draft = signal<SimulatedBookingDraft | null>(null)` and `lastSnapshot = signal<SimulatedBookingSnapshot | null>(null)` **in memory only** (never transmits over HTTP, never persists personal data beyond session memory unless explicitly cleared).
- Pure calculation helper (`calculateStayTotals`) uses integer cents arithmetic (`Math.round(rate * 100) * nights * rooms / 100`) to avoid floating-point drift in preview USD math (mirroring backend `BigDecimal` discipline).
- Generates deterministic/random `SAMPLE-RBC-YYYY-XXXX` codes strictly for preview display.

---

## 4. State Definitions Matrix

| State | Where | Visual & Copy Treatment |
|---|---|---|
| **Loading** | Phase 2A filter/sort/page change | `rb-skeleton-card` (`300ms` simulated delay; static under reduced motion) |
| **Empty results** | Phase 2A zero matches | `rb-empty-state` + `Reset filters` button |
| **Invalid search query** | Phase 2A malformed URL params | Inline calm danger banner + `Reset search` link |
| **Resort not found** | Phase 2B unknown `:slug` | Centered cream recovery card + `Explore all resorts` CTA |
| **No room selected** | Phase 2B summary sidebar | CTA disabled + muted helper `"Select a room below to continue"` |
| **Form validation error** | Phase 2C details/review | Red field ring (`ring-status-danger`), alert icon + bilingual text, focus jumps to first invalid control |
| **Simulated submit** | Phase 2C review → confirm | Brief `400ms` disabled loading spinner on `Simulate confirmation`, prevents double clicks |
| **Simulated cancellation** | Phase 2C confirmation | Modal clarifying preview only; sets local badge to `SIMULATED · CANCELLED` |

---

## 5. Non-Blocking Phase 1.2 Minor Polish Backlog

Carry these 5 non-blocking notes from [phase-1.2-final-visual-audit.md](../phase-1.2-final-visual-audit.md) safely without delaying Phase 2A–2C:

| ID | Component | Optional Polish | Recommended Timing |
|---|---|---|---|
| **MIN-01** | `rb-category-rail` | Bump scroll-end fade threshold from `scrollWidth - 2` to `scrollWidth - 8` and wait for settled scroll in E2E capture. | During Phase 2A reuse |
| **MIN-02** | `rb-resort-card` | Increase horizontal gap (`gap-3`) between amenities and USD price at `1024px` EN. | During Phase 2A reuse |
| **MIN-03** | Photography assets | Replace cooler/dimmer `kampot.jpg` & `samloem.jpg`; upgrade `hero-mobile.jpg` to show more pool & less shaded stairs. | Pre-production asset pass |
| **MIN-04** | Homepage hero caption | Optional lighter borderless ivory caption instead of `bg-forest-900/70` pill. | Optional future polish |
| **MIN-05** | Screenshot archiving | Store audit captures in separate folders (`phase-2a/`, `phase-2b/`, `phase-2c/`) so baselines are never overwritten. | Mandatory starting Phase 2A |
