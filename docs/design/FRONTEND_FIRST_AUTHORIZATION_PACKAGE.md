# Frontend-First Authorization Package

**Prepared:** 2026-12-30
**Decision:** Product Owner approved Batches A–D and the staged frontend-first workflow on 2026-12-30. Approval covers static frontend scope only.

## Existing authorization

- Phase 1.2 public homepage: implemented; baseline is preserved.
- Phase 2A static listing: implemented and technically verified under SPEC-002/T-008. Its independent visual approval remains pending; P2A-UI-001–010 are explicitly unresolved and deferred under the Product Owner’s new strategy.
- Phase 2B, Phase 2C, customer portal, owner portal, admin portal, and frontend integration are authorized only as static prototypes under the requirements/specifications listed below. Backend implementation remains unauthorized.

## Design packages reviewed

The six interactive mockups under `docs/design/mockups/phase-2/` were reviewed: search/listing (2A), resort details (2B), booking information, booking review, booking confirmation (2C), and mobile interactions. The Phase 2 UI/UX specification, component specification, and Codex handover were reviewed. The Product Owner subsequently approved the bounded static Phase 2B/2C requirements and static portal batches recorded below; production requirements remain unapproved.

## Approved scope batches

| Batch | Proposed scope | Existing requirement state | Proposed governance work after approval |
|---|---|---|---|
| A. Public guest journey | Phase 2B resort detail/gallery/room selection and Phase 2C simulated guest form/review/confirmation | Approved static only: PRD-011/012, FR-020–FR-023, NFR-007 | Registered in SPEC-003 and TC-046–TC-052. Production search, inventory, reservations, auth, and payments remain excluded. |
| B. Customer portal | Static demo entry/access presentations, dashboard, bookings, favorites, profile/settings | Approved static only: PRD-013, FR-024–FR-026, NFR-009 | Registered in SPEC-004 and TC-053–TC-055. No real credentials, account, API or persistence. |
| C. Owner and admin portals | Static owner resort/room/calendar/pricing/booking/analytics/settings; static admin review/users/bookings/reports/categories/activity/settings | Approved static only: PRD-014/015, FR-027–FR-032, NFR-009 | Registered in SPEC-005 and TC-056–TC-061. No production authorization, ownership enforcement, moderation, inventory, or persistence. |
| D. Cross-portal integration | Shared layouts/navigation, route continuity, simulated state, locale parity, page states | Approved static only: PRD-016, FR-033, NFR-009 | Registered in SPEC-006 and TC-062–TC-065. No backend or security control. |

## Approved workflow amendment

The repository’s formal chain remains in force. This amendment only changes when comprehensive verification runs during the frontend-only sequence:

- **Before each batch:** approved requirements, technical specification, linked acceptance cases, traceability, and claimed task remain mandatory.
- **After each batch:** run Angular build, TypeScript, route/render smoke checks, and mandatory repository guards. Fix compilation and blocking runtime errors immediately.
- **At interim handoff:** mark implementation evidence as Implemented where supported; leave comprehensive tests Pending/Not Run and do not mark requirements Verified.
- **After all authorized frontend pages are implemented:** run the complete existing and new unit/E2E suites, accessibility scans, responsive matrix, screenshots, visual review, and traceability/guardrail checks. Only then update verification statuses.
- Preserve all existing test cases, assertions, and historical reports. This proposal does not weaken acceptance criteria or change production requirement intent.

The amendment was approved and recorded in `docs/WORKFLOW.md` and `docs/requirements/REQUIREMENT_RULES.md`. It leaves the final Definition of Done, all tests, all acceptance criteria, and all guardrails intact.

## Approval record

| Decision | Recorded scope | Requirement/spec/task references |
|---|---|---|
| Batch A approved | Phase 2B and 2C static guest UI only | PRD-011/012, FR-020–FR-023, NFR-007; SPEC-003; T-011/T-012 |
| Batch B approved | Static customer portal only | PRD-013, FR-024–FR-026, NFR-009; SPEC-004; T-013 |
| Batch C approved | Static owner and admin portal only | PRD-014/015, FR-027–FR-032, NFR-009; SPEC-005; T-014 |
| Batch D approved | Static frontend integration only | PRD-016, FR-033, NFR-009; SPEC-006; T-015 |
| Workflow amendment approved | Essential interim checks; comprehensive verification after full frontend implementation | `docs/WORKFLOW.md`, `docs/requirements/REQUIREMENT_RULES.md` |

All IDs were collision-checked against the repository before registration. New acceptance tests are Pending / Not Run; no comprehensive execution result is claimed.
