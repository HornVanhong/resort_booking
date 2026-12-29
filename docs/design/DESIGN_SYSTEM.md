# Design System — Resort Booking Cambodia

> **Status:** Approved Baseline — Option 4 Hybrid (Tonlé Editorial × Bayon Discovery)  
> **Target Stack:** Angular 21 (standalone, Signals, Router, Reactive Forms) · Tailwind CSS 3.4  
> **Locales:** English (`en`) · Khmer (`km`)  
> **Currency & Payment:** USD (`$`) only · Pay at property  
> **Accessibility Target:** WCAG 2.2 AA (`NFR-004`)

---

## 1. Brand Identity & Visual Direction

### Brand Essence
- **Working Brand Name:** `Resort Escape Cambodia`
- **Wordmark Treatment:** `resort` (bold `#1B3B2F`) + `escape` (medium `#8C6E41` / `#D7B477` on dark), small tracked sub-label `CAMBODIA` (`en`) or localized tagline (`ស្វែងរកទីកន្លែងសម្រាកកាយនៅកម្ពុជា` in `km`). Keep the `resortescape` wordmark consistent across locales.
- **Logo Mark (`36×36px`):** Organic leaf/droplet silhouette (`border-radius: 50% 50% 50% 6px`) filled in deep palm forest (`#1B3B2F`) with a refined italic serif `r` or minimalist Khmer arch mark in warm brass (`#E8CFA0`). Avoid literal temple clipart.
- **Visual Mood:** *"Still water, teak wood, warm limestone, unhurried light."*
- **Hybrid Role Split:**
  - **Tonlé Editorial (Concept A)** owns the **brand voice, palette, typography, header/footer elegance, hero drama, and generous whitespace**.
  - **Bayon Discovery (Concept B)** owns **category navigation, sticky pill search ergonomics, crisp `4:3` card ratios, filters, and high-clarity USD price comparison**.

### Photography Art Direction
- Natural golden-hour or soft overcast tropical lighting; avoid harsh flash, heavy HDR, or oversaturated blues.
- Featured materials: teak timber, woven rattan, limestone/travertine, linen, infinity pools, lotus ponds, dense jungle palms, calm rivers.
- Aspect ratios (locked with CSS `aspect-*` to prevent CLS):
  - Homepage hero: full-bleed `min-h-[540px] max-h-[680px]` (landscape `≥ 16:9`)
  - Destination cards: `4/3` or asymmetric mosaic (`min-h-[340px]` desktop)
  - Resort cards (vertical & horizontal thumbnail): `4/3`
  - Room type cards: `16/10`
  - Gallery main photo: `16/10`; gallery secondary tiles: `4/3`
- **Scrim Rule:** Any white text over photography requires a gradient overlay ensuring **≥ 4.5:1** contrast (`rgba(16, 36, 28, 0.78)` at text origin fading to `rgba(16, 36, 28, 0.12)`).
- **Placeholder / Local Image Strategy:** In static UI, use reliable curated high-resolution resort photography URLs or local assets under `apps/web/src/assets/images/` with graceful muted gradient fallback backgrounds (`bg-forest-800` / `bg-cream-100`) and descriptive bilingual `alt_en` / `alt_km`.

### Brand Voice
- Calm, editorial, transparent, hospitable.
- Scarcity and status messaging stays factual and dignified (e.g., *"2 rooms left for your dates"* in muted terracotta). Never use flashing countdown timers, pop-up pressure widgets, or fake urgency.

---

## 2. Color Palette & Contrast Tokens

Preserves compatibility with the starter colors (`forest: #244b3a`, `cream: #f6f4ed`, `gold: #d7b477`) while establishing full semantic tokens verified for WCAG 2.2 AA contrast.

### Core & Semantic Palette

| Role | CSS Variable | Hex | Contrast & Usage |
|---|---|---|---|
| Forest 900 | `--rb-forest-900` | `#122820` | Footer background, deepest scrim anchor |
| Forest 800 (Primary) | `--rb-forest-800` | `#1B3B2F` | Primary buttons, display headings, active borders (`12.2:1` on `#FFFFFF`, `11.1:1` on `#F7F3EB`) |
| Forest 700 (Hover) | `--rb-forest-700` | `#244B3A` | Primary button hover (matches existing starter `forest`) |
| Forest 600 | `--rb-forest-600` | `#2F5D50` | Active category icon tint, secondary accents |
| Forest 100 | `--rb-forest-100` | `#E3EEE8` | `CONFIRMED` / `PAID_AT_PROPERTY` bg, date-range fill, pay-at-property notice bg |
| Brass 700 (Text-safe) | `--rb-brass-700` | `#7A5D30` | Small brass text/eyebrows on light surfaces (`5.4:1` on `#FFFFFF`, `4.9:1` on `#F7F3EB`) |
| Brass 500 (Accent) | `--rb-brass-500` | `#B8925A` | Borders, underlines, focus rings, large decorative italics on dark cream |
| Brass 300 (Dark BG) | `--rb-brass-300` | `#D7B477` | Hero CTA bg & italic display accent on dark forest (`8.9:1` vs `#1B3B2F`) |
| Brass 100 | `--rb-brass-100` | `#F5ECDA` | Soft highlight wash |
| Cream 50 (Canvas) | `--rb-cream-50` | `#F7F3EB` | Main page canvas |
| Cream 100 | `--rb-cream-100` | `#EFEAE0` | Alternating editorial sections, input wells |
| Cream 200 (Border) | `--rb-cream-200` | `#E6E0D4` | Default card & section hairline border |
| Border Strong | `--rb-border-strong` | `#C9C1B2` | Inputs, outline buttons, inactive dividers |
| Surface | `--rb-surface` | `#FFFFFF` | Cards, header, search bar, popovers, modals |
| Ink 900 (Body) | `--rb-ink-900` | `#1E2923` | Primary body copy (`14.4:1` on `#FFFFFF`) |
| Ink 600 (Muted) | `--rb-ink-600` | `#5A665F` | Metadata, labels, captions (`5.9:1` on `#FFFFFF`, `5.3:1` on `#F7F3EB`) |
| Ink 500 (Placeholder) | `--rb-ink-500` | `#6F7B74` | Input placeholder text only |
| Terracotta | `--rb-terracotta` | `#A8553B` | Low-inventory hint (*"Only 2 left"*), saved heart active fill |
| Success | `--rb-success` / bg | `#1D5740` / `#E3EEE8` | `CONFIRMED`, `PAID_AT_PROPERTY`, instant confirmation |
| Warning | `--rb-warning` / bg | `#7D5717` / `#F8EFD9` | `UNPAID`, `PENDING_APPROVAL` |
| Info | `--rb-info` / bg | `#1D4E61` / `#E4EEF2` | `CHECKED_IN`, informational callouts |
| Danger | `--rb-danger` / bg | `#9C3D32` / `#FAE7E4` | `CANCELLED`, `NO_SHOW`, destructive buttons, form errors |

---

## 3. Ready-to-Paste `tailwind.config.js` (Tailwind CSS 3.4)

```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1B3B2F',
          900: '#122820',
          800: '#1B3B2F',
          700: '#244B3A',
          600: '#2F5D50',
          100: '#E3EEE8',
        },
        brass: {
          DEFAULT: '#B8925A',
          700: '#7A5D30',
          500: '#B8925A',
          300: '#D7B477',
          100: '#F5ECDA',
        },
        cream: {
          DEFAULT: '#F7F3EB',
          50: '#F7F3EB',
          100: '#EFEAE0',
          200: '#E6E0D4',
        },
        border: {
          DEFAULT: '#E6E0D4',
          strong: '#C9C1B2',
        },
        ink: {
          DEFAULT: '#1E2923',
          900: '#1E2923',
          600: '#5A665F',
          500: '#6F7B74',
        },
        terracotta: '#A8553B',
        status: {
          success: '#1D5740',
          'success-bg': '#E3EEE8',
          warning: '#7D5717',
          'warning-bg': '#F8EFD9',
          info: '#1D4E61',
          'info-bg': '#E4EEF2',
          danger: '#9C3D32',
          'danger-bg': '#FAE7E4',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Noto Serif Khmer"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', '"Noto Sans Khmer"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        control: '10px',
        pill: '9999px',
      },
      boxShadow: {
        search: '0 18px 40px -16px rgba(27, 59, 47, 0.16)',
        card: '0 6px 24px -12px rgba(27, 59, 47, 0.10)',
        sticky: '0 14px 32px -18px rgba(27, 59, 47, 0.22)',
        popover: '0 16px 36px -12px rgba(18, 40, 32, 0.20)',
      },
      maxWidth: {
        page: '1280px',
        editorial: '1120px',
      },
      transitionTimingFunction: {
        luxury: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
```

### CSS Custom Properties & Khmer Safety (`styles.css`)

```css
:root {
  color-scheme: light;
  --rb-forest-900: #122820;
  --rb-forest-800: #1b3b2f;
  --rb-forest-700: #244b3a;
  --rb-forest-600: #2f5d50;
  --rb-forest-100: #e3eee8;
  --rb-brass-700: #7a5d30;
  --rb-brass-500: #b8925a;
  --rb-brass-300: #d7b477;
  --rb-brass-100: #f5ecda;
  --rb-cream-50: #f7f3eb;
  --rb-cream-100: #efeae0;
  --rb-cream-200: #e6e0d4;
  --rb-border-strong: #c9c1b2;
  --rb-surface: #ffffff;
  --rb-ink-900: #1e2923;
  --rb-ink-600: #5a665f;
  --rb-ink-500: #6f7b74;
  --rb-terracotta: #a8553b;
}

/* Locale-aware typography safety */
:lang(km) {
  font-family: 'Noto Sans Khmer', system-ui, sans-serif;
  letter-spacing: 0 !important;
  text-transform: none !important;
}
:lang(km) .font-display,
:lang(km) h1,
:lang(km) h2,
:lang(km) h3 {
  font-family: 'Noto Serif Khmer', Georgia, serif;
  line-height: 1.48;
  letter-spacing: 0 !important;
}
:lang(km) em {
  font-style: normal;
}

.tabular-price {
  font-variant-numeric: tabular-nums;
}

/* Focus ring utility baseline */
.rb-focus {
  @apply focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 4. English & Khmer Typography

### Google Fonts Import (`apps/web/src/index.html`)
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Sans+Khmer:wght@400;500;600;700&family=Noto+Serif+Khmer:wght@500;600&family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap"
  rel="stylesheet"
/>
```

### Type Scale

| Role | English (`en`) | Khmer (`km`) | Weight | Family |
|---|---|---|---|---|
| Hero `H1` | `clamp(42px, 5.5vw, 72px)` / `1.06` / `-0.025em` | `clamp(30px, 4vw, 48px)` / `1.45` / `0` | 500 | Display |
| Inner Page `H1` | `clamp(32px, 3.8vw, 48px)` / `1.12` / `-0.02em` | `clamp(26px, 3vw, 36px)` / `1.45` / `0` | 500 | Display |
| Section `H2` | `clamp(28px, 3vw, 40px)` / `1.16` / `-0.02em` | `clamp(22px, 2.5vw, 30px)` / `1.48` / `0` | 500 | Display |
| Card Title `H3` | `20px` / `1.28` / `-0.01em` | `18px` / `1.55` / `0` | 500–600 | Display / Sans |
| Eyebrow / Overline | `11px` / `1.3` / `0.18em` UPPER | `12px` / `1.6` / `0` normal | 700 | Sans |
| Body | `15px` / `1.65` | `15.5px` / `1.85` | 400 | Sans |
| UI / Meta | `13px` / `1.45` | `13.5px` / `1.7` | 500 | Sans |
| Caption / Badge | `11.5–12px` / `1.4` | `12–12.5px` / `1.65` | 600 | Sans |
| Price (Card) | `18px` / `1.15` / `tabular-nums` | `18px` / `1.2` / `tabular-nums` | 700 | Sans |
| Price (Summary) | `24px` / `1.1` / `tabular-nums` | `24px` / `1.2` / `tabular-nums` | 700 | Sans |

### Mandatory Bilingual Safety Rules
1. Update `document.documentElement.lang` (`'en'` or `'km'`) whenever the locale signal changes.
2. Never put `overflow: hidden` + tight fixed heights on single-line Khmer headings, buttons, or pills (avoids clipping Khmer stacked consonants `ជើងអក្សរ` and vowel signs).
3. Never apply `italic`, `uppercase`, or `letter-spacing` to Khmer text.
4. Design buttons, tabs, and nav links for **15–30% longer Khmer labels** without clipping or awkward mid-word breaks.
5. Format all USD prices uniformly using `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 })` (show `.00` on booking totals/snapshots; omit `.00` on clean resort-card marketing rates).

---

## 5. Spacing, Borders, Shadows, Grid & Motion

- **Base spacing unit:** `4px`. Preferred steps: `4, 8, 12, 16, 20, 24, 32, 48, 64, 96px`.
- **Section vertical rhythm:**
  - Editorial homepage sections: `py-12 md:py-16 lg:py-24`
  - App/search/booking sections: `py-8 md:py-10 lg:py-12`
- **Container:** `max-w-page mx-auto px-4 sm:px-6 lg:px-10` (caps content at `1280px`; hero & footer bleed full-width).
- **Grid:**
  - Mobile (`< 640px`): 4 columns, `gap-4`
  - Tablet (`640px–1023px`): 8 columns, `gap-5`
  - Desktop (`≥ 1024px`): 12 columns, `gap-6`
- **Radius Discipline:**
  - Pills, buttons, chips, badges: `rounded-pill` (`9999px`)
  - Cards, galleries, modals, floating search bar: `rounded-card` (`14px`)
  - Inputs, selects, dropdown segments: `rounded-control` (`10px`)
- **Borders vs. Shadows:** Default cards use `1px solid #E6E0D4` hairlines. Reserve shadows for floating elevation (`shadow-search`, `shadow-sticky`, `shadow-popover`).
- **Motion:** `180ms` hover/border/color, `260ms` drawer/modal slide & fade with `cubic-bezier(0.22, 1, 0.36, 1)`. Zero layout-shifting animations. Respect `prefers-reduced-motion`.
- **Touch Targets:** Minimum `44 × 44px` on all mobile buttons, icon toggles, stepper controls, and pagination links.

---

## 6. Iconography

- Use a single consistent minimalist stroke icon set (e.g., **Lucide** inline SVGs — `stroke-width: 1.6`, `stroke-linecap: round`, `stroke-linejoin: round`). Avoid mixing filled emoji icons with thin line icons in production UI.
- Sizes: `16px` inline badges/meta, `18px` buttons/inputs, `20px` category rail & amenities, `24px` section accents/mobile nav.
- Mark decorative icons `aria-hidden="true"`; provide `aria-label` on icon-only buttons (heart, close, menu, copy, chevron).

---

## 7. Reusable UI Component Specifications (Angular 21)

Place shared primitives under `apps/web/src/app/shared/ui/`. Use standalone components, signal inputs/outputs (`input()`, `output()`, `computed()`), and modern control flow (`@if`, `@for`).

| Component | Selector | Key Inputs / Variants | States & Accessibility |
|---|---|---|---|
| **Button** | `rb-button` | `variant`: `'primary' \| 'accent' \| 'secondary' \| 'ghost' \| 'danger'`; `size`: `'sm' \| 'md' \| 'lg'`; `loading: boolean`; `fullWidth: boolean` | Default, hover, active, disabled (`opacity-50 pointer-events-none`), loading spinner (`aria-busy="true"`), `.rb-focus`. |
| **Badge** | `rb-badge` | `kind`: `'booking' \| 'payment' \| 'promo' \| 'neutral'`; `value`: enum string | Always render **booking status** (`CONFIRMED`, `CHECKED_IN`, `COMPLETED`, `CANCELLED`, `NO_SHOW`) and **payment status** (`UNPAID`, `PAID_AT_PROPERTY`, `REFUNDED`) as separate badges. Include text label (never color-only). |
| **Header** | `rb-header` | `variant`: `'default' \| 'compact'` | Sticky `76px` desktop / `64px` mobile, white `/95` + blur + hairline bottom border. Mobile drawer traps focus & closes on `Escape`. |
| **Footer** | `rb-footer` | none (reads `LocaleService`) | Deep forest `#122820`, 4-col desktop → 2-col tablet → 1-col mobile. Repeats locale switcher. |
| **Search Bar** | `rb-search-bar` | `variant`: `'hero' \| 'compact' \| 'mobile'` | Destination autocomplete, `[check_in, check_out)` range trigger, guests & rooms stepper, submit CTA. Validates `checkOut > checkIn` with inline bilingual error. |
| **Date Range Picker** | `rb-date-range-picker` | `checkIn`, `checkOut`, `minDate` | Desktop popover (`shadow-popover`); mobile full-height sheet. Highlights nights in `forest-100`, displays night count (`3 nights`). Arrow-key navigable. |
| **Guest Stepper** | `rb-guest-stepper` | `adults`, `children`, `rooms` | Accessible `+/-` buttons (`44×44px`), enforces `adults >= 1` and `rooms >= 1`. |
| **Category Rail** | `rb-category-rail` | `categories`, `activeSlug` | Horizontal scroll strip with thin icons (All, Island, Riverside, Jungle, Heritage, Wellness, Pool Villa, Highlands). Active state: `#1E2923` text + `2px` `#1B3B2F` bottom bar. Scroll arrows on desktop overflow. |
| **Resort Card** | `rb-resort-card` | `layout`: `'vertical' \| 'horizontal'`, `resort`, `nights?`, `saved` | `4:3` image with aspect lock & shimmer skeleton; optional top-left pill (`Pay at property` / `Only 2 left`); heart toggle (`aria-pressed`); serif title; location; rating (`★ 4.9`); amenities; tabular USD price `/ night` (+ optional total for stay). |
| **Room Card** | `rb-room-card` | `roomType`, `availableCount`, `nights`, `selectedQty` | `16:10` image, bilingual room name, bed/occupancy/area specs, remaining count, nightly USD rate + stay total, quantity selector, `Select` / `Selected` button. |
| **Price Summary** | `rb-price-summary` | `lineItems`, `subtotal`, `discount`, `total`, `paymentNote` | Sticky card on desktop (`top-[104px]`), bottom summary trigger on mobile. Shows transparent USD breakdown + `"Pay at property — no online payment"` notice. |
| **Filter Chip** | `rb-filter-chip` | `label`, `removable` | Removable pill with `×` (`aria-label="Remove <label> filter"`). |
| **Modal / Drawer** | `rb-modal`, `rb-drawer` | `open`, `title`, `size` | Focus trap, `Escape` closes, restores opener focus, `role="dialog" aria-modal="true"`. |
| **Skeleton & Empty** | `rb-skeleton`, `rb-empty-state` | `shape`, `title`, `message`, `actionLabel` | Matches exact card heights to avoid layout shift; always provides recovery action (`Reset filters` / `Retry`). |
| **Toast** | `rb-toast` | `type`: `'success' \| 'error' \| 'info'` | `role="status"` / `aria-live="polite"`; auto-dismiss `5s` (pauses on hover/focus). |
