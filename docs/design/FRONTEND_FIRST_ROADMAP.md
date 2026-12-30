# Frontend-First Roadmap — Resort Booking Cambodia

**Prepared:** 2026-12-30
**Direction:** Design → Complete Frontend → Integrate Frontend → Refine UI/UX → Comprehensive Testing → Backend Integration
**Status:** Product Owner approved frontend-first sequencing, static Batches A–D, and the workflow amendment on 2026-12-30. Phase 2B through Phase 6 frontend pages are implemented with essential build, type and route/interaction smoke evidence; comprehensive verification and visual refinement remain pending. Production scope remains excluded.

## Authorization boundary

Phase 1.2 and Phase 2A static UI implementation are already authorized and implemented. Phase 2A visual approval is deferred; P2A-UI-001 through P2A-UI-010 remain unresolved backlog items. Static Batches A–D are authorized under registered requirements and specs. Production behavior remains unauthorized.

Approved static scope is recorded in `docs/requirements/`: Phase 1 and Phase 2A; Phase 2B/2C PRD-011/012, FR-020–FR-023, NFR-007; portal/integration BR-009, PRD-013–016, FR-024–033, NFR-009. Production requirements FR-001–008 and NFR-001–005 remain Draft. New acceptance cases TC-046–065 are Pending / Not Run.

## Roadmap

| Sequence | Scope | Proposed frontend pages and behavior | Governance state |
|---|---|---|---|
| 1 | Phase 1.2 public baseline | Bilingual homepage, public navigation, search preview, destination/category discovery, resort cards, footer | Implemented; visual baseline approved by Product Owner |
| 2 | Phase 2A resort listing | `/en/resorts`, `/km/resorts`; local catalog, search criteria, filters, sorting, URL state, pagination, empty/loading/recovery states | Implemented and technically verified; independent visual audit pending; refinement backlog remains open |
| 3 | Phase 2B resort details | `/:locale/resorts/:slug`; gallery/lightbox, overview, amenities, location context, room selection, sample USD summary, policies, continue-to-booking prototype action | Authorized static only: PRD-011, FR-020/021, SPEC-003, T-011; acceptance cases pending |
| 4 | Phase 2C static booking | `/:locale/bookings/new`, `/:locale/bookings/preview/:reference`; guest form, review, sample pricing, pay-at-property notice, simulated confirmation | Authorized static only: PRD-012, FR-022/023, SPEC-003, T-012; acceptance cases pending |
| 5 | Phase 3 customer portal | Login/registration/recovery presentations, dashboard, bookings, favorites, profile, account settings; demo-only | Authorized static only: PRD-013, FR-024–026, SPEC-004, T-013 |
| 6 | Phase 4 resort owner portal | Dashboard, resort/room management forms, availability calendar, pricing, booking management, analytics, settings; demo-only | Authorized static only: PRD-014, FR-027–029, SPEC-005, T-014 |
| 7 | Phase 5 platform admin portal | Dashboard, resort review/management, user/booking management, reports, categories, activity, settings; demo-only | Authorized static only: PRD-015, FR-030–032, SPEC-005, T-014 |
| 8 | Phase 6 frontend integration | Shared layouts/components, routing, mock state, locale parity and page states | Authorized static only: PRD-016, FR-033, SPEC-006, T-015 |
| 9 | Consolidated refinement and verification | Resolve accumulated visual/accessibility backlog, run full unit/E2E/accessibility/responsive/visual verification, review all screenshots and update evidence. | Deferred until the authorized frontend page inventory is implemented; no existing tests are removed or weakened |
| 10 | Backend integration | Connect approved UI contracts to APIs and implement production behavior only under separately approved backend requirements. | Out of current authorization |

## Shared frontend rules

- Keep Angular 21, Tailwind CSS 3.4, standalone components, Signals, typed mock data, and existing design tokens.
- Preserve the Tonlé Editorial × Bayon Discovery identity and the Phase 1.2 homepage content/order.
- Maintain English and Khmer feature parity, responsive layouts, keyboard access, and prototype disclosures.
- Use local mock data and simulated state until separately approved backend integration.
- Authentication UI and role-aware navigation are demonstrations only; they are not security controls.
- Never suggest live inventory, real reservations, verified customer reviews, or collected payment in a prototype.
- Keep screenshots isolated by phase; preserve all historical evidence.
- Keep CHORE-002 and P2A-UI-001–010 / MIN-01–05 visible in the consolidated backlog.

## Approved frontend-first sequencing

The formal BRD → PRD → FRD → SPEC → TC → implementation → verification chain remains in force. The Product Owner approved the staged delivery amendment on 2026-12-30; it changes verification timing only. Before each batch, approved requirements, specifications, linked acceptance cases, traceability, and tasks are required. During implementation, essential build, type, route/render, interaction smoke checks and mandatory guards remain required. Comprehensive unit/E2E, accessibility, responsive, screenshot and visual audits run after the complete authorized frontend page inventory is implemented. Historical reports and acceptance criteria remain intact; unexecuted cases remain Pending / Not Run, and no requirement becomes Verified without evidence.

## Recorded authorization batches

| Batch | Approved scope | Requirements and records |
|---|---|---|
| A — Public guest journey | Static resort details, room selection, guest information, review and simulated confirmation | PRD-011/012, FR-020–023, NFR-007 (static scope); SPEC-003; T-011/T-012 |
| B — Customer portal | Demo access presentations, dashboard, bookings, favorites, profile/settings | PRD-013, FR-024–026; SPEC-004; T-013 |
| C — Owner and admin portals | Local resort/room/calendar/pricing prototypes and admin review, users, bookings, reports, categories, activity, settings | PRD-014/015, FR-027–032; SPEC-005; T-014 |
| D — Integration | Shared localized routing, navigation, in-memory mock state and consistent page states | PRD-016, FR-033, NFR-009; SPEC-006; T-015 |

All four batches are approved for static frontend implementation only. Production APIs, authentication/authorization, live inventory, real reservations, actual moderation and payments remain outside authorization. New TC-046–065 remain Pending / Not Run until the consolidated gate.
