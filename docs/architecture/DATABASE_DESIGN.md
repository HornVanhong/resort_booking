# Database Design

## Core entities

- `users`: customer, owner and admin identities.
- `owner_profiles`: owner business/contact details.
- `destinations`: province/city/island hierarchy, bilingual names and slugs.
- `resorts`: owner, destination, bilingual descriptions, status, address and coordinates.
- `resort_images`: resort gallery and ordering.
- `amenities`, `resort_amenities`: facility catalog and relationship.
- `room_types`: room category, occupancy, total inventory and base price.
- `room_images`, `room_amenities`: room media and facilities.
- `room_inventory`: one row per room type and local inventory date, with total, available and price.
- `bookings`: customer, room type, reference, date range, quantity, money snapshots and statuses.
- `booking_guests`: guest information associated with a booking.
- `booking_status_history`: append-only status transitions.
- `reviews`: verified stay feedback.
- `refresh_tokens`: hashed refresh tokens and expiry/revocation.
- `notifications`: in-app/email notification state.
- `media_files`: uploaded media metadata.
- `resort_documents`: verification document metadata.
- `audit_logs`: sensitive action history.

## Invariants
- Booking date range is `[check_in, check_out)` and check-out is after check-in.
- `available_rooms` is between zero and `total_rooms`.
- Unique `(room_type_id, inventory_date)` in `room_inventory`.
- Unique `booking_reference`.
- Use `NUMERIC(12,2)` for money and Java `BigDecimal`.
- Snapshot resort/room display names and price components in the booking.
- Booking status and payment status are separate.
- Never hard-delete bookings or audit history.
- Every owner-scoped query must include the authenticated owner identity.

## Inventory strategy
Create daily inventory rows for bookable dates. Booking transaction locks all date rows for a room type, checks requested quantity for each night, decrements all rows and creates the booking atomically. If any date is missing or insufficient, roll back. A nightly reconciliation job can detect drift but must not silently overwrite valid bookings.
