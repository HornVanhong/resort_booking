# System Architecture

## Architecture style
Modular monolith for MVP. One Spring Boot deployable with clear domain boundaries. Split services only when scale or team ownership justifies it.

## Components
- Angular web application: customer, owner and admin experiences.
- Spring Boot API: authentication, users, destinations, resorts, rooms, inventory, bookings, reviews, notifications, media and administration.
- PostgreSQL: transactional system of record.
- Redis: optional cache and rate limiting; never the source of truth for room inventory.
- S3-compatible storage: resort and room images.
- Email provider: booking and account notifications.

## Booking consistency
Use PostgreSQL row-level locks (`SELECT ... FOR UPDATE`) or an equivalent conditional atomic update. Lock all relevant inventory rows in deterministic date order, verify every night, create booking and decrement inventory in one transaction. Enforce idempotency keys for retry-safe booking requests. Cancellation must restore inventory exactly once within a transaction.

## Authentication
Use short-lived access tokens and rotating refresh tokens. Store refresh-token hashes. Prefer HttpOnly, Secure, SameSite cookies for refresh tokens. Protect state-changing cookie-authenticated endpoints against CSRF. Enforce all permissions in the API.

## Localization
Angular route locale prefix: `/en` and `/km`. Keep UI strings in locale catalogs. Resort content supports separate English and Khmer fields with explicit fallback to the listing's primary language.

## Environments
- local: Docker PostgreSQL, local API and Angular dev server
- test: isolated test database
- production: managed PostgreSQL, HTTPS, object storage, email and monitoring
