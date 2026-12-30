# Product Requirements Document (PRD)

> **Project:** Resort Booking Cambodia
> **Owner:** Product owner
> **Status:** PRD-001 through PRD-007 remain Draft. PRD-008/009 are approved for Phase 1 static UI; PRD-010/011/012 are approved for static Phase 2A/2B/2C only. PRD-013 through PRD-016 are approved for static portal prototypes and frontend integration only. Production functionality remains Draft.
> **Last Updated:** 2026-12-29

## 1. Personas

| Persona | Goal | Pain today |
|---|---|---|
| Traveler/customer | Find a suitable resort and reserve a room | Resort information and availability are fragmented |
| Resort owner/staff | Publish listings and manage inventory/bookings | Manual updates and reservation tracking |
| Platform admin | Maintain a trusted marketplace | No centralized moderation and oversight |

## 2. Product Requirements / User Stories

### PRD-001: Discover resorts
- **Links:** BR-001
- **Story:** As a traveler, I want to search and filter published resorts so that I can find a suitable stay.
- **Priority:** Must
- **Acceptance:** Search supports destination, dates, guests and room count; results exclude unpublished/unapproved resorts.
- **Status:** Draft

### PRD-002: Reserve rooms
- **Links:** BR-002
- **Story:** As a customer, I want to reserve available rooms so that my stay is confirmed.
- **Priority:** Must
- **Acceptance:** A booking is confirmed only after the backend atomically reserves inventory for every night.
- **Status:** Draft

### PRD-003: Manage resort listings
- **Links:** BR-003, BR-004
- **Story:** As a resort owner, I want to manage my resort and room information so that customers see accurate listings.
- **Priority:** Must
- **Acceptance:** Owners can modify only their own resorts; new listings require admin approval before public display.
- **Status:** Draft

### PRD-004: Manage reservations
- **Links:** BR-002, BR-003
- **Story:** As a resort owner, I want to view and manage reservations for my property so that I can prepare for guests.
- **Priority:** Must
- **Acceptance:** Owner views are scoped to owned resorts and status changes are audited.
- **Status:** Draft

### PRD-005: Operate the marketplace
- **Links:** BR-004
- **Story:** As an administrator, I want to review resorts and manage users so that the marketplace remains trustworthy.
- **Priority:** Must
- **Acceptance:** Admin can approve, reject or suspend listings and manage account status.
- **Status:** Draft

### PRD-006: Use Khmer or English
- **Links:** BR-005
- **Story:** As a visitor, I want to use the site in Khmer or English so that I can understand the booking process.
- **Priority:** Must
- **Acceptance:** Navigation, forms, validation and core customer flows are available in both locales.
- **Status:** Draft

### PRD-007: Review completed stays
- **Links:** BR-001
- **Story:** As a customer, I want to review a resort after a completed stay so that I can share feedback.
- **Priority:** Should
- **Acceptance:** Only the customer attached to an eligible completed booking can submit one review for that booking.
- **Status:** Draft

### PRD-008: Preview resort discovery
- **Links:** BR-006
- **Derived from:** PRD-001
- **Story:** As a traveler, I want to explore example stays and preview my search so I can evaluate the discovery experience before live inventory is available.
- **Priority:** Must
- **Acceptance:** The Option 4 homepage presents six destinations, eight categories and six approved sample stays. I can filter featured stays, toggle favorites locally and submit destination, dates, guests and rooms to a clearly labeled preview. Rates are sample nightly USD amounts for payment at the property. Ratings are illustrative. No live availability, verified reviews or reservation is implied.
- **Status:** Approved

### PRD-009: Explore the prototype in either language
- **Links:** BR-007
- **Derived from:** PRD-006
- **Story:** As an English or Khmer reader, I want to browse and switch languages without losing my choices so I can complete the same discovery tasks in either language.
- **Priority:** Must
- **Acceptance:** The homepage, navigation, controls, validation, mock content and placeholders work in both languages. Switching preserves the page, query and unsent inputs. Both versions support keyboard navigation and readable layouts on mobile, tablet and desktop.
- **Status:** Approved

### PRD-010: Explore and refine sample resort discovery
- **Links:** BR-008, BR-001
- **Derived from:** PRD-001
- **Story:** As a traveler, I want to refine and compare localized sample resorts so I can evaluate the discovery experience without live inventory.
- **Priority:** Must
- **Acceptance:** The localized listing contains twelve typed sample resorts and supports destination, category, inclusive USD nightly price, all-selected-amenities filtering, deterministic sorting, six-item pagination, URL-synchronized criteria, removable filter chips, reset, loading and empty states, and safe recovery from invalid query values. Search criteria use the Phase 1.2 Cambodia date and occupancy rules. Sample data, illustrative nightly prices and sample ratings are disclosed, and live availability is explicitly unchecked. Resort detail navigation opens the static Phase 2B prototype and never implies bookability.
- **Status:** Approved (Phase 2A static prototype only)

### PRD-011: Inspect sample resort details and room options
- **Links:** BR-008, BR-001
- **Story:** As a traveler, I want to inspect localized sample resort information and compare room options so I can understand a possible stay without live inventory.
- **Priority:** Must
- **Acceptance:** Resort detail pages show localized sample gallery, overview, amenities, location context, policies and room types. Selecting sample room quantities updates an illustrative USD estimate. No real availability, verified reviews, map service, reservation, or property approval is implied.
- **Status:** Implemented (verification pending; Phase 2B static prototype only)

### PRD-012: Walk through a simulated pay-at-property booking
- **Links:** BR-008, BR-002
- **Story:** As a traveler, I want to enter prototype guest details, review an illustrative total, and see a simulated confirmation so stakeholders can evaluate the guest journey.
- **Priority:** Must
- **Acceptance:** Local-only guest form and review steps lead to a clearly simulated confirmation with a sample reference. The prototype has no credential/payment collection, API transmission, inventory hold, or real reservation.
- **Status:** Implemented (verification pending; Phase 2C static prototype only)

### PRD-013: Explore a customer portal prototype
- **Links:** BR-009, BR-005
- **Story:** As a customer, I want to preview account and booking-management screens so I can evaluate the customer-facing portal.
- **Priority:** Must
- **Acceptance:** Localized demo entry, registration/recovery screen presentations, dashboard, sample booking list/details, favorites, profile, and settings use sample state. No real credentials are collected or transmitted; no account or booking is created or changed in production.
- **Status:** Approved (static UI prototype only)

### PRD-014: Explore a resort owner portal prototype
- **Links:** BR-009, BR-003, BR-004
- **Story:** As a resort owner, I want to preview resort, room, availability, pricing, booking, and analytics screens so I can evaluate the owner experience.
- **Priority:** Must
- **Acceptance:** Localized screens show editable mock resort/room forms and simulated calendar, pricing, booking, analytics, and settings states. Changes are local prototype state only and do not enforce ownership or persist to a service.
- **Status:** Approved (static UI prototype only)

### PRD-015: Explore a platform admin portal prototype
- **Links:** BR-009, BR-004
- **Story:** As a platform administrator, I want to preview marketplace oversight screens so I can evaluate the admin experience.
- **Priority:** Must
- **Acceptance:** Localized mock screens demonstrate resort review, sample customer/owner and booking lists, reports, category management, activity log, and platform settings. Actions change only clearly labeled local demo state and do not constitute moderation or security enforcement.
- **Status:** Approved (static UI prototype only)

### PRD-016: Navigate a connected bilingual frontend prototype
- **Links:** BR-009, BR-005, BR-008
- **Story:** As a visitor or demo user, I want public and portal pages to share consistent navigation and preserve prototype state when I move between routes and languages.
- **Priority:** Must
- **Acceptance:** Approved frontend routes use shared layouts and components, preserve supported mock state and locale during navigation, and provide localized loading, empty, error, validation, and recovery states. Role navigation remains a UI simulation.
- **Status:** Approved (frontend integration prototype only)

## 3. User Flows

1. Customer: browse → search → resort detail → choose room/dates → guest details → price review → confirm → booking reference.
2. Owner: register → submit resort → admin approval → configure rooms/prices/inventory → receive bookings → manage stay.
3. Admin: sign in → review owner/resort submission → approve/reject → monitor marketplace and reservations.

## 4. Release Plan

| Release | PRD items | Target |
|---|---|---|
| Static frontend prototype | PRD-008–PRD-016 | Sequential implementation under the frontend-first workflow; comprehensive verification is consolidated after all approved pages |
| Phase 1 static prototype | PRD-008, PRD-009 | Owner UI review |
| MVP | PRD-001 through PRD-006 | To be scheduled |
| Post-MVP | PRD-007 and enhancements | To be scheduled |

## 5. Non-Goals

- Online payment collection in MVP.
- Native iOS/Android apps.
- Multi-country operations in MVP.
- Loyalty and AI personalization in MVP.

## 6. Open Questions / Change Requests

- [ ] Define default cancellation policy and owner override permissions.
- [ ] Define exact owner verification workflow and document types.

## 7. Change Log

| Date | ID | Change | Approved by |
|---|---|---|---|
| 2026-12-29 | PRD-BASE | Initial product baseline | Pending |
| 2026-12-29 | PRD-008, PRD-009 | Approved the bilingual public prototype and simulated discovery only | Product owner |
| 2026-12-30 | PRD-010 | Approved static listing and local mock discovery only | Product owner |
| 2026-12-30 | PRD-011, PRD-012 | Approved static resort detail and simulated booking UI only | Product owner |
| 2026-12-30 | PRD-013–PRD-016 | Approved static customer/owner/admin portal and frontend integration prototypes only | Product owner |
