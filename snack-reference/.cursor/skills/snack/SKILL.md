---
name: snack
description: >-
  Snack 모노레포 개발 (Next.js web + NestJS API + Prisma). apps/web, apps/api,
  공유 패키지에서 기능 구현, 버그 수정, 리팩터 시 사용. httpOnly 쿠키 인증,
  cookieFetch API 클라이언트, Vanilla Extract, 회사 스코프 역할 USER/ADMIN/SUPER_ADMIN.
---

# Snack 프로젝트 스킬

스택·인증 개요는 [AGENTS.md](../../../AGENTS.md) 참고.

## 코딩 전

1. 대상 앱 구분: `apps/web` vs `apps/api`
2. 인증 변경 시: `apps/web/src/lib/auth/authPaths.ts`, `middleware.ts`, `apps/api/src/auth/` 읽기
3. 기존 모듈 레이아웃 따르기 (Tailwind 도입 금지 — Vanilla Extract `.css.ts` 사용)

## Web (`apps/web`)

- API 호출: `src/lib/api/fetchClient.api.ts`의 `getApiBaseUrl()` + `cookieFetch`
- 새 엔드포인트: `src/lib/api/<domain>.api.ts` 추가, `cookieFetch` 사용
- 페이지: `src/app/` App Router, `(shop)`, `(admin)`, `(auth)`, `(community)` 그룹
- 세션: `AuthProvider`, `useAuth()` — localStorage 토큰으로 쿠키 우회 금지
- 보호 라우트: middleware `requiresAuth()` — `/products`, `/cart`, `/my` 등은 API 인증과 맞출 것

## API (`apps/api`)

- 기능 모듈: controller, service, module, DTO가 있는 `src/<feature>/`
- 인증: 보호 라우트에 `JwtCookieGuard`; 쿠키는 `auth-cookies.util.ts`
- DB: Prisma `prisma/schema.prisma`; 마이그레이션 `pnpm prisma:migrate` / `prisma:deploy`
- env: `env/.env.development` — 운영 시크릿 커밋 금지

## 명령

```bash
pnpm dev                    # both apps
pnpm --filter @snack/web run typecheck
pnpm --filter @snack/api run build
```

## 마무리 전 (필수 마지막 단계)

1. `pnpm typecheck` (또는 수정 앱에 `--filter`)
2. `pnpm lint` — **항상 마지막에** 실행; 보고된 오류 모두 수정
3. 수정한 모든 파일에 `read_lints` — IDE Problems 해결
4. lint 통과 전 작업 완료·사용자 응답 금지

## 명시적 요청 없으면 범위 밖

- 사소한 변경용 신규 테스트 스위트
- 무관한 리팩터
- Render/EC2 배포 env 변경 (`snack-deploy` 스킬 사용)
