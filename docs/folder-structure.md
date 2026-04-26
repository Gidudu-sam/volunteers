# Folder Structure

```text
wifipay/
├── api/
│   ├── examples/
│   ├── openapi.yaml
│   └── README.md
├── backend/
│   ├── scripts/
│   ├── src/
│   │   ├── modules/
│   │   ├── routes/
│   │   └── shared/
│   ├── Dockerfile
│   └── package.json
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── README.md
├── docs/
│   ├── api.md
│   ├── architecture.md
│   ├── deployment.md
│   └── folder-structure.md
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── public/
│   ├── Dockerfile
│   └── package.json
├── .env.example
├── docker-compose.yml
├── package.json
└── README.md
```

## Responsibility Split

- `frontend/`: customer captive portal and admin dashboard
- `backend/`: REST API and application services
- `database/`: PostgreSQL schema and seed data
- `api/`: API contracts and examples
- `docs/`: architecture and deployment documentation
