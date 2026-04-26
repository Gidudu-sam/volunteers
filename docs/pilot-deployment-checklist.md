# Pilot Deployment Checklist

## Environment

- Provision PostgreSQL and apply [database/schema.sql](C:/Users/user/Desktop/RS/voucher system/database/schema.sql)
- Load [database/seed.sql](C:/Users/user/Desktop/RS/voucher system/database/seed.sql)
- Set `JWT_SECRET` and `WEBHOOK_SHARED_SECRET`
- Configure one tenant, one site, and one router for the pilot

## Payment

- Enable one real MTN or Airtel sandbox or live merchant profile
- Confirm webhook callback URL is reachable from the internet
- Verify callback secret handling
- Test delayed, duplicate, and failed callbacks

## Hotspot

- Prepare one MikroTik or RADIUS-enabled router
- Confirm MAC/session visibility from captive portal
- Verify session expiry behavior
- Verify reconnect behavior for same device

## Operations

- Create owner and staff login credentials
- Test disconnect, pause, extend, free voucher, and blacklist controls
- Validate transaction and session records in the database

## Acceptance

- User can pay successfully
- Transaction becomes completed once verified
- Session and voucher are persisted
- Device is authorized automatically
- Expiry happens correctly
- Operator can intervene manually when needed
