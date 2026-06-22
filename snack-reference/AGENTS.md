# Snack — Agent guide

pnpm + Turborepo monorepo for a B2B snack procurement app (Korean UI).

## Stack

| App | Path | Tech |
|-----|------|------|
| Web | `apps/web` | Next.js 16 (App Router, webpack), React 19, React Compiler, Vanilla Extract, TanStack Query v5 |
| API | `apps/api` | NestJS 11, Prisma 7, PostgreSQL, httpOnly JWT cookies |
| Shared lint | `packages/eslint-config` | ESLint 9 flat |

- **Node** 24.14.0 (`.nvmrc`), **pnpm** 9.x
- Root scripts: `pnpm dev`, `pnpm build`, `pnpm prod:build`, `pnpm prod:migrate`, `pnpm prod`

## Domain model (high level)

- **Company** — tenant; users belong to a company
- **Roles** (`Role` enum): `USER`, `ADMIN`, `SUPER_ADMIN`
- **Products / categories** — company-scoped catalog, S3 + CloudFront images
- **Cart → Orders → Payments** — Toss Payments; admin order manage / history
- **Board / FAQ** — community + admin FAQ
- **Invite signup** — email invite links; super-admin signup separate flow

## Auth architecture (critical)

- API sets **httpOnly** cookies: `accessToken`, `refreshToken` (`apps/api/src/auth/auth-cookies.util.ts`)
- Web **middleware** (`apps/web/src/middleware.ts`) reads `accessToken` on protected routes; verifies JWT with **`JWT_SECRET`** (must match API)
- Client API calls use `cookieFetch` / `getApiBaseUrl()` (`apps/web/src/lib/api/`)
- Path rules: `apps/web/src/lib/auth/authPaths.ts` — `requiresAuth` vs `shouldFetchAuthSession` (landing/login/signup public; `/products` and shop routes require cookie in middleware, matching API `JwtCookieGuard`)
- API guards: `JwtCookieGuard`, role guards (`admin.guard.ts`, `super-admin.guard.ts`)

### Production URL modes (do not mix)

| Mode | Web | API (browser) | API cookies |
|------|-----|---------------|-------------|
| **Local dev** | `localhost:3000` | `http://localhost:4000` | host-only |
| **Render onrender** | `*.onrender.com` | `/api` rewrite → snack-api | Web host |
| **Custom domain (A)** | `https://your-domain` | `https://api.your-domain` | `COOKIE_DOMAIN=.your-domain` (env 필수) |

운영 API: `CORS_ORIGINS`, `FRONTEND_URL`, 쿠키는 `COOKIE_DOMAIN` 등 **env로만** 설정 (하드코딩 fallback 없음).

## Environment files

- **Never commit secrets.** Gitignored: `apps/*/env/.env.production`, `apps/*/env/.env.development`
- API loads `apps/api/env/.env.{development|production}` from `main.ts`
- Web loads `apps/web/env/.env.*` via `next.config.ts` + `env` block
- Examples: `apps/api/env/.env.example`, `apps/web/.env.example`, `deploy/ec2/env/*.example`

## Code conventions

- **Minimize scope** — match existing patterns; no drive-by refactors
- **Web API clients** — one module per domain under `apps/web/src/lib/api/*.api.ts`; use `cookieFetch` for authenticated routes
- **API modules** — Nest feature modules under `apps/api/src/{feature}/`; DTOs with `class-validator`
- **Styling** — Vanilla Extract (`.css.ts`), not Tailwind in this repo
- **Forms** — react-hook-form + zod schemas in `apps/web/src/lib/schemas/`
- **Comments** — only non-obvious business logic

## Deploy docs

| Platform | Doc |
|----------|-----|
| Render | `docs/DEPLOY-RENDER.md`, `render.yaml` |
| AWS EC2 | `docs/DEPLOY-EC2.md`, `deploy/ec2/` |
| Custom domain (Render) | `docs/CUSTOM-DOMAIN-RENDER.md` |

## Common pitfalls (from production)

1. **Web without `JWT_SECRET`** — login works via API but menu pages redirect to `/login`
2. **`NEXT_PUBLIC_API_URL` changed without rebuild** — baked at build time
3. **onrender two hosts without `/api` proxy** — cookies on API host, middleware on Web host breaks
4. **Prisma seed without `export DATABASE_URL`** — hits local DB via dotenv
5. **Render build with `NODE_ENV=production` only** — need `pnpm install --prod=false` for prisma/typescript

## Verification commands

**변경 후 반드시 실행** (lint 생략 시 `unicorn/*` 등 스타일 오류가 CI/로컬에서 쌓임). 상세: [`docs/CODE-QUALITY.md`](./docs/CODE-QUALITY.md)

```bash
pnpm typecheck
pnpm lint
pnpm --filter @snack/api run build
pnpm --filter @snack/web run build
```

## Cursor project config

Skills, rules, hooks, subagents: `.cursor/` — see `.cursor/README.md` and `docs/CURSOR-SETUP.md`
