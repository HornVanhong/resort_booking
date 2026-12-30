# SPEC-003 — Phase 2B/2C Static Guest Journey

**Status:** Approved for static frontend implementation by Product Owner on 2026-12-30.
**Requirements:** PRD-011/012, FR-020–FR-023, NFR-007.
**Design references:** `docs/design/phase-2/PHASE_2_UI_UX_SPECIFICATION.md`, `PHASE_2_COMPONENT_SPECIFICATION.md`, `PHASE_2_CODEX_HANDOVER.md`; `docs/design/mockups/phase-2/resort-details.html`, `booking-information.html`, `booking-review.html`, `booking-confirmation.html`, `mobile-interactions.html`.

## 1. Architecture

Use Angular 21 lazy standalone feature components, existing locale routing, typed `Resort` fixtures and Signals. Extend the local marketplace service with localized detail and room fixtures for the 12 sample resorts. Reuse existing header/footer, cards, controls, icons, typography, tokens and locale service. Use new reusable gallery/lightbox, room card, price summary, stepper, toast and prototype disclosure components only where these contracts are shared.

Routes: `/:locale/resorts/:slug`, `/:locale/bookings/new`, and `/:locale/bookings/preview/:reference`. Direct access without valid local draft state or unknown slugs presents a localized recovery state back to the listing. Cards become navigable only to this implemented static detail route.

## 2. Resort detail and room selection

- Localized detail includes sample resort title, address/context, 5-photo gallery, overview, grouped typed amenities, check-in/out, policies and room cards. Reuse licensed local photography; do not add images without recording source/license in `CREDITS.md`.
- Desktop uses the approved asymmetric gallery and sticky sample price summary. Mobile uses horizontal scroll snap and a fixed action area with content clearance.
- Accessible lightbox is a native dialog or equivalent modal with localized labels, image counter, previous/next, ArrowLeft/ArrowRight/Escape, focus containment, and focus restoration.
- Each resort fixture has 2–3 typed room samples with localized name/description/amenities, max guests, bed label, area, sample nightly USD, image and stable ID.
- Room quantity is 1–3. Estimate uses integer cents for `sampleNightlyUsd × nights × room quantity`; show the formula/disclosure. No tax, fee, discount, inventory or scarcity rules are invented. Continue is enabled only for valid dates and selected room.
- Sample rating and sample-price disclosures remain visible. No reviews are fabricated. No resort approval or bookability claim is made.

## 3. Static booking flow

- Booking draft and confirmation snapshot stay in root-scoped in-memory Signals. Do not write to localStorage, sessionStorage, cookies, network, analytics, or backend.
- Guest details form uses typed Reactive Forms for name, email, Cambodia-friendly phone and optional requests; values remain ephemeral. Accessible localized validation sets `aria-invalid`, `aria-describedby`, error styling and focuses first invalid control.
- Include persistent bilingual prototype/availability-not-checked notice and pay-at-property messaging. Do not render payment inputs, collect credentials, or imply a payment/reservation.
- Review shows editable guest/stay links and deterministic itemized illustrative USD subtotal. Require acknowledgement of prototype notice before simulated confirmation.
- Confirmation uses a `SAMPLE-RBC-` reference and immutable in-memory snapshot, clearly marks `SIMULATED` and `UNPAID · Pay at property`, offers print-friendly summary, copy-reference status message, and a local-only cancel preview dialog.
- Missing session draft or invalid reference shows recovery. Never reconstruct personal values from a URL.

## 4. State, accessibility and tests

Loading is deterministic and finite. Empty and recovery states have localized next actions. Reduced-motion preference removes non-essential motion. Maintain 44×44 CSS pixel mobile targets, visible focus, Khmer no-clipping and feature parity. Detailed final responsive/a11y audits are deferred to the consolidated verification gate; TC-046–TC-052 are created as Not Run until executed.

## 5. Security and scope boundary

No API calls, real identity, authorization, inventory check, reservation, cancellation, payment, or production confirmation. Local demo interactions are not security controls. Contact fields are only ephemeral data for the guest-flow screen and must be cleared when the draft is discarded or the app session ends.
