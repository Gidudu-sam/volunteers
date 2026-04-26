# Deployment Notes

## Local Docker

```bash
docker-compose up --build
```

Services:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:4000`
- PostgreSQL: `localhost:5432`

## Recommended Production Layout

- Frontend on Vercel or a Node container
- Backend on Render, Railway, Fly.io, ECS, or Kubernetes
- PostgreSQL on a managed service
- Background workers for payment verification and hotspot retries

## Before Production

- Replace mock mobile money adapters with real MTN/Airtel integrations
- Add secure password hashing and refresh token strategy
- Persist all domain data in PostgreSQL repositories
- Add logs, tracing, metrics, and alerting
- Harden webhook signature verification and admin RBAC
