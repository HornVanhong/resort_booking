# Architecture Decision Records

## ADR-001: Angular frontend
- **Status:** Proposed
- **Decision:** Use Angular standalone components, Router, Signals, RxJS and Reactive Forms.
- **Reason:** Structured frontend architecture for customer, owner and admin workflows.

## ADR-002: Spring Boot modular monolith
- **Status:** Proposed
- **Decision:** One Java 21 Spring Boot API organized by business domain.
- **Reason:** Simpler transactions and operations for the MVP than microservices.

## ADR-003: PostgreSQL inventory source of truth
- **Status:** Proposed
- **Decision:** Use transactional PostgreSQL row locks for inventory reservations.
- **Reason:** Prevent concurrent overselling and preserve consistency.

## ADR-004: Pay at property
- **Status:** Proposed
- **Decision:** Do not integrate online payment in MVP.
- **Reason:** Reduce launch complexity while validating marketplace demand.
