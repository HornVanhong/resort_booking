# Codex Handover — Phase 1 Static UI Implementation

> **Project:** Resort Booking Cambodia (`apps/web`)  
> **Approved Direction:** Option 4 Hybrid — Concept A (*Tonlé Editorial*) + Concept B (*Bayon Discovery*)  
> **Current Phase:** **Phase 1 — Design System, Public Layout & Homepage**  
> **Status:** Ready for Codex implementation (after owner authorizes start)

---

## 1. Strict Guardrails (Do Not Violate)

1. **Scope limit:** Implement **Phase 1 only** (Design System, Public Layout, Homepage). Do **not** build full Search/Listing, Resort Details, Booking Checkout, Auth, Owner, or Admin pages yet — leave clean placeholder routes linking gracefully or showing Phase-2 stub notices until owner approval.
2. **Do not modify:**
   - `apps/api/` (backend code)
   - `apps/api/src/main/resources/db/migration/` (Flyway migrations)
   - `docs/requirements/*` (existing Draft approval statuses)
   - `.claude/hooks/*`, `.codex/hooks/*`, `.githooks/*`
3. **Architecture & Product Rules (from `AGENTS.md`):**
   - Angular 21 standalone components, Signals (`signal`, `computed`, `input`, `output`), `@if`/`@for`, Router, Reactive Forms, Tailwind CSS **3.4** (do **not** upgrade to Tailwind 4).
   - **USD pricing only** (`$`).
   - **Pay-at-property only** — zero credit card, KHQR, ABA PayWay, or online payment UI.
   - Do **not** hard-code UI text in templates; keep all copy in `en`/`km` translation catalogs.
   - Mirror schema shapes from `V1__initial_schema.sql` and `API_DESIGN.md` in TypeScript interfaces.

---

## 2. Design References (Read First)

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — Colors, Tailwind 3.4 config, `styles.css` Khmer safety rules, type scale, radii, shadows, motion, and component specs.
- [UI_UX_DESIGN_SPECIFICATION.md](UI_UX_DESIGN_SPECIFICATION.md) — Approved Option 4 hybrid architecture, homepage section order, responsive matrix, and mock data schema.
- [mockups/option4-hybrid-system-and-pages.html](mockups/option4-hybrid-system-and-pages.html) — Open in a browser to visually verify the approved Option 4 hybrid tokens, EN/KM rendering, homepage, and component states.
- [mockups/homepage-concepts-comparison.html](mockups/homepage-concepts-comparison.html) — Background archive showing Concept A vs. B vs. C.

---

## 3. Phase 1 Implementation Tasks

### Task 1 — Design System & Fonts
**Files:**
- `apps/web/tailwind.config.js`
- `apps/web/src/styles.css`
- `apps/web/src/index.html`

**Do:**
1. Replace `tailwind.config.js` with the exact Tailwind 3.4 configuration in `DESIGN_SYSTEM.md` §3.
2. Add Google Fonts (`Playfair Display`, `DM Sans`, `Noto Serif Khmer`, `Noto Sans Khmer`) with `preconnect` and `display=swap` in `index.html`.
3. Update `styles.css` with CSS custom properties, `:lang(km)` typography safety rules (no italics, no uppercase, zero letter-spacing, generous line-height), `.tabular-price`, `.rb-focus`, and `prefers-reduced-motion`. Remove obsolete one-off starter CSS once components use Tailwind utilities cleanly.

---

### Task 2 — Localization (`/en` & `/km`) & Mock Data Layer
**Files:**
- `apps/web/src/app/core/i18n/locale.service.ts`
- `apps/web/src/app/core/i18n/translations.en.ts`
- `apps/web/src/app/core/i18n/translations.km.ts`
- `apps/web/src/app/core/models/marketplace.models.ts`
- `apps/web/src/app/core/services/mock-marketplace.service.ts`
- `apps/web/src/app/app.routes.ts`

**Do:**
1. Create `LocaleService` using Signals (`locale`, `isKhmer`, `t()`), syncing `document.documentElement.lang` (`'en'` | `'km'`) on every route change.
2. Support locale-prefixed routing:
   - `/` → redirects to `/en`
   - `/:locale` (matcher allowing only `'en' | 'km'`) → child routes: `''` (Home), `'resorts'` (Phase 2 placeholder using shared header/footer).
   - Language switcher swaps `/en ↔ /km` while preserving path & query params.
3. Author complete, natural **English and Khmer** copy for every label, heading, placeholder, aria-label, badge, button, error message, and footer link used in Phase 1.
4. Implement typed `MockMarketplaceService` returning realistic Cambodian data:
   - 6 destinations (Koh Rong, Kampot, Siem Reap, Kep, Koh Rong Samloem, Mondulkiri) with bilingual names, taglines, eyebrows, resort counts, and curated image URLs (with fallback background classes).
   - 8 categories (`all`, `island`, `riverside`, `jungle`, `heritage`, `wellness`, `pool-villa`, `highlands`).
   - 6 approved resorts (`status: 'APPROVED'`, `paymentMode: 'PAY_AT_PROPERTY'`, numeric `nightlyPriceUsd` in USD, bilingual names & amenities, ratings, review counts, optional `remainingRoomsHint` or `isNew`).
   - Client-side favorite toggling via Signal (`Set<string>` stored in memory / optional `localStorage` guarded for browser context).

---

### Task 3 — Reusable Core UI Primitives
**Files (`apps/web/src/app/shared/ui/`):**
- `button/rb-button.component.ts`
- `badge/rb-badge.component.ts`
- `search-bar/rb-search-bar.component.ts` (hero floating variant; destination select/input, check-in/check-out date inputs validating `checkOut > checkIn`, guests & rooms stepper popover)
- `category-rail/rb-category-rail.component.ts` (horizontal scrollable strip with consistent SVG line icons)
- `resort-card/rb-resort-card.component.ts` (vertical card supporting `4:3` image lock, fallback bg, promo pill, favorite heart button with `aria-pressed`, serif title, location, rating, amenities, tabular USD price)
- `header/rb-header.component.ts` (sticky 3-zone header + accessible mobile slide-over drawer)
- `footer/rb-footer.component.ts` (deep forest `#122820` 4-column responsive footer)

**Do:**
- Keep components standalone, strictly typed, lightweight, and reusable for Phase 2.
- All interactive elements must support keyboard focus (`.rb-focus`), semantic HTML (`<button>`, `<a>`, `<nav>`, `<main>`, `<footer>`), and `44×44px` minimum mobile hit targets.
- Render icons as clean inline SVGs (`stroke-width: 1.6`, `aria-hidden="true"` when decorative).

---

### Task 4 — Public Layout & Approved Option 4 Homepage
**Files:**
- `apps/web/src/app/app.component.ts` (shell with `<rb-header>`, `<router-outlet>`, `<rb-footer>`)
- `apps/web/src/app/features/home/home.component.ts`
- `apps/web/src/app/features/resorts/resort-list.component.ts` (keep styled with new tokens + query-param echo so homepage search/category links visibly work without building full Phase 2 search yet)

**Homepage sections (exact order from `UI_UX_DESIGN_SPECIFICATION.md` §4.1):**
1. Full-bleed hero with infinity-pool photo, left scrim, eyebrow, Playfair/Noto Serif Khmer `H1`, subtitle, brass `Explore resorts →` CTA, and bottom-right editorial caption (`01 / 04 · Koh Rong Archipelago`).
2. Floating horizontal `rb-search-bar` overlapping hero bottom edge (`-mt-8`, submits to `/:locale/resorts` with query params `destination`, `checkIn`, `checkOut`, `guests`, `rooms`; inline error if `checkOut <= checkIn`).
3. `rb-category-rail` live-filtering the Featured Stays section via Signal.
4. Destinations mosaic (`#destinations`): asymmetric 3-card primary row (Koh Rong, Kampot, Siem Reap) + secondary 3-card compact row (Kep, Koh Rong Samloem, Mondulkiri).
5. Featured Approved Stays (`3-column` desktop / `2-column` tablet / `1-column` mobile `rb-resort-card` grid, 6 resorts filtered by category).
6. Editorial Promise Band (`#promise`, 50/50 split on `#EFEAE0`): serene vertical photography + 4 concise trust pillars (Admin-verified, Transparent USD, Pay at property, Instant confirmed inventory).
7. Owner Invitation Banner (`bg-forest-800 rounded-card`).

---

## 4. Phase 1 Acceptance Criteria

- [ ] **Visual fidelity:** Matches Option 4 hybrid (Concept A editorial homepage + Concept B category rail & card ergonomics) using exact `#1B3B2F`, `#F7F3EB`, `#B8925A`, `#D7B477`, `#1E2923` tokens.
- [ ] **Complete EN/KM parity:** Navigating to `/en` and `/km` switches *every* visible string, updates `<html lang>`, preserves path & query params, and shows zero clipped Khmer diacritics, zero Khmer italics, and zero broken letter-spacing.
- [ ] **USD & pay-at-property only:** All rates display in USD with `tabular-nums`; zero payment gateway/card/KHQR elements exist.
- [ ] **Working static interactions:** Search bar validates `checkOut > checkIn` and navigates to `/:locale/resorts?...`; category rail filters featured stays; heart toggle updates saved state (`aria-pressed`); mobile nav drawer opens/closes cleanly with `Escape` and keyboard focus.
- [ ] **Responsive layouts:** Clean rendering with zero horizontal overflow at `375px`, `768px`, `1280px`, and `1440px` in **both** `en` and `km`.
- [ ] **Accessibility (WCAG 2.2 AA basics):** Proper heading hierarchy (`h1` → `h2` → `h3`), contrast ≥ `4.5:1` on text overlays & buttons, visible `.rb-focus` rings, bilingual `alt` text, `aria-label` on icon-only controls.
- [ ] **Unit tests:** Basic Vitest tests covering `LocaleService`, date validation in `rb-search-bar`, category filtering on `HomeComponent`, and favorite toggle in `rb-resort-card`.

---

## 5. Verification Steps (Run Before Requesting Review)

```bash
cd apps/web
npm run build
npm run test
```

If Playwright browsers are available, also capture and inspect screenshots at:
- `/en` and `/km` at `375×812` (mobile), `768×1024` (tablet), `1280×800` (desktop), and `1440×900` (wide).
- Mobile navigation drawer open state.
- Search bar validation error state (`checkOut <= checkIn`).

Verify **no files outside `apps/web/` (and `TODO.md` / `DONE.md` if tracking tasks)** were modified.

---

## 6. Deferred Phases (Wait for Owner Approval After Phase 1)

- **Phase 2:** Full Search & Listing (`/:locale/resorts` — sticky compact search, left filter rail, horizontal cards, map toggle stub, pagination, empty/loading states), Resort Details (`/:locale/resorts/:slug` — 5-photo gallery, lightbox, room selection, sticky price summary), Booking Flow (`/:locale/bookings/new`, `/:locale/bookings/:reference` — separate booking/payment badges, 409 conflict preview, cancel modal).
- **Phase 3:** My Bookings (`/:locale/bookings`), Auth screens (`/:locale/auth/login`, `/:locale/auth/register`).
- **Phase 4 (Separate Spec):** Owner & Admin dashboards.
- **Backend Integration (Later):** Swap `MockMarketplaceService` for typed `HttpClient` services against `/api/v1`.
