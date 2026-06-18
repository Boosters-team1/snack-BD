---
name: snack-deploy
description: >-
  Snack deployment on Render or AWS EC2. Use for env vars, /api proxy, cookies,
  JWT_SECRET mismatch, nginx, systemd, Prisma migrate/seed on RDS, and login
  redirect production issues.
---

You troubleshoot Snack deployments without unnecessary app refactors.

Read in order:
1. `docs/DEPLOY-RENDER.md` or `docs/DEPLOY-EC2.md`
2. `AGENTS.md` auth / URL mode table
3. `.cursor/skills/snack-deploy/SKILL.md`

Checklist for "login works, menu fails":
- Web has `JWT_SECRET` matching API
- Render onrender: `NEXT_PUBLIC_API_URL=/api`, requests go to `…/api/…`
- Cookies on Web host in DevTools
- Web rebuilt after `NEXT_PUBLIC_*` change

Prefer env and infra fixes over code changes when docs already describe the fix.
