# API Design

Base path: `/api/v1`

## Authentication
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`

## Public marketplace
- `GET /destinations`
- `GET /resorts`
- `GET /resorts/{resortId}`
- `GET /resorts/{resortId}/rooms`
- `GET /rooms/{roomTypeId}/availability`

## Customer
- `POST /bookings`
- `GET /bookings/my`
- `GET /bookings/{bookingReference}`
- `POST /bookings/{bookingReference}/cancel`
- `POST /bookings/{bookingReference}/reviews`

## Owner
- `POST /owner/resorts`
- `GET /owner/resorts`
- `PATCH /owner/resorts/{resortId}`
- `POST /owner/resorts/{resortId}/rooms`
- `PATCH /owner/rooms/{roomTypeId}`
- `PUT /owner/rooms/{roomTypeId}/inventory`
- `GET /owner/bookings`
- `PATCH /owner/bookings/{bookingId}/status`
- `GET /owner/dashboard`

## Admin
- `GET /admin/dashboard`
- `GET /admin/users`
- `PATCH /admin/users/{userId}/status`
- `GET /admin/resorts/pending`
- `PATCH /admin/resorts/{resortId}/approval`
- `GET /admin/bookings`

Use DTOs, Bean Validation, consistent error responses, pagination and OpenAPI documentation. Never accept owner ID, role, authoritative price or availability from the client as trusted values.
