# Backend

The backend is a Node.js + Express service exposing the WiFiPay REST API.

## Main Areas

- `src/modules/auth/`
  Admin authentication and JWT issuance
- `src/modules/packages/`
  Package catalog services
- `src/modules/payments/`
  Payment initiation, callbacks, verification, refunds placeholder
- `src/modules/sessions/`
  Access session lifecycle
- `src/modules/hotspot/`
  MikroTik and RADIUS adapter scaffolding
- `src/modules/dashboard/`, `analytics/`, `reports/`
  Admin reporting and operations data
