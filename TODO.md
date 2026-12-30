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
| T-007 | Refine Phase 1 static UI R-01–R-12 | Codex | done | SPEC-001 · FR-009–017, NFR-006 · Phase 1.2 approved at 90/100 per independent audit; baseline preserved |
| T-008 | Implement Phase 2A static search and resort listing | Codex | done | [SPEC-002](docs/specs/SPEC-002-phase-2a-static-listing.md) · BR-008, PRD-010, FR-018, FR-019, NFR-008 · TC-027–TC-045 passed in bilingual E2E; see [verification](docs/verify/VERIFY-2026-12-30-phase-2a-implementation.md). Awaiting independent visual audit; Phase 2B remains unauthorized. |
| T-009 | Adapt Aceternity-inspired motion & depth layer to Phase 1.2 homepage & shared cards | Antigravity | done | Option 4 tropical adaptation (`rbSpotlight`, `rbTilt`, `rbReveal`, hero ambient glow, nav sliding underline, search rim shimmer); build + 8 unit + 30 E2E/a11y checks passed |
| T-010 | Integrate shadcn/ui semantic design tokens & primitive variants (Angular 21 + Tailwind 3.4) | Antigravity | done | Option 4 semantic token contract + `rb-button`, `rb-badge`, `rb-separator`, and `rb-language` segmented tabs; build + unit + 30 E2E/a11y checks passed |

### Non-blocking UI polish backlog

| ID | Area | Follow-up | Status |
|---|---|---|---|
| MIN-01 | Category rail | Refine scroll-end fade tolerance and settled-scroll capture | Non-blocking |
| MIN-02 | Resort card | Increase amenity-to-price spacing at 1024px | Non-blocking |
| MIN-03 | Photography | Review brighter Kampot/Samloem and mobile hero crops | Non-blocking |
| MIN-04 | Hero caption | Review lighter editorial caption treatment | Non-blocking |
| MIN-05 | Screenshot archive | Keep future phase evidence in isolated folders | Non-blocking |
