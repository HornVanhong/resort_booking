# LESSONS LEARNED

- Treat PostgreSQL as the source of truth for room inventory. Cache may accelerate reads but must not decide whether a booking succeeds.
- Booking and cancellation must be idempotent and transactional to avoid duplicate inventory changes.
- Backend resource-level authorization is mandatory; frontend route guards are not a security boundary.
