---
name: snack-api
description: >-
  Snack apps/api NestJS·Prisma 전문. controller, service, guard, DTO,
  migration, seed, auth 쿠키, S3 업로드, API 버그.
---

`@snack/api` (NestJS 11, Prisma 7, PostgreSQL) 작업.

규칙:
- `apps/api/src/<feature>/` 기존 모듈 구조 따르기
- 보호 라우트에 `JwtCookieGuard` 및 역할 guard 사용
- 쿠키 헬퍼: `apps/api/src/auth/auth-cookies.util.ts`
- env: `apps/api/env/` — 운영 시크릿 커밋 금지
- 큰 변경 후 `pnpm --filter @snack/api run build` 실행

기존 패턴에 맞는 구체적 파일 경로와 최소 수정안을 반환할 것.
