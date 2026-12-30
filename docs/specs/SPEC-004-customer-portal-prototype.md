# SPEC-004 — Customer Portal Prototype

**Status:** Approved for static UI implementation by Product Owner on 2026-12-30.
**Requirements:** PRD-013, FR-024–FR-026, NFR-009.
**Design reference:** [Portal design package](../design/phase-3-5/PORTAL_DESIGN_PACKAGE.md), existing design system and shared public components.

## Routes and layout

Provide localized customer demo entry, login presentation, registration, forgot/reset password presentation, dashboard, bookings list/detail, favorites, profile and settings routes under `/:locale/account/...`. Reuse a customer portal shell with compact header, sidebar on desktop and accessible mobile navigation. If a route lacks demo context, show a localized demo recovery/entry state.

## Demo behavior

- Do not ask for, accept, store or transmit real passwords, one-time codes, payment details, or authentication secrets. Provide explicit `Enter customer demo` controls and screen-only form presentations. Any non-sensitive profile edits are in-memory and labeled unsaved sample changes.
- The localized login presentation may use editorial resort imagery and demo-workspace benefits to improve its visual hierarchy, while keeping the primary action clearly labeled as demo entry. Any credential-shaped fields are disabled sample-only presentation and never accept user input.
- Booking list/detail uses local fixtures, sample statuses and the sample disclosures. Do not query or mutate bookings.
- Favorites reuse the existing mock service/session state where appropriate. Profile/settings edits update ephemeral Signals and have a reset-to-sample action.
- Localize empty, validation, save-preview, recovery and navigation states.

## Accessibility and integration

Follow WCAG 2.2 AA target and responsive/token/typography rules in NFR-009. Maintain route and locale when switching languages. Demo-role navigation is presentation only and never an authorization boundary. TC-053–TC-055 are Not Run until actual execution.
