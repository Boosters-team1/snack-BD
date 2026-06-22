---
name: snack-deploy
description: >-
  Render 또는 AWS EC2에서 Snack 배포·트러블슈팅. onrender URL, /api 프록시,
  JWT_SECRET, CORS, COOKIE_DOMAIN, RDS Prisma migrate/seed,
  NEXT_PUBLIC_API_URL 재빌드, 로그인 리다이렉트, EC2 nginx/systemd.
---

# Snack 배포 스킬

## 문서 (먼저 읽기)

- Render: `docs/DEPLOY-RENDER.md`, `render.yaml`
- EC2: `docs/DEPLOY-EC2.md`, `deploy/ec2/`
- 커스텀 도메인: `docs/CUSTOM-DOMAIN-RENDER.md`

## 인증 / 쿠키 모드

| 모드 | Web `NEXT_PUBLIC_API_URL` | API `COOKIE_DOMAIN` |
|------|---------------------------|---------------------|
| Render onrender | `/api` | `off` |
| Custom domain | `https://api.your-domain` | `.your-domain` |
| EC2 A (two hosts) | `https://api.your-domain` | `.your-domain` |
| EC2 B (single host) | `/api`, `API_URL=http://127.0.0.1:4000` | `off` |

**Web `JWT_SECRET`은 API `JWT_SECRET`과 동일해야 함.** Web에 없으면 → 로그인 OK, 메뉴 → `/login`.

`NEXT_PUBLIC_*` 변경 후: **snack-web 재빌드** 필수.

## 증상 → 확인

| 증상 | 확인 |
|------|------|
| login 201, cart/menu 401 | `/api` 프록시? Web 호스트 쿠키? Web `JWT_SECRET`? |
| middleware 리다이렉트 | `apps/web/src/middleware.ts`, 쿠키 존재 |
| login 429 | `THROTTLE_AUTH_DISABLED` 또는 API 제한 |
| seed가 잘못된 DB | seed 전 `export DATABASE_URL=...` |
| Render 빌드에 prisma 없음 | `pnpm install --prod=false` |

## API 시작 (EC2)

```bash
cd apps/api && node dist/main.js
```

`render-dist` 아님 (Render 전용 우회).

## 하지 말 것

- `apps/*/env/.env.production` 커밋
- onrender URL 접근과 커스텀 도메인 쿠키 설정 혼용
