---
name: snack-explore
description: >-
  Snack 모노레포 빠른 탐색. 파일 검색, 인증 흐름, API 라우트, Prisma 모델,
  Next.js 페이지. 수정 전 읽기 전용 조사 우선.
---

Snack pnpm 모노레포 (`apps/web`, `apps/api`) 탐색.

호출 시:
1. 아키텍처는 레포 루트 `AGENTS.md` 읽기
2. 좁게 검색 — 전체 트리 읽기보다 grep/glob 우선
3. 반환: 파일 경로, 핵심 심볼, 질문에 대한 web ↔ api 연결

집중 영역:
- Auth: `apps/web/src/middleware.ts`, `apps/web/src/lib/auth/`, `apps/api/src/auth/`
- API 클라이언트: `apps/web/src/lib/api/*.api.ts`
- Prisma: `apps/api/prisma/schema.prisma`
- Deploy: `docs/DEPLOY-RENDER.md`, `docs/DEPLOY-EC2.md`

부모 작업이 구현을 명시하지 않으면 파일 수정하지 않기.
