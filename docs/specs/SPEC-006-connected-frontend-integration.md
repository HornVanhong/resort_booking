# SPEC-006 — Connected Frontend Integration

**Status:** Approved for static frontend integration by Product Owner on 2026-12-30.
**Requirements:** PRD-016, FR-033, NFR-009.
**Design reference:** [Frontend roadmap](../design/FRONTEND_FIRST_ROADMAP.md), [portal design package](../design/phase-3-5/PORTAL_DESIGN_PACKAGE.md), existing design system.

## Contracts

- Use Angular 21 standalone lazy routes, shared app services, typed mock models, Signals and existing locale service. Preserve `/en` and `/km` route shape and supported query parameter state.
- Provide coherent public, customer, owner and admin shells with shared header/footer primitives as appropriate. Do not place portal-only navigation on the public shell.
- All implemented navigation targets resolve to a functioning prototype route or localized recovery page; no dead links. Locale switches preserve equivalent route, supported query state and in-memory mock state.
- Central mock application state is typed and resettable. Do not persist sensitive or personal data, call APIs, or interpret client role state as authorization.
- Provide consistent loading, empty, error, validation, recovery, and simulated-success patterns. All user-facing sample/preview actions disclose their scope.
- Preserve Phase 1.2 homepage ordering/content and Phase 2A listing behavior. Existing tests and assertions remain intact.

## Delivery and verification

Each coherent route/page gets the essential interim gate from `docs/WORKFLOW.md`: build, TypeScript, direct route render, primary interaction smoke, mandatory guards. Comprehensive suites and visual/a11y matrices remain Pending until the consolidated gate. TC-062–TC-065 are Not Run until actual execution.
