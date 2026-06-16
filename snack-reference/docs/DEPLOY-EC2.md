# AWS EC2 배포 (Node + pnpm)

Render 대신 **EC2에서 API·Web을 직접 실행**하는 가이드입니다.  
**`apps/api`, `apps/web` 애플리케이션 소스는 수정하지 않아도 됩니다.** (환경 변수 + 서버 설정만)

관련 문서: [DEPLOY-RENDER.md](./DEPLOY-RENDER.md) · [DEPLOY-EC2-DUCKDNS.md](./DEPLOY-EC2-DUCKDNS.md) (DuckDNS + B안 실전) · 예시 설정 [`deploy/ec2/`](../deploy/ec2/)

---

## 1. 요약

| 항목 | EC2 |
|------|-----|
| 앱 코드 변경 | **불필요** |
| Render 전용 | `render.yaml`, `render-dist` → **미사용** |
| DB | **Amazon RDS (PostgreSQL)** 권장 |
| 파일·이미지 | 기존처럼 **S3 + CloudFront** (`AWS_*` env) |
| HTTPS | **Nginx** + Let’s Encrypt, 또는 **ALB + ACM** |
| 프로세스 | systemd / PM2, 루트 `pnpm prod:*` 스크립트 |

---

## 2. 아키텍처 선택

### A안 — 서브도메인 2개 (권장, 최초 설계와 동일)

| 역할 | URL | 프로세스 |
|------|-----|----------|
| Web | `https://example.com` | Next `:3000` |
| API | `https://api.example.com` | Nest `:4000` |

- Nginx가 443 → 각 포트로 프록시
- Web env: `NEXT_PUBLIC_API_URL=https://api.example.com` (rewrite **끔**)
- API env: `COOKIE_DOMAIN=.example.com`, `CORS_ORIGINS`/`FRONTEND_URL`=`https://example.com`

### B안 — Web 1개 + `/api` 프록시 (Render onrender와 동일 패턴)

| 역할 | URL |
|------|-----|
| 사용자 접속 | `https://example.com` 만 |
| API (브라우저) | `https://example.com/api/...` |

- Web env: `NEXT_PUBLIC_API_URL=/api`, `API_URL=http://127.0.0.1:4000`
- Next `rewrites`가 `/api` → 로컬 API로 전달 (코드에 이미 구현됨)
- API env: `COOKIE_DOMAIN=off`, `CORS_ORIGINS`/`FRONTEND_URL`=`https://example.com`

**둘 다 소스 변경 없이 env + Nginx만 맞추면 됩니다.**

---

## 3. AWS 리소스

| 리소스 | 용도 |
|--------|------|
| **EC2** | Ubuntu 22.04/24.04 LTS, t3.small 이상 권장 (빌드·Next 동시 실행) |
| **RDS PostgreSQL** | `DATABASE_URL`, `DIRECT_URL` |
| **보안 그룹** | 22(관리 IP만), 80·443(0.0.0.0/0), RDS는 EC2 SG에서만 5432 |
| **S3 / CloudFront** | 이미 API env에 있으면 그대로 |
| **Route 53** (선택) | `example.com`, `api.example.com` → EC2 또는 ALB |

EC2와 RDS는 **같은 VPC·리전**에 두세요.

---

## 4. EC2 서버 준비

```bash
# Node 24 (nvm 예시)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
source ~/.bashrc
nvm install 24.14.0
nvm use 24.14.0

corepack enable
corepack prepare pnpm@9.15.9 --activate

# Nginx + Certbot (HTTPS)
sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx git
```

앱 배치 경로 예: `/opt/snack` (git clone).

```bash
sudo mkdir -p /opt/snack && sudo chown "$USER:$USER" /opt/snack
git clone https://github.com/dolby527/snack-team1.git /opt/snack
cd /opt/snack
```

---

## 5. 환경 변수

앱은 `apps/api/env/.env.production`, `apps/web/env/.env.production` 을 읽습니다.  
(`next.config.ts` / API `main.ts`가 `NODE_ENV=production`일 때 로드)

**Git에 비밀값을 넣지 마세요.** EC2에서만 파일 생성:

```bash
cp deploy/ec2/env/api.env.example apps/api/env/.env.production
cp deploy/ec2/env/web.env.example apps/web/env/.env.production
# 편집 후 실제 RDS URL, JWT, AWS, SMTP, Toss 키 입력
```

### API (`apps/api/env/.env.production`)

| Key | A안 예시 | B안 예시 |
|-----|----------|----------|
| `NODE_ENV` | `production` | 동일 |
| `PORT` | `4000` | 동일 |
| `DATABASE_URL` | `postgresql://...@rds.../snack?sslmode=require` | 동일 |
| `DIRECT_URL` | `DATABASE_URL`과 동일 | 동일 |
| `JWT_SECRET` | 강한 랜덤 문자열 | 동일 |
| `JWT_ACCESS_SECRET` / `JWT_REFRESH_SECRET` | (사용 중이면 API와 맞춤) | 동일 |
| `FRONTEND_URL` | `https://example.com` | 동일 |
| `CORS_ORIGINS` | `https://example.com` | 동일 |
| `COOKIE_DOMAIN` | `.example.com` | `off` |
| `COOKIE_SECURE` | (HTTPS면 생략 또는 true) | 동일 |
| `AWS_*`, `SECRET_KEY`, `SMTP_*`, `GOOGLE_*` | Render와 동일 이전 | 동일 |
| `THROTTLE_AUTH_DISABLED` | 운영 시 **삭제** 또는 `false` | 동일 |

### Web (`apps/web/env/.env.production`)

| Key | A안 | B안 |
|-----|-----|-----|
| `NODE_ENV` | `production` | 동일 |
| `PORT` | `3000` | 동일 |
| `JWT_SECRET` | **API와 완전 동일** | 동일 |
| `NEXT_PUBLIC_API_URL` | `https://api.example.com` | `/api` |
| `API_URL` | `https://api.example.com` | `http://127.0.0.1:4000` |
| `NEXT_PUBLIC_CLIENT_KEY` | Toss 클라이언트 키 | 동일 |

`NEXT_PUBLIC_*` 변경 후에는 **반드시 재빌드** (`pnpm run prod:build`).

---

## 6. 빌드 · DB · 실행

```bash
cd /opt/snack
export NODE_ENV=production

pnpm install --frozen-lockfile --prod=false
pnpm run prod:build

# 최초·스키마 변경 시
pnpm run prod:migrate

# 시드 (최초 1회, RDS URL이 apps/api env에 있어야 함)
cd apps/api && pnpm run prisma:seed && cd ../..
```

**수동 기동 (테스트):**

```bash
pnpm run prod
# API :4000, Web :3000
```

**운영:** systemd 예시 → [`deploy/ec2/systemd/`](../deploy/ec2/systemd/)

---

## 7. Nginx

- A안: [`deploy/ec2/nginx/snack-two-hosts.conf.example`](../deploy/ec2/nginx/snack-two-hosts.conf.example)
- B안: [`deploy/ec2/nginx/snack-single-host-api-proxy.conf.example`](../deploy/ec2/nginx/snack-single-host-api-proxy.conf.example)

```bash
sudo cp deploy/ec2/nginx/snack-two-hosts.conf.example /etc/nginx/sites-available/snack
# 도메인·인증서 경로 수정
sudo ln -sf /etc/nginx/sites-available/snack /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

sudo certbot --nginx -d example.com -d api.example.com
```

B안은 Web 서버 블록만 Certbot, API는 Next rewrite로 처리합니다.

---

## 8. systemd (부팅 시 자동 기동)

```bash
sudo cp deploy/ec2/systemd/snack-api.service.example /etc/systemd/system/snack-api.service
sudo cp deploy/ec2/systemd/snack-web.service.example /etc/systemd/system/snack-web.service
# User=, WorkingDirectory= 경로 확인

sudo systemctl daemon-reload
sudo systemctl enable --now snack-api snack-web
sudo systemctl status snack-api snack-web
```

배포 업데이트 시:

```bash
cd /opt/snack && git pull
export NODE_ENV=production
pnpm install --frozen-lockfile --prod=false
pnpm run prod:build
pnpm run prod:migrate
sudo systemctl restart snack-api snack-web
```

---

## 9. 검증

| 확인 | 기대 |
|------|------|
| `curl -s https://api.example.com/health` (A안) | `200` |
| `curl -s https://example.com/api/health` (B안) | `200` |
| 브라우저 로그인 | `POST …/auth/login` 또는 `…/api/auth/login` → 201 |
| Cookies | `accessToken` on Web 호스트 |
| `/cart`, 메뉴 | `/login` 으로 튕기지 않음 |

---

## 10. Render → EC2 이전

1. RDS 생성 → 데이터 마이그레이션 (Render External URL → `pg_dump` / `pg_restore` 또는 seed 재실행)
2. EC2에 env·빌드·systemd·Nginx 적용
3. DNS를 EC2(또는 ALB)로 전환
4. `JWT_SECRET`·Toss·AWS 키는 Render와 **동일 값** 이전 가능 (세션 끊김 최소화)
5. Render 서비스는 DNS 전환 확인 후 중지

---

## 11. 트러블슈팅

| 증상 | 확인 |
|------|------|
| 로그인 후 메뉴만 `/login` | Web `JWT_SECRET` = API, Web **재빌드** |
| API 401, cart만 실패 | `CORS_ORIGINS`, `COOKIE_DOMAIN`, `NEXT_PUBLIC_API_URL` 조합 (A/B안 표 참고) |
| `JWT_SECRET is required` (Web) | `apps/web/env/.env.production` 또는 systemd `Environment=` |
| `Cannot find module dist/main.js` | `pnpm --filter @snack/api run build` 후 `apps/api/dist` 존재 확인 (Render의 `render-dist` 불필요) |
| DB 연결 실패 | RDS SG, `sslmode=require`, VPC |

---

## 12. Render와 비교

| | Render | EC2 |
|--|--------|-----|
| 설정 | Dashboard env | `env/.env.production` + Nginx + systemd |
| API 실행 | `render-dist/main.js` | `node dist/main.js` |
| DB | Render Postgres | RDS |
| 비용·제어 | 간편, Free 제한 | 직접 운영, 유연 |

앱 로직·인증 구조는 동일합니다. **배포 대상만 바꾸면 됩니다.**
