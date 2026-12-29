# AGENTS.md

Single source of truth for contributors and AI coding agents.

## Project overview

Resort Booking Cambodia is a bilingual marketplace for discovering and reserving rooms at resorts in Cambodia. It has customer, resort-owner and platform-admin experiences. The initial release supports USD pricing and pay-at-property; online payment is out of scope.

### Architecture
- `apps/web`: Angular 21 standalone application, TypeScript, Signals, RxJS, Router, Reactive Forms and Tailwind CSS.
- `apps/api`: Java 21 / Spring Boot 3 modular monolith exposing `/api/v1` REST endpoints.
- PostgreSQL is the source of truth. Flyway owns schema migrations.
- Redis, object storage and email are optional integrations; do not make the core booking flow depend on them initially.
- Booking inventory updates must be transactional and concurrency-safe.

### Key integration points
- Angular communicates with Spring Boot through typed HTTP services.
- Spring Boot uses Spring Data JPA and PostgreSQL.
- Uploaded media is stored in object storage; only metadata and URLs are stored in PostgreSQL.
- Authentication uses short-lived access tokens and rotating refresh tokens. Prefer HttpOnly Secure SameSite cookies for refresh tokens.

## Development commands

```bash
# Frontend
cd apps/web && npm install && npm start
cd apps/web && npm run test
cd apps/web && npm run build

# Backend
cd apps/api && mvn spring-boot:run
cd apps/api && mvn test

# Guards
python -m unittest discover -s .claude/hooks -p "test_*.py"
python .claude/hooks/trace_check.py
```

## Critical rules

1. Keep controllers thin; put business rules in services/domain modules.
2. Enforce authorization in the backend. Angular route guards are UX only.
3. An owner may only access resources belonging to that owner.
4. Never trust client-supplied prices, totals, roles, owner IDs or availability.
5. Use `BigDecimal` and PostgreSQL `NUMERIC` for money.
6. Check all nights in `[check_in, check_out)` and reserve inventory in one transaction with row-level locking.
7. Persist a price/name snapshot on each booking.
8. Do not physically delete booking history.
9. Store booking status separately from payment status.
10. No online payment integration in the initial release.
11. Do not silently change approved requirements. Log a change request and ask the product owner.
12. Commits cite requirement IDs, e.g. `FR-003: add resort search`.

## Workflow

Follow `docs/WORKFLOW.md`: BRD → PRD → FRD → SPEC → test cases → implementation → verification. Keep `docs/traceability.md` synchronized.
