# FiveM Userpanel - Fullstack (Copy&Paste installer)

This archive contains a ready-to-edit fullstack template for a FiveM Userpanel.

Quick start (local, SQLite):
1. Copy `.env.example` to `.env` and set `DB_TYPE=sqlite` if you want local.
2. Start server: `cd server && npm install && npm run seed && node index.js`
3. Open client: serve `client/dist` with static server (or use Docker Compose setup included).

Docker quick start (Postgres + MinIO + Traefik):
1. Copy `.env.example` to `.env` and adjust values (especially secrets and email for Let's Encrypt).
2. `docker-compose up -d --build`
3. Server will be available at the domain configured in Traefik labels (example: up.localtest.me). For local testing, add an /etc/hosts entry to point that domain to 127.0.0.1.

Seed admin user:
- By default the seed script creates user `admin` with password `Admin123!` unless overridden with `SEED_ADMIN_USER` and `SEED_ADMIN_PASS`.

FiveM integration:
- Use the `/api/fivem/sync` endpoint with header `x-fivem-secret` matching `FIVEM_SHARED_SECRET` to create/sync users from your FiveM server.

Security:
- Change `JWT_SECRET` and `FIVEM_SHARED_SECRET` before deploying to production.
- Use HTTPS in production (Traefik + Let's Encrypt config is present in docker-compose labels).

Enjoy!
