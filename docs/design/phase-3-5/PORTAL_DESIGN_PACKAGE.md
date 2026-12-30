# Static Portal Design Package — Phases 3–5

**Status:** Approved design direction and static scope, 2026-12-30. This is not a production security or workflow specification.
**Brand:** Tonlé Editorial × Bayon Discovery; inherit forest/limestone/brass tokens and English/Khmer typography.
**Reference:** `docs/design/DESIGN_SYSTEM.md`, Phase 1.2 baseline and the existing public layouts.

## Shared design rules

- Use a calm editorial shell, pale limestone canvas, forest navigation, brass highlights, thin cream borders and existing card/control radii. Avoid generic dense dashboard styling.
- Public header, customer shell, owner shell and admin shell share brand, locale switch and responsive primitives, but each role has an explicitly labeled demo navigation context.
- Desktop portal navigation uses a compact left rail and content canvas; tablet/mobile use a labeled menu/drawer with focus management. At narrow widths, data tables become readable cards or horizontally scrollable regions with a clear affordance.
- Use the existing English and Khmer type stacks, locale-aware copy, proper Khmer line height and no clipping. Controls target 44×44 CSS pixels on mobile.
- Every portal uses a visible “Sample data / prototype only” notice. Demo state changes use calm status chips/toasts that say “preview” or “sample”; no production success language.
- Each page defines loading, empty, error/recovery and validation presentation before implementation. Primary content remains usable without animation; respect reduced motion.

## Phase 3 — Customer portal page inventory

| Page | Layout and principal content | Prototype interaction |
|---|---|---|
| Demo entry / login presentation | Editorial split card with disabled sample credential fields, resort photography, demo-only notice, and registration/recovery links | Enter demo; fields never accept credentials and no password is collected |
| Registration presentation | Matching editorial split card with local sample name/email fields and explicit prototype disclosure | Preview-only confirmation; no account creation, password entry, or credential transmission |
| Forgot / reset password presentation | Calm recovery card with explanatory sample notice and return navigation | Show a simulated “instructions preview”; no email/secret collection or delivery |
| Customer dashboard | Greeting for sample persona, upcoming/past summary cards, quick links and favorite preview | Open linked local sample pages |
| My bookings | Filterable list/cards with illustrative status, stay and resort | Filter local fixtures; empty state/reset |
| Booking detail | Sample booking summary, room/stay dates, USD sample values and disclosures | Navigate back; no cancel/change transaction |
| Favorites | Saved resort cards in a responsive grid | Toggle local favorite state/reset |
| Profile and account settings | Localized profile summary and preference controls | Ephemeral edit/reset, explicit unsaved sample state |

## Phase 4 — Resort owner portal page inventory

| Page | Layout and principal content | Prototype interaction |
|---|---|---|
| Owner dashboard | Sample property summary, booking counts and next-step cards | Navigate to local sections |
| Resorts | Sample owned resort table/cards with status | Search/filter fixtures |
| Create/edit resort | Structured bilingual form sections for descriptive fields and amenities | Validate locally, preview/reset; no publish |
| Rooms | Sample room list with occupancy and illustrative rates | Open local edit form |
| Availability calendar | Month/week grid using clearly labeled sample availability | Change local visual cells only; no inventory hold |
| Pricing | USD rate table/calendar, sample modifier controls | Preview/reset local values only |
| Bookings | Sample booking list/detail, simulated status display | Filter/open details; no operational state change |
| Analytics | Fixture-based cards and charts/tables | Change display range/filter only |
| Owner settings | Sample contact/preferences summary | Ephemeral preview/reset |

## Phase 5 — Platform admin portal page inventory

| Page | Layout and principal content | Prototype interaction |
|---|---|---|
| Admin dashboard | Sample marketplace metric cards and queue shortcuts | Navigate to local sections |
| Resort approval queue | Sample pending/approved/rejected fixture cards | Simulated local review status with persistent prototype notice |
| Resort management | Sample resort table and detail presentation | Search/filter only |
| Customer and owner management | Sample account tables/cards | Search/filter/detail preview; no access enforcement |
| Booking management | Sample booking list and detail | Filter and inspect local fixture |
| Reports and analytics | Sample charts and report cards | Select local range; no export of real information |
| Category management | Typed local category list | Preview add/edit/reset with no persistence |
| Activity log | Clearly fictional sample event list | Filter only; events are not actual audit records |
| Platform settings | Grouped display/preference settings | Local preview/reset; no global configuration change |

## Navigation and state boundaries

Role selection is an explicit demo-mode switch. Route visibility is not an authorization control. No passwords, authentication factors, payment data, or real customer secrets are requested. Owner/admin actions are reversible mock state in memory. No screen claims a resort is truly approved, a room is available, a booking is confirmed, or a platform setting is saved.
