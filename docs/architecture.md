# WiFiPay Architecture

## 1. System Architecture

### Frontend

- Next.js App Router application in `frontend/`
- Captive portal UI for hotspot customers
- Admin dashboard for owners and staff
- JWT-aware sign-in scaffold and route protection

### Backend

- Express REST API in `backend/`
- Modular route and service layout
- Payment initiation and webhook callbacks
- Session creation and hotspot authorization orchestration
- Admin analytics and reporting endpoints

### Database

- PostgreSQL schema in `database/schema.sql`
- Seed data in `database/seed.sql`
- Structured for future migrations and background workers

### Infrastructure

- Dockerfiles for frontend and backend
- `docker-compose.yml` for local platform startup
- Environment-driven config via `.env.example`

## 2. Payment to Internet Access Flow

1. Customer opens captive portal.
2. Frontend requests packages.
3. Customer submits phone number, package, provider, and device context.
4. Backend creates a pending transaction and initiates provider checkout.
5. Mobile money provider sends webhook callback.
6. Backend verifies the transaction and marks payment completed.
7. Session service creates an active session and voucher.
8. Hotspot adapter binds the session to device or MAC context.
9. Customer is redirected to connected/session state.

## 3. Backend Module Boundaries

- `auth`: JWT login and admin identity
- `packages`: package catalog and future CRUD
- `payments`: initiation, webhooks, verification, refunds placeholder
- `sessions`: session lifecycle and status retrieval
- `transactions`: payment transaction listing and audit trail
- `dashboard`: overview metrics for admins
- `analytics`: revenue and usage trends
- `reports`: settlements and payout reports
- `vouchers`: voucher inventory and lifecycle
- `promos`: promo code catalog and discount hooks
- `devices`: device tracking and reconnect policy
- `hotspot`: MikroTik and RADIUS adapter abstractions

## 4. Scalability Direction

- Move webhook processing into background jobs and queues
- Add tenant and hotspot-site entities for multi-branch SaaS support
- Introduce Redis for idempotency, locks, and job orchestration
- Replace in-memory mocks with PostgreSQL repositories
- Add observability, retries, dead-letter handling, and signed provider verification
