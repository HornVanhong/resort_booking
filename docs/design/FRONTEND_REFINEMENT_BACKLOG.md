# Consolidated Frontend Refinement Backlog

**Prepared:** 2026-12-30
**Purpose:** Retain known visual, responsive, accessibility, test, dependency, and integration work while frontend pages are implemented. This backlog does not mark any finding resolved or authorize scope beyond approved requirements.

| ID | Scope | Priority | Current disposition | Evidence / next step |
|---|---|---:|---|---|
| P2A-UI-001 | Mobile filter drawer footer leaks into scroll content | Critical | Deferred; unresolved | `docs/design/phase-2/PHASE_2A_VISUAL_AUDIT.md`; revisit in consolidated refinement |
| P2A-UI-002 | Search criteria bar has orphaned desktop action and combined child/room labels | Major | Deferred; unresolved | Same audit; preserve separate labels and desktop alignment criteria |
| P2A-UI-003 | Desktop filter sidebar clips groups and checkbox sizing | Major | Deferred; unresolved | Same audit; verify full panel visibility and 44px interaction targets |
| P2A-UI-004 | Six added listing resorts reuse photos | Major | Deferred; unresolved | Same audit; obtain distinct appropriately licensed assets and record credits |
| P2A-UI-005 | Listing evidence capture states need correction | Major | Deferred; unresolved | Same audit; capture listing validation/editing and settled chips in isolated refined folder |
| P2A-UI-006 | Mobile Filters count wraps | Minor | Deferred; unresolved | Same audit; preserve one-line control at 375/390px |
| P2A-UI-007 | Disclosure geometry and repeated Khmer sample wording | Minor | Deferred; unresolved | Same audit; native Khmer editorial review and mobile shape refinement |
| P2A-UI-008 | Recovery, empty, and loading states need visual polish | Minor | Deferred; unresolved | Same audit; improve distinction, iconography, and skeleton count |
| P2A-UI-009 | Pagination raw glyphs and border token mismatch | Minor | Deferred; unresolved | Same audit; use shared icons and design tokens |
| P2A-UI-010 | Native date format and Khmer copy review | Optional | Deferred; unresolved | Same audit; review locale date presentation and Khmer microcopy |
| MIN-01 | Category rail scroll-end fade tolerance and settled-scroll capture | Non-blocking | Existing backlog; unresolved | `docs/design/phase-1.2-final-visual-audit.md` |
| MIN-02 | Resort card amenity-to-price spacing at 1024px | Non-blocking | Existing backlog; unresolved | Same audit |
| MIN-03 | Resort and mobile hero photography improvements | Non-blocking | Existing backlog; unresolved | Same audit; licensed asset review |
| MIN-04 | Homepage hero caption visual lightness | Non-blocking | Existing backlog; unresolved | Same audit; homepage change remains deferred |
| MIN-05 | Screenshot archival hygiene | Non-blocking | Ongoing rule | Continue separate phase folders; do not overwrite evidence |
| CHORE-002 | Development dependency audit (13 moderate, 5 high) | Release concern | Open | Review compatible updates before production; no forced or legacy-peer install flags |
| INT-001 | Cross-page navigation, shared layouts, and state continuity | Integration | Route implementation present; consolidated verification pending | SPEC-006; 68 direct bilingual routes rendered, local role switching, locale switching, and booking-preview state smoke checked. Run full route/query/state suite at consolidated gate. |
| TEST-001 | Comprehensive E2E, unit, accessibility, responsive, visual and screenshot matrix | Verification | Deferred by proposed strategy; not waived | Existing acceptance criteria remain; tests stay Pending/Not Run until consolidated run |
| A11Y-001 | Consolidated keyboard, screen-reader, contrast, reduced-motion, and target-size review | Accessibility | Deferred by proposed strategy; not waived | Fix blocking runtime/accessibility defects immediately; comprehensive review occurs at consolidated gate |

## Status policy

“Deferred” means no claim that the finding is fixed or accepted. Any implementation-time change needed to prevent a critical navigation or runtime blocker must be the smallest correction necessary, remain within approved requirements, and be documented with its evidence. Otherwise, work remains in this list until the consolidated refinement phase.
