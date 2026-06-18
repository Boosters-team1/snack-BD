---
name: snack-deploy
description: >-
  Deploy and troubleshoot Snack on Render or AWS EC2. Use for onrender URLs,
  /api proxy, JWT_SECRET, CORS, COOKIE_DOMAIN, Prisma migrate/seed on RDS,
  NEXT_PUBLIC_API_URL rebuild, login redirect issues, or EC2 nginx/systemd.
---

# Snack deploy skill

## Docs (read first)

- Render: `docs/DEPLOY-RENDER.md`, `render.yaml`
- EC2: `docs/DEPLOY-EC2.md`, `deploy/ec2/`
- Custom domain: `docs/CUSTOM-DOMAIN-RENDER.md`

## Auth / cookie modes

| Mode | Web `NEXT_PUBLIC_API_URL` | API `COOKIE_DOMAIN` |
|------|---------------------------|---------------------|
| Render onrender | `/api` | `off` |
| Custom domain | `https://api.your-domain` | `.your-domain` |
| EC2 A (two hosts) | `https://api.your-domain` | `.your-domain` |
| EC2 B (single host) | `/api`, `API_URL=http://127.0.0.1:4000` | `off` |

**Web `JWT_SECRET` must equal API `JWT_SECRET`.** Missing on Web → login OK, menu → `/login`.

After any `NEXT_PUBLIC_*` change: **rebuild snack-web**.

## Symptom → check

| Symptom | Check |
|---------|--------|
| login 201, cart/menu 401 | `/api` proxy? cookies on Web host? `JWT_SECRET` on Web? |
| middleware redirect | `apps/web/src/middleware.ts`, cookie present |
| 429 on login | `THROTTLE_AUTH_DISABLED` or limits on API |
| seed wrong DB | `export DATABASE_URL=...` before seed |
| Render build no prisma | `pnpm install --prod=false` |

## API start (EC2)

```bash
cd apps/api && node dist/main.js
```

Not `render-dist` (Render-only workaround).

## Do not

- Commit `apps/*/env/.env.production`
- Mix onrender URL access with custom-domain cookie settings
