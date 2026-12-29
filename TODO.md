# TODO

> Project: Resort Booking Cambodia

| ID | Task | Owner | Status | Files / Notes |
|---|---|---|---|---|
| T-001 | Review and approve BRD/PRD/FRD baseline | Product owner | ready | Phase 1 approved under T-006. Production baseline remains Draft. |
| T-002 | Implement Phase 1 static public UI and design system | Codex | done | [SPEC-001](docs/specs/SPEC-001-phase-1-static-ui.md) · FR-009 through FR-017, NFR-006 · [26 cases passed](docs/verify/VERIFY-2026-12-29-phase-1-static-ui.md). Awaiting owner visual review. |
| T-003 | Finalize Spring Boot module foundation and security model | Backend | ready | `apps/api/` |
| T-004 | Approve database model and migration strategy | Architect | ready | `docs/architecture/` |
| T-005 | Specify and test transactional booking engine | Architect | blocked | Depends on T-001 and T-004 |
| T-006 | Record Phase 1 approval and prepare specification, tests and traceability | Codex | done | [Handoff](docs/agents/handoffs/2026-12-29-T-006.md) |
| CHORE-001 | Restore Angular 21 install, build and unit test baseline | Codex | done | [Readiness report](docs/verify/VERIFY-2026-12-29-phase-1-readiness.md) |
| CHORE-002 | Recheck development dependency audit findings against compatible Angular 21 updates | Frontend | ready | 13 moderate, 5 high in development tree. Review before release. |
| T-007 | Refine Phase 1 static UI R-01–R-12 | Codex | in-progress | SPEC-001 · FR-009–017, NFR-006 · Owner-authorized Gemini review |
