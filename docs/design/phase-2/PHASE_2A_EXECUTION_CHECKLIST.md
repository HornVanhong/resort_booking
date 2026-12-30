# T-008 Phase 2A execution checklist

| Item | State | Evidence |
|---|---|---|
| Review checkpoint, approved spec and mockups | Verified | `2f683ba`, SPEC-002 and approved Phase 2 design documents |
| Build 12 typed listing fixtures without changing the six homepage fixtures | Verified | `mock-marketplace.service.spec.ts` TC-027 and Playwright TC-027 |
| Add localized listing routes and inherited/editable search criteria | Verified | TC-036–TC-038, TC-044; existing `/terms`, `/privacy`, `/bookings`, `/cancel`, `/how`, `/faq`, and `/auth/*` routes preserved |
| Parse and canonicalize supported query state with safe recovery | Verified | TC-028, TC-036, TC-044 |
| Implement destination/category/price/amenity filters and removable chips | Verified | TC-029, TC-030, TC-033 |
| Implement deterministic sorting and six-item pagination | Verified | TC-031, TC-032 |
| Implement empty/loading/reduced-motion states | Verified | TC-034, TC-035 |
| Implement mobile draft/apply filter drawer, Escape, backdrop, focus trap and restoration | Verified | TC-039, TC-040 and axe TC-043 |
| Keep resort detail cards non-navigable before Phase 2B | Verified | TC-041 |
| Complete bilingual responsive, accessibility and homepage regression coverage | Verified | TC-042–TC-045, Phase 1 suite, axe scans |
| Run install, build, unit, TypeScript, E2E and repository guards | Verified | Final run: npm ci; build pass; 8 unit pass; TypeScript pass; 120 E2E pass; trace and both guard suites pass |
| Capture Phase 2A screenshots and index | Verified | 12 locale/viewport captures plus 24 representative state captures; `screenshots/phase-2a/README.md` |
| Complete implementation, regression and verification reports | Verified | `PHASE_2A_IMPLEMENTATION_REPORT.md`, `PHASE_2A_REGRESSION_RESOLUTION_REPORT.md`, `VERIFY-2026-12-30-phase-2a-implementation.md` |
| Independent Gemini visual audit | Pending | Product Owner requested stop before independent review; no score or approval claimed |
