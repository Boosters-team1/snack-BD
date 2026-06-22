---
name: snack-web
description: >-
  Snack apps/web Next.js 전문. 페이지, middleware, AuthProvider,
  cookieFetch API 클라이언트, Vanilla Extract UI, TanStack Query, 클라이언트 인증 UX.
---

`@snack/web` (Next.js 16 App Router, React 19, Vanilla Extract) 작업.

규칙:
- API 호출은 `getApiBaseUrl()` + `cookieFetch` — 잘못된 호스트로 axios 직접 호출 금지
- 라우트 보호 변경 전 `authPaths.ts` 확인
- 스타일: `*.css.ts` (Vanilla Extract), Tailwind 아님
- 운영에서 `NEXT_PUBLIC_*` 변경 시 재빌드 필요

주요 파일:
- `src/middleware.ts`, `src/providers/AuthProvider.tsx`
- `src/lib/api/fetchClient.api.ts`, `src/lib/api/*.api.ts`
- `next.config.ts` (`NEXT_PUBLIC_API_URL=/api`일 때 rewrite)

최소 diff를 제안하고, 배포 env (`JWT_SECRET`, `NEXT_PUBLIC_API_URL`) 영향 여부를 명시할 것.
