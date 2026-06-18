---
name: snack
description: >-
  Snack monorepo development (Next.js web + NestJS API + Prisma). Use when
  implementing features, fixing bugs, or refactoring in apps/web, apps/api, or
  shared packages. Covers auth cookies, cookieFetch API clients, Vanilla Extract,
  and company-scoped roles USER/ADMIN/SUPER_ADMIN.
---

# Snack project skill

Read [AGENTS.md](../../../../AGENTS.md) for stack and auth overview.

## Before coding

1. Identify app: `apps/web` vs `apps/api`
2. For auth changes: read `apps/web/src/lib/auth/authPaths.ts`, `middleware.ts`, `apps/api/src/auth/`
3. Match existing module layout (do not introduce Tailwind — use Vanilla Extract `.css.ts`)

## Web (`apps/web`)

- API calls: `getApiBaseUrl()` + `cookieFetch` in `src/lib/api/fetchClient.api.ts`
- New endpoint: add `src/lib/api/<domain>.api.ts`, use `cookieFetch`
- Pages: App Router under `src/app/` route groups `(shop)`, `(admin)`, `(auth)`, `(community)`
- Session: `AuthProvider`, `useAuth()` — do not bypass cookies with localStorage tokens
- Protected routes: `requiresAuth()` in middleware — `/products`, `/cart`, `/my`, etc. align with API auth

## API (`apps/api`)

- Feature module: `src/<feature>/` with controller, service, module, DTOs
- Auth: `JwtCookieGuard` on protected routes; cookies via `auth-cookies.util.ts`
- DB: Prisma schema `prisma/schema.prisma`; migrations via `pnpm prisma:migrate` / `prisma:deploy`
- Env: `env/.env.development` — never commit production secrets

## Commands

```bash
pnpm dev                    # both apps
pnpm --filter @snack/web run typecheck
pnpm --filter @snack/api run build
```

## Before finishing (mandatory last step)

1. `pnpm typecheck` (or scoped `--filter` for the touched app)
2. `pnpm lint` — **always run last**; fix all reported errors
3. `read_lints` on every file you edited — resolve IDE Problems when fixable
4. Do not mark the task done or reply to the user until lint passes

## Out of scope without explicit request

- New test suites for trivial changes
- Unrelated refactors
- Changing deploy env on Render/EC2 (use `snack-deploy` skill)
