# Beta Hardening Roadmap

## What Changed In This Phase

- Added multi-tenant schema primitives: `tenants`, `sites`, `routers`
- Added `usage_logs` for future accounting and bandwidth reporting
- Moved payment/session/voucher/device persistence into PostgreSQL-backed repositories
- Added operator control APIs for session actions, free vouchers, device blacklisting, and topology views
- Added basic rate limiting and shared-secret webhook protection

## Operator APIs

- `GET /api/v1/operators/sessions`
- `POST /api/v1/operators/sessions/:sessionId/disconnect`
- `POST /api/v1/operators/sessions/:sessionId/pause`
- `POST /api/v1/operators/sessions/:sessionId/extend`
- `POST /api/v1/operators/vouchers/free`
- `POST /api/v1/operators/devices/:deviceId/blacklist`
- `GET /api/v1/operators/topology`

## Remaining Gaps Before Pilot

- Replace mock MTN/Airtel provider behavior with real API adapters
- Replace simulated hotspot authorization with real MikroTik/RADIUS integration
- Add persistent webhook-event storage and stronger idempotency
- Add dashboard queries against PostgreSQL instead of local mock arrays
- Add automated end-to-end tests for pay-to-connect journey

## Suggested Next Sprint

1. Real mobile money adapters and callback verification
2. Real MikroTik hotspot activation and expiry enforcement
3. Live operator dashboard backed by PostgreSQL
4. Usage synchronization from router or RADIUS accounting
