# Snack (Claude / agent context)

Full guide: **[AGENTS.md](./AGENTS.md)**

## Quick facts

- Monorepo: `apps/web` (Next 16), `apps/api` (Nest + Prisma 7)
- Auth: httpOnly `accessToken` / `refreshToken` cookies; Web `middleware` + API `JwtCookieGuard`
- **`JWT_SECRET` must be identical on API and Web in production**
- API base URL: `getApiBaseUrl()` in `apps/web/src/lib/api/apiBase.ts`
- Render onrender: `NEXT_PUBLIC_API_URL=/api` + Next rewrite (`apps/web/next.config.ts`)

## Do not

- Commit `apps/*/env/.env.production` or real secrets
- Change auth/cookie behavior without checking `authPaths.ts` and deploy docs
- Force-push `main` without explicit user request

## Deploy

- Render: `docs/DEPLOY-RENDER.md`
- EC2: `docs/DEPLOY-EC2.md`

## Cursor skills

- `.cursor/skills/snack/SKILL.md` — feature work
- `.cursor/skills/snack-deploy/SKILL.md` — Render / EC2 / env
