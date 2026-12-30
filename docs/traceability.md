# Traceability Matrix

Each row follows the parent links in the [FRD](requirements/FRD.md) and [PRD](requirements/PRD.md). Verified here denotes a passing [Phase 1 static verification](verify/VERIFY-2026-12-29-phase-1-static-ui.md). The FRD retains the owner’s approval record. No production behavior or merge is implied. Execution results belong to the [test plan](tests/TEST-PLAN.md). A dash means no artifact assigned.

| requirement | prd | br | spec | tc | status |
|---|---|---|---|---|---|
| FR-001 | PRD-003, PRD-006 | BR-003, BR-004, BR-005 | - | - | Draft |
| FR-002 | PRD-003, PRD-005 | BR-003, BR-004 | - | - | Draft |
| FR-003 | PRD-001 | BR-001 | - | - | Draft |
| FR-004 | PRD-003, PRD-004 | BR-002, BR-003, BR-004 | - | - | Draft |
| FR-005 | PRD-002 | BR-002 | - | - | Draft |
| FR-006 | PRD-002, PRD-004 | BR-002, BR-003 | - | - | Draft |
| FR-007 | PRD-006 | BR-005 | - | - | Draft |
| FR-008 | PRD-007 | BR-001 | - | - | Draft |
| NFR-001 | PRD-003, PRD-005 | BR-003, BR-004 | - | - | Draft |
| NFR-002 | PRD-002, PRD-004 | BR-002, BR-003 | - | - | Draft |
| NFR-003 | PRD-001, PRD-005 | BR-001, BR-004 | - | - | Draft |
| NFR-004 | PRD-006 | BR-005 | - | - | Draft |
| NFR-005 | PRD-005 | BR-004 | - | - | Draft |
| FR-009 | PRD-008 | BR-006 | SPEC-001 | TC-001, TC-002, TC-003, TC-004, TC-005 | Verified |
| FR-010 | PRD-008 | BR-006 | SPEC-001 | TC-006 | Verified |
| FR-011 | PRD-008 | BR-006 | SPEC-001 | TC-007, TC-008, TC-009 | Verified |
| FR-012 | PRD-008 | BR-006 | SPEC-001 | TC-010 | Verified |
| FR-013 | PRD-008 | BR-006 | SPEC-001 | TC-011, TC-012 | Verified |
| FR-014 | PRD-008 | BR-006 | SPEC-001 | TC-013, TC-014 | Verified |
| FR-015 | PRD-008 | BR-006 | SPEC-001 | TC-015, TC-016 | Verified |
| FR-016 | PRD-009 | BR-007 | SPEC-001 | TC-017, TC-018 | Verified |
| FR-017 | PRD-009 | BR-007 | SPEC-001 | TC-019, TC-020 | Verified |
| NFR-006 | PRD-009 | BR-007 | SPEC-001 | TC-021, TC-022, TC-023, TC-024, TC-025, TC-026 | Verified |

| BR-008 | PRD-010, PRD-011, PRD-012 | BR-008, BR-001, BR-002 | SPEC-002, SPEC-003 | TC-027–TC-052 | Approved (Phase 2A verified; Phase 2B/2C pending) |
| PRD-010 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-027–TC-045 | Verified (local sample catalog only; bilingual E2E passed) |
| FR-018 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-027–TC-035 | Verified (historical Phase 2A evidence; static mock data only) |
| FR-019 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-036–TC-040 | Verified (TC-036–TC-040 passed; static criteria only) |
| NFR-008 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-042–TC-045 | Verified (TC-042–TC-045 passed; Phase 2A only) |
| PRD-011 | PRD-011 | BR-008, BR-001 | SPEC-003 | TC-046–TC-048 | Implemented (verification pending; Phase 2B static only) |
| PRD-012 | PRD-012 | BR-008, BR-002 | SPEC-003 | TC-049–TC-052 | Implemented (verification pending; Phase 2C static only) |
| FR-020 | PRD-011 | BR-008, BR-001 | SPEC-003 | TC-041, TC-046–TC-047 | Implemented (verification pending; static details only) |
| FR-021 | PRD-011 | BR-008, BR-001 | SPEC-003 | TC-048 | Implemented (verification pending; sample room estimate only) |
| FR-022 | PRD-012 | BR-008, BR-002 | SPEC-003 | TC-049, TC-052 | Implemented (verification pending; local guest form only) |
| FR-023 | PRD-012 | BR-008, BR-002 | SPEC-003 | TC-050–TC-052 | Implemented (verification pending; simulated confirmation only) |
| NFR-007 | PRD-010–PRD-012 | BR-008, BR-005 | SPEC-003 | TC-046–TC-052, TC-064–TC-065 | Approved (Phase 2A–2C static only; verification pending) |
| BR-009 | PRD-013–PRD-016 | BR-003, BR-004, BR-005 | SPEC-004–SPEC-006 | TC-053–TC-065 | Approved (portal prototypes/integration only) |
| PRD-013 | PRD-013 | BR-009, BR-005 | SPEC-004 | TC-053–TC-055 | Approved (static customer portal only) |
| PRD-014 | PRD-014 | BR-009, BR-003, BR-004 | SPEC-005 | TC-056–TC-058 | Approved (static owner portal only) |
| PRD-015 | PRD-015 | BR-009, BR-004 | SPEC-005 | TC-059–TC-061 | Approved (static admin portal only) |
| PRD-016 | PRD-016 | BR-009, BR-005, BR-008 | SPEC-006 | TC-062–TC-064 | Approved (static integration only) |
| FR-024 | PRD-013 | BR-009, BR-005 | SPEC-004 | TC-053 | Approved (demo access/recovery UI only) |
| FR-025 | PRD-013 | BR-009, BR-005 | SPEC-004 | TC-054 | Approved (sample booking views only) |
| FR-026 | PRD-013 | BR-009, BR-005 | SPEC-004 | TC-055 | Approved (ephemeral profile/favorites only) |
| FR-027 | PRD-014 | BR-009, BR-003 | SPEC-005 | TC-056 | Approved (local resort forms only) |
| FR-028 | PRD-014 | BR-009, BR-003 | SPEC-005 | TC-057 | Approved (sample rooms/calendar/prices only) |
| FR-029 | PRD-014 | BR-009, BR-004 | SPEC-005 | TC-058 | Approved (sample booking/analytics only) |
| FR-030 | PRD-015 | BR-009, BR-004 | SPEC-005 | TC-059 | Approved (simulated moderation only) |
| FR-031 | PRD-015 | BR-009, BR-004 | SPEC-005 | TC-060 | Approved (sample record views only) |
| FR-032 | PRD-015 | BR-009, BR-004 | SPEC-005 | TC-061 | Approved (local admin previews only) |
| FR-033 | PRD-016 | BR-009, BR-005, BR-008 | SPEC-006 | TC-062–TC-063 | Approved (frontend route/state integration only) |
| NFR-009 | PRD-013–PRD-016 | BR-009, BR-005 | SPEC-004–SPEC-006 | TC-062–TC-065 | Approved (static frontend only; verification pending) |
