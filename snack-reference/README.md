# snack

pnpm + Turborepo monorepo.

## Requirements

- Node.js **24.14.0** (`.nvmrc`; `engines` may warn if you use another version — align with spec via `nvm` / `fnm`)
- pnpm **9.x**

## Scripts

| Command          | Description           |
| ---------------- | --------------------- |
| `pnpm dev`       | Dev (Turborepo)       |
| `pnpm build`     | Production build      |
| `pnpm lint`      | ESLint                |
| `pnpm typecheck` | TypeScript `--noEmit` |
| `pnpm format`    | Prettier write        |

## Layout

- `apps/web` — Next.js 16 (App Router, webpack dev), React 19, React Compiler, Vanilla Extract, TanStack Query v5 
- `apps/api` — NestJS + **Prisma 7** (final schema only; new migrations from `pnpm prisma:migrate`; `env/.env.example`)
- `packages/eslint-config` — shared ESLint 9 flat config

## Deploy

| Platform | Doc |
| -------- | --- |
| Render | [docs/DEPLOY-RENDER.md](docs/DEPLOY-RENDER.md) |
| AWS EC2 | [docs/DEPLOY-EC2.md](docs/DEPLOY-EC2.md) · examples in [deploy/ec2/](deploy/ec2/) |

## Cursor AI

| Doc | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Agent context (stack, auth, deploy) |
| [CLAUDE.md](CLAUDE.md) | Short summary |
| [docs/CURSOR-SETUP.md](docs/CURSOR-SETUP.md) | Skills, rules, hooks, subagents |
