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

| BR-008 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-027–TC-045 | Verified (Phase 2A static prototype only; bilingual E2E passed) |
| PRD-010 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-027–TC-045 | Verified (local sample catalog only; bilingual E2E passed) |
| FR-018 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-027–TC-035, TC-041 | Verified (TC-027–TC-035 and TC-041 passed; static mock data only) |
| FR-019 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-036–TC-040 | Verified (TC-036–TC-040 passed; static criteria only) |
| NFR-008 | PRD-010 | BR-008, BR-001 | SPEC-002 | TC-042–TC-045 | Verified (TC-042–TC-045 passed; Phase 2A only) |
| NFR-007 | PRD-010, PRD-011, PRD-012 | BR-008 | - | - | Draft |
