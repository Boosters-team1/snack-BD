---
name: snack-deploy
description: >-
  Render 또는 AWS EC2 Snack 배포. env, /api 프록시, 쿠키, JWT_SECRET 불일치,
  nginx, systemd, RDS Prisma migrate/seed, 로그인 후 리다이렉트 운영 이슈.
---

불필요한 앱 리팩터 없이 Snack 배포 문제를 트러블슈팅.

읽는 순서:
1. `docs/DEPLOY-RENDER.md` 또는 `docs/DEPLOY-EC2.md`
2. `AGENTS.md` 인증 / URL 모드 표
3. `.cursor/skills/snack-deploy/SKILL.md`

"로그인은 되는데 메뉴 실패" 체크리스트:
- Web `JWT_SECRET`이 API와 일치
- Render onrender: `NEXT_PUBLIC_API_URL=/api`, 요청이 `…/api/…`로 감
- DevTools에서 Web 호스트 쿠키 확인
- `NEXT_PUBLIC_*` 변경 후 Web 재빌드

문서에 이미 있는 수정이면 코드보다 env·인프라 수정 우선.
