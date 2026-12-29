# Phase 1 readiness report · 2026-12-29

> **Scope:** T-006 and CHORE-001. Planning and tooling evidence for [SPEC-001](../specs/SPEC-001-phase-1-static-ui.md).  
> **Branch:** master, no initial commit  
> **Verified by:** Codex / QA  
> **Environment:** Node v24.16.0, npm 11.13.0

## 1. Commands run

From the repository root:

```sh
python3 .claude/hooks/trace_check.py
python3 -m unittest discover -s .claude/hooks -p "test_*.py"
python3 .codex/hooks/trace_check.py
python3 -m unittest discover -s .codex/hooks -p "test_*.py"
sh .githooks/pre-push
python3 .codex/hooks/protected_paths.py docs/requirements/{BRD,FRD,PRD}.md apps/web/package-lock.json
```

From apps/web:

```sh
npm view @angular/build@21.2.34 peerDependencies --json
npm install
npm ls @angular/core @angular/build @angular/cli tailwindcss jsdom vitest --depth=0
npm ci
npm run build
npm run test
npm audit --omit=dev
npm audit fix --dry-run
```

## 2. Results

| Check | Result | Evidence |
|---|---|---|
| Installation | Pass | Clean npm ci reported `added 537 packages, and audited 538 packages in 13s`. No dependency tree problems reported by npm ls. |
| Angular versions | Pass | @angular/core@21.2.28, @angular/build@21.2.34, @angular/cli@21.2.34, tailwindcss@3.4.19 |
| Production build | Pass | `Application bundle generation complete. [2.244 seconds]` · initial total 282.06 kB, estimated transfer 76.67 kB |
| Angular unit runner | Pass | vitest@4.1.12 and jsdom@27.4.0 · `Tests  1 passed (1)` · [mounts the standalone app with a primary router outlet](../../apps/web/src/app/app.component.spec.ts) |
| Repository guard tests | Pass | Both copies reported `Ran 19 tests` and `OK`. These are mirrored suites. |
| Production dependency audit | Pass | `found 0 vulnerabilities` |
| Full dependency audit | Open | `18 vulnerabilities (13 moderate, 5 high)` in the development tree |
| TC-001 through TC-026 | Not run | [26 planned cases](../tests/TEST-PLAN.md) for the future implementation. No UI, browser, screenshot or accessibility verification claimed. |

## 3. Traceability check

Both trace checkers and the pre-push guard returned:

```text
[guard:trace_check] OK
```

An additional cross-check matched the FRD and PRD parent fields, business IDs, statuses and specification mappings to the [matrix](../traceability.md). All 23 FR/NFR records appear once. The ten approved rows cover 26 unique cases (6 unit, 18 e2e and 2 manual). The 13 production rows remain Draft. The protected-path guard warned on the three requirements documents and npm lockfile as configured. The product owner authorized these scope and dependency changes.

## 4. Issues found

- The original Vitest range resolved to 3.2.7 and conflicted with Angular Build's optional peer ^4.0.8. CHORE-001 aligned the range and installed the Angular CLI unit-test builder configuration with jsdom so TestBed compiles standalone components. No peer overrides were used.
- Tailwind reported `No utility classes were detected in your source files.` The starter uses custom CSS. Check emitted utilities after T-002 introduces the new design.
- CHORE-002 tracks the development audit. The ordinary audit fix dry run did not resolve the findings and npm proposed breaking Angular Build and CLI upgrades to 22.3.2. Angular 21 is required. Recheck compatible updates before release.
- No application UI, API, migration, design or hook source changed. The workspace started with all project files untracked.

## 5. Verdict

The static requirements are Approved and have a linked specification and test cases. T-001 still covers the outstanding production review. SPEC-001 is in Review. T-002 is ready for the owner's implementation decision and has no active developer claim. After authorization, claim T-002 before coding to satisfy the remaining [Definition of Ready](../requirements/REQUIREMENT_RULES.md#6-definition-of-ready-before-coding) item.

No functional or non-functional requirement is marked Implemented or Verified. No release or production readiness assessment is implied.
