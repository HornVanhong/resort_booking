# SPEC-005 — Owner and Admin Portal Prototypes

**Status:** Approved for static UI implementation by Product Owner on 2026-12-30.
**Requirements:** PRD-014/015, FR-027–FR-032, NFR-009.
**Design reference:** [Portal design package](../design/phase-3-5/PORTAL_DESIGN_PACKAGE.md), existing design system and shared public components.

## Owner routes and behavior

Routes under `/:locale/owner/` provide dashboard, resorts list/create/edit, rooms, availability calendar, pricing, bookings, analytics and settings. Use typed sample fixtures and local ephemeral Signal state. Resort/room/calendar/pricing edits are preview-only and resettable. Sample booking status actions must visibly say demo/simulated. No actual owner identity, ownership check, inventory update, rate publication, notification, or reservation mutation exists.

## Admin routes and behavior

Routes under `/:locale/admin/` provide dashboard, resort review queue/detail, resorts, customers, owners, bookings, reports/analytics, categories, activity log and platform settings. Approve/reject and edit actions update only resettable local mock state and carry clear simulation labels. Do not imply actual resort approval, account suspension, moderation, audit logging, or platform configuration.

## Shared constraints

Use an explicitly selected demo role and separate role-specific layout navigation. Switching roles is a prototype action, never a route guard or security feature. Localize all screens and state; provide meaningful empty/error/validation states, keyboard support, focus, responsive layouts and sample-data disclosures. TC-056–TC-061 are Not Run until actual execution.
