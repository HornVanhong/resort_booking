# Workflow: Requirement → Spec → Test → Verify

```
BRD (BR-###)  why
  └─ PRD (PRD-###)  what the user gets
       └─ FRD (FR-### / NFR-###)  exact behaviour + acceptance criteria
            └─ SPEC (SPEC-###)  how we build it
                 └─ TEST-PLAN (TC-###)  how we prove it
                      └─ code + tests  (commits cite FR-###)
                           └─ VERIFY report  evidence it works
```

| Step | Role | Input | Output | Skill |
|------|------|-------|--------|-------|
| 1. Capture | analyst | stakeholder conversation | BRD, PRD, FRD rows (Draft) | `write-requirements` |
| 2. Approve | human product owner | BRD/PRD/FRD | Status → Approved | (none) |
| 3. Design | architect | approved FR | SPEC + TC rows + traceability row | `spec-to-tests` |
| 4. Build | developer | SPEC, TCs | code + automated tests, commits citing IDs | (none) |
| 5. Verify | tester / reviewer | code, TCs | verify report, status → Verified | `verify` |
| 6. Hand off | any | finished step | handoff note, TODO.md updated | `handoff` |

- Rules for IDs, links, status and change control are in [requirements/REQUIREMENT_RULES.md](requirements/REQUIREMENT_RULES.md).
- Roles and what each may edit are in [agents/ROLES.md](agents/ROLES.md).
- Small projects can collapse roles: one agent may play all of them, but must still produce each artifact.

## Fast lane (bugs and chores)

For a `BUG-###` or `CHORE-###`, you can skip BRD, PRD and SPEC:
1. Add a row to `TODO.md`.
2. Write a failing test for the bug.
3. Fix the bug.
4. Commit with the ID in the message.
5. Add a DONE.md entry.

If the fix changes approved behaviour, it is not a bug. Raise a change request instead.

## Frontend-first staged delivery (approved 2026-12-30)

This delivery mode applies only to Product Owner-approved static frontend prototype batches. It does not approve production behavior and does not remove any requirement, test, guardrail, or final verification criterion.

### Before each batch

1. Register and explicitly approve the bounded BR/PRD/FR/NFR scope. Production requirements remain unchanged unless separately approved.
2. Create linked technical specification(s), acceptance cases, traceability rows, and a claimed implementation task.
3. Confirm that mock-state, security, data, and payment boundaries are explicit.

### Essential interim gate

After each page or coherent batch, run the Angular production compilation, TypeScript checks, route/render smoke checks, basic interaction smoke checks, and all mandatory repository guards. Fix compilation and blocking runtime/navigation/accessibility defects before continuing. A critical defect may be corrected immediately within approved scope; non-blocking visual polish remains in the consolidated backlog.

Record the page checklist as `Implemented` only when the essential checks for that page pass. Record deferred acceptance cases as `Pending / Not Run`; do not change them to Pass. Requirement status may be recorded as `Implemented (verification pending)` only when code is present and essential checks pass. This is not Verified and does not satisfy final Definition of Done.

### Consolidated verification gate

After the complete authorized frontend page inventory is implemented, run all linked unit and E2E tests, prior regression suites, accessibility scans, responsive and overflow checks, screenshot matrices, independent visual audits, traceability checks, and applicable guardrails. Fix failures and rerun affected/full suites. Only actual passing evidence can move a requirement to Verified. Preserve historical verification records and all existing assertions.

The final Definition of Done in `requirements/REQUIREMENT_RULES.md` remains in force. This staged mode changes execution timing only; it does not weaken acceptance criteria or waive final verification.

### Change record

| Date | Decision | Approved by | Scope |
|---|---|---|---|
| 2026-12-30 | Frontend-first staged delivery with essential interim checks and consolidated comprehensive verification | Product owner | Approved static frontend prototype batches only |
