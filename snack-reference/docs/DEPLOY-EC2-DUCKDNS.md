# EC2 + DuckDNS 배포 실전 가이드 (B안)

**DuckDNS**로 공인 도메인 없이 EC2에 Snack을 올릴 때의 절차·소스 수정·트러블슈팅을 정리한 문서입니다.

- 일반 EC2 가이드: [DEPLOY-EC2.md](./DEPLOY-EC2.md)
- 예시 설정 파일: [`deploy/ec2/`](../deploy/ec2/)
- Render 배포: [DEPLOY-RENDER.md](./DEPLOY-RENDER.md)

**예시 도메인:** `snack-team1.duckdns.org` → EC2 탄력 IP `3.37.43.94`  
**아키텍처:** **B안** (단일 호스트 + Next `/api` → `127.0.0.1:4000`)

---

## 1. 요약

| 항목 | 내용 |
|------|------|
| EC2 OS | Amazon Linux → SSH 사용자 **`ec2-user`** (Ubuntu 아님) |
| 인스턴스 | t3.micro 가능 (RAM 1GB) → **swap 2GB**·순차 빌드 권장 |
| DNS | [DuckDNS](https://www.duckdns.org/) → A 레코드 = EC2 퍼블릭 IP |
| DB | RDS PostgreSQL (`snack` DB, `postgres` 사용자) |
| 공개 URL | `http://snack-team1.duckdns.org` (HTTPS는 Certbot 이후) |
| 앱 경로 | `/opt/snack` |
| 프로세스 | API `:4000`, Web `:3000`, Nginx `:80` → Web 프록시 |

---

## 2. 소스 코드 변경 (저장소)

EC2/RDS 배포를 위해 **로컬에서 반영한 코드**입니다. EC2에는 `git pull` 또는 `scp`로 동기화합니다.

### 2.1 RDS TLS — `pg` Pool (`apps/api`)

| 파일 | 설명 |
|------|------|
| [`apps/api/src/prisma/pg-pool.ts`](../apps/api/src/prisma/pg-pool.ts) | `createPgPool()`: RDS URL 감지, `sslmode` 제거 후 `ssl: { rejectUnauthorized: false, … }` |
| [`apps/api/src/prisma/prisma.service.ts`](../apps/api/src/prisma/prisma.service.ts) | `PrismaPg(createPgPool(connectionString))` |
| [`apps/api/prisma/seed.ts`](../apps/api/prisma/seed.ts) | 시드도 `createPgPool` 사용 |

**증상:** `P2010` / `TlsConnectionError` / `self-signed certificate in certificate chain`  
**확인:** `grep rejectUnauthorized apps/api/dist/prisma/pg-pool.js`

### 2.2 EC2 빌드 — `@types/pg` 대안 (t3.micro OOM)

| 파일 | 설명 |
|------|------|
| [`apps/api/src/pg-module.d.ts`](../apps/api/src/pg-module.d.ts) | `pnpm add @types/pg`가 OOM 날 때 `nest build`용 최소 선언 |
| `apps/api/package.json` | devDependency `@types/pg` (여유 있는 환경) |

### 2.3 Web 빌드 — middleware (`apps/web`)

| 파일 | 설명 |
|------|------|
| [`apps/web/src/middleware.ts`](../apps/web/src/middleware.ts) | `config.matcher`를 **일반 문자열**로 (Next 16에서 `String.raw` 빌드 오류 방지) |

```ts
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon\\.ico).*)'],
};
```

---

## 3. AWS 리소스

### 3.1 EC2

- AMI: **Amazon Linux**
- SSH: `ssh -i snack-team1.pem ec2-user@<퍼블릭-IP>`
- 보안 그룹 인바운드:
  - **22** — 관리 IP만 (또는 `/32`)
  - **80** — `0.0.0.0/0` (HTTP)
  - **443** — HTTPS(Certbot) 사용 시

### 3.2 DuckDNS

1. DuckDNS에서 서브도메인 생성 (예: `snack-team1`)
2. IP를 EC2 **탄력 IP**로 설정
3. 확인: `dig +short snack-team1.duckdns.org` → EC2 IP와 동일

### 3.3 RDS PostgreSQL

| 항목 | 예시 |
|------|------|
| 엔드포인트 | `database-1.xxxx.ap-northeast-2.rds.amazonaws.com:5432` |
| DB 이름 | `snack` (빈 DB면 `CREATE DATABASE snack`) |
| 사용자 | `postgres` (URL에 `postgresql` 아님) |
| URL | `postgresql://postgres:PASSWORD@host:5432/snack?sslmode=require` |

**보안 그룹:** RDS 인바운드 **TCP 5432** ← EC2 보안 그룹 (또는 콘솔 “EC2 연결”).

| 오류 | 원인 |
|------|------|
| P1001 | RDS SG / VPC |
| P1000 | 비밀번호·사용자명 |
| P2010 / TLS | `pg-pool.ts` 미반영 또는 API 미재빌드 |

비밀번호 로테이션 후 → EC2 `apps/api/env/.env.production`만 수정 (이미 migrate 됐으면 재 migrate 불필요).

---

## 4. EC2 초기 설정

### 4.1 클론·도구

```bash
sudo mkdir -p /opt/snack && sudo chown ec2-user:ec2-user /opt/snack
cd /opt/snack
git clone https://github.com/<org>/<repo>.git .
# Node 24.x, pnpm 9.x 설치 (nvm 등)
```

### 4.2 Swap (t3.micro 권장)

```bash
sudo dd if=/dev/zero of=/swapfile bs=1M count=2048
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

### 4.3 환경 파일

```bash
cp deploy/ec2/env/api.env.example apps/api/env/.env.production
cp deploy/ec2/env/web.env.example apps/web/env/.env.production
# 편집: RDS, JWT, AWS, FRONTEND_URL, CORS, 쿠키 (§5)
```

맥에서 scp:

```bash
scp -i ~/path/snack-team1.pem apps/api/env/.env.production ec2-user@<IP>:/opt/snack/apps/api/env/
scp -i ~/path/snack-team1.pem apps/web/env/.env.production ec2-user@<IP>:/opt/snack/apps/web/env/
```

### 4.4 설치·빌드

```bash
cd /opt/snack
export NODE_ENV=production
export NODE_OPTIONS=--max-old-space-size=1536

pnpm install --frozen-lockfile --prod=false

# OOM 방지: 순차 빌드
pnpm --filter @snack/api run build
pnpm --filter @snack/web run build
# 또는: pnpm run prod:build  (turbo --concurrency=1 권장)
```

`pnpm add @types/pg`가 OOM이면 → `apps/api/src/pg-module.d.ts`만 추가 후 `pnpm --filter @snack/api run build`.

### 4.5 DB

```bash
export NODE_ENV=production
pnpm run prod:migrate
pnpm --filter @snack/api run prisma:seed   # 초기 데이터 필요 시
```

RDS 연결 테스트:

```bash
curl -s http://127.0.0.1:4000/health
# {"status":"ok","database":"connected"}
```

---

## 5. 환경 변수 (B안 + DuckDNS HTTP)

### 5.1 API — `apps/api/env/.env.production`

```env
NODE_ENV=production
PORT=4000

DATABASE_URL=postgresql://postgres:PASSWORD@....rds.amazonaws.com:5432/snack?sslmode=require
DIRECT_URL=postgresql://postgres:PASSWORD@....rds.amazonaws.com:5432/snack?sslmode=require

JWT_SECRET=<강한-랜덤-문자열>
JWT_ACCESS_SECRET=<API와-맞춤>
JWT_REFRESH_SECRET=<API와-맞춤>

# DuckDNS + HTTP (Certbot 전)
FRONTEND_URL=http://snack-team1.duckdns.org
CORS_ORIGINS=http://snack-team1.duckdns.org
COOKIE_DOMAIN=off
COOKIE_SAMESITE=lax
COOKIE_SECURE=false

# AWS S3/SES, Toss, MAIL_PROVIDER 등 — DEPLOY-EC2.md 참고
```

**HTTP 로그인 실패 주의:** `COOKIE_DOMAIN=off`만 두면 API가 `Secure`+`SameSite=None` 쿠키를 붙여 **HTTP에서 브라우저가 쿠키를 저장하지 않음**. 반드시 `COOKIE_SAMESITE=lax`, `COOKIE_SECURE=false` (또는 HTTPS + Certbot 후 `https://` URL로 변경).

### 5.2 Web — `apps/web/env/.env.production`

```env
NODE_ENV=production
PORT=3000

JWT_SECRET=<API와-완전-동일>

NEXT_PUBLIC_API_URL=/api
API_URL=http://127.0.0.1:4000
```

`NEXT_PUBLIC_*` 또는 `JWT_SECRET` 변경 시 → **Web 재빌드 필수**.

### 5.3 HTTPS 적용 후 (Certbot)

```env
FRONTEND_URL=https://snack-team1.duckdns.org
CORS_ORIGINS=https://snack-team1.duckdns.org
COOKIE_DOMAIN=off
# COOKIE_SAMESITE / COOKIE_SECURE 는 production 기본(HTTPS)에 맞게 조정
```

Web **재빌드** 후 `https://` 로만 접속.

---

## 6. 앱 실행

### 6.1 수동 (테스트)

```bash
cd /opt/snack
export NODE_ENV=production
pnpm run prod
# API :4000, Web :3000
```

SSH 끊김 방지: `screen -S snack` 후 실행 → `Ctrl+A`, `D`.

API만:

```bash
cd /opt/snack/apps/api && NODE_ENV=production node dist/main.js
```

### 6.2 systemd (운영 권장)

```bash
sudo cp deploy/ec2/systemd/snack-api.service.example /etc/systemd/system/snack-api.service
sudo cp deploy/ec2/systemd/snack-web.service.example /etc/systemd/system/snack-web.service
```

- `User=ec2-user` (Amazon Linux)
- `WorkingDirectory=/opt/snack/apps/api` (또는 web)

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now snack-api snack-web
```

---

## 7. Nginx

Amazon Linux: `/etc/nginx/conf.d/`.

### 7.1 기본 사이트 비활성화

```bash
sudo mv /etc/nginx/conf.d/default.conf /etc/nginx/conf.d/default.conf.bak
```

`Welcome to nginx!` 가 나오면 `default.conf`가 아직 활성인 경우가 많음.

### 7.2 Snack 프록시 (HTTP)

```bash
sudo tee /etc/nginx/conf.d/snack.conf << 'EOF'
upstream snack_web {
  server 127.0.0.1:3000;
  keepalive 32;
}

server {
  listen 80;
  server_name snack-team1.duckdns.org;

  client_max_body_size 20m;

  location / {
    proxy_pass http://snack_web;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
  }
}
EOF

sudo nginx -t && sudo systemctl reload nginx
```

### 7.3 확인

```bash
ss -tlnp | grep -E ':80|:3000|:4000'
curl -s http://127.0.0.1:3000/ -o /dev/null -w "%{http_code}\n"
curl -s http://127.0.0.1:4000/health
curl -s http://snack-team1.duckdns.org/ | grep -E '스낵|Welcome to nginx'
curl -s http://snack-team1.duckdns.org/api/health
```

브라우저: **`http://snack-team1.duckdns.org`** (`https://` 는 443 설정 전 연결 거부).

### 7.4 HTTPS (선택)

보안 그룹 **443** 개방 후:

```bash
sudo certbot --nginx -d snack-team1.duckdns.org
```

§5.3 env + Web 재빌드.

---

## 8. 시드 계정 (로그인 테스트)

`prisma:seed` 실행 후 예시:

| 이메일 | 비밀번호 | 역할 |
|--------|----------|------|
| `admin@example.com` | `test1234!` | ADMIN |
| `super_admin@example.com` | `test1234!` | SUPER_ADMIN |

API 직접 테스트:

```bash
curl -s -X POST http://127.0.0.1:4000/auth/login \
  -H "Content-Type: application/json" \
  -H "Origin: http://snack-team1.duckdns.org" \
  -d '{"email":"admin@example.com","password":"test1234!"}'
```

---

## 9. 배포 업데이트 절차

```bash
cd /opt/snack
git pull

export NODE_ENV=production
pnpm install --frozen-lockfile --prod=false   # package.json 변경 시

pnpm --filter @snack/api run build
pnpm --filter @snack/web run build            # web / middleware / NEXT_PUBLIC_* 변경 시

pnpm run prod:migrate                         # Prisma schema 변경 시만

# 프로세스 재시작
pnpm run prod
# 또는: sudo systemctl restart snack-api snack-web

sudo nginx -t && sudo systemctl reload nginx  # nginx 변경 시
```

**scp만 쓴 경우:** 변경 파일을 맥에서 EC2로 복사한 뒤 해당 앱만 rebuild·restart.

---

## 10. 트러블슈팅

| 증상 | 확인·조치 |
|------|-----------|
| SSH `ubuntu` 실패 | `ec2-user` 사용 |
| `pnpm install` / build OOM | swap, `NODE_OPTIONS=--max-old-space-size=1536`, API/Web 순차 빌드 |
| `pnpm add` OOM | `pg-module.d.ts`, lockfile 전체 resolve 피하기 |
| `/health` 빈 응답 | API 미기동 → `pnpm run prod` 또는 `node dist/main.js` |
| `https://` 연결 거부 | 443 미설정 → HTTP 또는 Certbot |
| Welcome to nginx | `default.conf` 비활성, `snack.conf` 적용 |
| **502 Bad Gateway** | Next `:3000` 다운 → Web 재시작 |
| 로그인 API 401 | 시드·비밀번호, `THROTTLE_AUTH_DISABLED` |
| 로그인 200인데 세션 없음 (HTTP) | `COOKIE_SAMESITE=lax`, `COOKIE_SECURE=false`, `CORS_ORIGINS`/`FRONTEND_URL` = 실제 `http://` origin |
| 로그인 후 메뉴가 `/login` | Web `JWT_SECRET` = API, Web **재빌드** |
| CORS / Network 빨간 줄 | `CORS_ORIGINS`가 브라우저 주소와 불일치 |
| IP로 접속 시 다른 페이지 | `server_name`은 도메인만 매칭 — 도메인 URL 사용 |

Nginx 로그:

```bash
sudo tail -30 /var/log/nginx/error.log
```

---

## 11. 검증 체크리스트

- [ ] `dig +short snack-team1.duckdns.org` = EC2 IP
- [ ] `curl http://127.0.0.1:4000/health` → DB connected
- [ ] `curl http://snack-team1.duckdns.org/api/health` → OK
- [ ] 브라우저 `http://snack-team1.duckdns.org` → Snack 랜딩 (Welcome nginx 아님)
- [ ] 로그인 성공 후 보호 메뉴 접근
- [ ] (선택) Certbot HTTPS

---

## 12. 보안

- `apps/*/env/.env.production` — **커밋 금지**
- RDS 비밀번호·`JWT_SECRET` — 채팅·스크린샷에 노출 금지
- IAM 액세스 키 ≠ EC2 SSH `.pem`
- SSH 22는 가능하면 관리 IP `/32`만

---

## 13. Render / 커스텀 도메인과의 관계

| 항목 | DuckDNS + EC2 (이 문서) | `example.com` (A/B안) |
|------|-------------------------|----------------------------|
| DNS | DuckDNS 무료 | Route 53 / 가비아 등 |
| 쿠키 (HTTP) | `COOKIE_SECURE=false` 등 수동 | HTTPS 후 `.example.com` |
| 문서 | 이 파일 | [DEPLOY-EC2.md](./DEPLOY-EC2.md) §2 |

코드·env 패턴은 Render **B안**(`NEXT_PUBLIC_API_URL=/api`)과 동일합니다.
