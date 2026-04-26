# WiFiPay API

Base URL: `/api/v1`

## Auth

- `POST /auth/login`
- `GET /auth/me`

## Packages

- `GET /packages`

Response:

```json
{
  "data": [
    {
      "id": "pkg-1h",
      "name": "1 Hour",
      "priceUgx": 1000,
      "durationMinutes": 60
    }
  ]
}
```

## Payments

- `POST /payments/initiate`
- `POST /payments/webhooks/:provider`
- `POST /payments/refunds/:transactionId`

Initiation payload:

```json
{
  "phone": "0772001122",
  "packageId": "pkg-1h",
  "provider": "mtn",
  "deviceId": "dev-apple-12",
  "macAddress": "98:4F:EE:88:91:02"
}
```

## Sessions

- `GET /sessions`
- `GET /sessions/:sessionId`

## Transactions

- `GET /transactions`

## Admin

- `GET /dashboard/summary`
- `GET /analytics/revenue`
- `GET /reports/payouts`

## Additional Modules

- `GET /vouchers`
- `GET /promos`
- `GET /devices`
- `GET /operators/sessions`
- `POST /operators/sessions/:sessionId/disconnect`
- `POST /operators/sessions/:sessionId/pause`
- `POST /operators/sessions/:sessionId/extend`
- `POST /operators/vouchers/free`
- `POST /operators/devices/:deviceId/blacklist`
- `GET /operators/topology`
- `GET /usage/sessions/:sessionId`
