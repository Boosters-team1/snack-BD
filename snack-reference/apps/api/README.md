# @snack/api

NestJS API app. Use this package to migrate (Express) routes and services over time.

## Environment

1. Copy `env/.env.example` → `env/.env.development` (or edit the tracked local file if your team commits dev envs).
2. Set **`DATABASE_URL`** (PostgreSQL). 

`main.ts` loads `env/.env.development` (or `env/.env.production` when `NODE_ENV=production`).

## Prisma

- **Schema only:** `prisma/schema.prisma` holds the target DB shape
- **No migration history** in this repo — start a new migration line from here.

**New DB (recommended):** from `apps/api`:

```bash
pnpm prisma:migrate
```

Create the first migration (e.g. name `init`) and apply it.

**Existing DB already has these tables** (e.g. you pointed `DATABASE_URL` at the old app DB): either use a fresh database URL for Nest, or baseline with Prisma’s docs (`prisma migrate diff` / `migrate resolve`) so history matches reality — do not blindly `migrate dev` on production data without a plan.

| Command                | Description              |
| ---------------------- | ------------------------ |
| `pnpm prisma:generate` | Regenerate Prisma Client |
| `pnpm prisma:migrate`  | `prisma migrate dev`     |
| `pnpm prisma:deploy`   | `prisma migrate deploy`  |
| `pnpm prisma:studio`   | Prisma Studio            |

`pnpm build` runs **`prisma generate`** before `nest build` (does not require a `migrations/` folder).

## Scripts

| Command                        | Description                       |
| ------------------------------ | --------------------------------- |
| `pnpm dev`                     | Watch mode (`nest start --watch`) |
| `pnpm build`                   | `prisma generate` + Nest compile  |
| `pnpm start`                   | Run `dist/main.js`                |
| `pnpm lint` / `pnpm typecheck` | Quality checks                    |

## Port

Default **4000** (`PORT` env overrides). Leaves **5001** free for the legacy Express app.

## Endpoints (scaffold)

- `GET /` — JSON placeholder
- `GET /health` — `{ "status": "ok", "database": "connected" }` (runs `SELECT 1` via Prisma)
