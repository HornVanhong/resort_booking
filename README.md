# Resort Booking Cambodia

A bilingual (Khmer/English) multi-resort marketplace for Cambodia. Customers discover resorts and reserve rooms with pay-at-property in the initial release. Resort owners manage listings, room inventory and reservations; platform administrators review listings and manage the marketplace.

## Technology

- Frontend: Angular 21, TypeScript, standalone components, Signals, RxJS, Angular Router, Reactive Forms, Tailwind CSS
- Backend: Java 21, Spring Boot 3, Spring Security, Spring Data JPA, Bean Validation
- Database: PostgreSQL + Flyway
- Optional infrastructure: Redis, S3-compatible object storage, email provider
- Tests: Vitest (frontend), Playwright (E2E), JUnit 5 / Spring Boot Test (backend)

## Repository layout

```text
apps/web/             Angular customer, owner and admin application
apps/api/             Spring Boot REST API
infrastructure/       Docker and deployment configuration
docs/                 Product, architecture, API, test and delivery documents
```

## Prerequisites

- Node.js 22.12+ and npm
- Java 21
- Maven 3.9+ (or use the Maven wrapper when added)
- Docker Desktop / Docker Engine with Compose

## Local setup

1. Copy `.env.example` to `.env` and review values.
2. Start PostgreSQL:

   ```bash
   docker compose up -d postgres
   ```

3. Start the API:

   ```bash
   cd apps/api
   mvn spring-boot:run
   ```

4. Start the Angular app in another terminal:

   ```bash
   cd apps/web
   npm install
   npm start
   ```

5. Open `http://localhost:4200`. API base URL: `http://localhost:8080/api/v1`.

The first increment is a foundation scaffold, not a complete booking product. Authentication, resort management, inventory and reservation workflows are specified in `docs/` and will be implemented in traceable phases.

## Development

```bash
# Frontend
cd apps/web && npm install && npm start
npm run test
npm run build

# Backend
cd apps/api && mvn test
mvn spring-boot:run

# Project guard tests
python -m unittest discover -s .claude/hooks -p "test_*.py"
python .claude/hooks/trace_check.py
```

## Product decisions

- Market: Cambodia
- Languages: English (`en`) and Khmer (`km`)
- Currency: USD initially
- Business model: multi-resort marketplace
- Initial payment: pay at resort; no online payment processing
- Booking policy: instant confirmation only after transactional inventory reservation
- Backend architecture: modular monolith
