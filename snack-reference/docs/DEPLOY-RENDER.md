# Render 배포 (Node + pnpm)

**AWS EC2로 옮길 때:** 앱 소스 수정 없이 가능 — [DEPLOY-EC2.md](./DEPLOY-EC2.md)

## 1. Blueprint 적용

1. [Render Dashboard](https://dashboard.render.com) → **New** → **Blueprint**
2. GitHub repo `dolby527/snack-team1` 연결
3. 루트 [`render.yaml`](../render.yaml) 로 `snack-db`, `snack-api`, `snack-web` 생성

## 2. 비밀 환경 변수 (Dashboard)

Blueprint에 없는 값은 각 서비스 **Environment**에 입력합니다.

**snack-api:** `JWT_SECRET`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `AWS_*`, `SECRET_KEY`, `SMTP_*`, `GOOGLE_*`, **`MAIL_PROVIDER=ses`**, **`MAIL_FROM`** (SES Verified)  
**snack-web:** `JWT_SECRET`(API와 **완전 동일**, 빌드·런타임 모두 필요 — middleware 역할 검사), `NEXT_PUBLIC_CLIENT_KEY`

## 3. onrender URL만 사용 (도메인 구매 없음 — 기본)

Blueprint(`render.yaml`)는 Web에서 **`/api` → snack-api** 프록시를 씁니다.

| 접속 | URL |
|------|-----|
| 사용자 | `https://<snack-web>.onrender.com` 만 |
| API (브라우저) | `https://<snack-web>.onrender.com/api/...` |
| API (직접 헬스체크) | `https://<snack-api>.onrender.com/health` |

**snack-web Environment (Blueprint 또는 Dashboard):**

| Key | 값 |
|-----|-----|
| `NEXT_PUBLIC_API_URL` | `/api` |
| `API_URL` | `https://<snack-api>.onrender.com` |

변경 후 **snack-web Manual Deploy(재빌드)** 필수.

**검증:** 로그인 Network URL이 `…/api/auth/login` 이고, Cookies의 `accessToken` Domain이 **snack-web** 호스트인지 확인. `/cart`·`/board` 등 메뉴 이동 시 `/login` 으로 튕기지 않아야 함.

**메뉴 클릭 시 로그인으로 튕김:** `snack-web`에 `JWT_SECRET`이 없거나 API와 다르면 middleware JWT 검증이 실패할 수 있음 → API와 동일 값 설정 후 **Web 재빌드**. (코드는 쿠키만 있어도 페이지 진입 허용, API가 최종 인증)

로컬 `pnpm dev`는 그대로 `http://localhost:4000` — 프록시 미사용.

### 커스텀 도메인 (선택 — A안)

`example.com` + `api.example.com` 연결 시 프록시 없이 운영 가능.  
**단계:** [CUSTOM-DOMAIN-RENDER.md](./CUSTOM-DOMAIN-RENDER.md)

- **snack-web:** `NEXT_PUBLIC_API_URL`/`API_URL`=`https://api.example.com` → 재빌드
- **snack-api:** `COOKIE_DOMAIN=.example.com`, `CORS_ORIGINS`/`FRONTEND_URL`=`https://example.com`

## 4. 첫 배포 후

- `GET https://<api>/health`
- **Render DB seed (로컬 Mac):** `snack-db` → **Connections** → **External Database URL** 전체 복사 (`…render.com:5432/…`, `?sslmode=require` 포함)

```bash
cd apps/api
export DATABASE_URL="<External URL 그대로>"
export DIRECT_URL="$DATABASE_URL"
pnpm exec prisma migrate deploy
pnpm run prisma:seed
```

- 셸에 `DATABASE_URL=...` 한 줄만 쓰고 `export` 없이 다음 명령을 실행하면 **로컬** `env/.env.development`(localhost)로 붙을 수 있음 → 한 줄 prefix 또는 `export` 사용
- seed 로그에 `singapore-postgres.render.com` 이 보여야 Render DB에 적용된 것
- `P1010` / access denied: External URL + SSL(`sslmode=require`) 확인. `prisma/seed.ts`는 `render.com` 호스트에 SSL을 켭니다.

## 5. 로컬 prod와 차이

로컬 `apps/*/env/.env.production`(http + 포트)은 Render와 별개입니다. Render는 Dashboard env + HTTPS를 사용합니다.

## 6. 빌드 실패 시

### `prisma: not found`

`NODE_ENV=production`이면 `pnpm install`이 devDependencies(prisma, typescript 등)를 빼서 빌드가 깨집니다.

**Build Command**에 `--prod=false`가 있어야 합니다 (`render.yaml` 참고):

```bash
corepack enable && pnpm install --frozen-lockfile --prod=false && pnpm --filter @snack/api run build
```

### `P1001: Can't reach database server` (빌드 중 migrate)

**Build Command 안에서** `prisma migrate deploy`를 실행하면 Render 빌드 환경이 DB에 닿지 못해 실패합니다.

- **Build Command:** install + build + `cp` 만 (DB 접속 없음)

**Pre-Deploy를 수정할 수 없을 때** (Free·Blueprint 잠금 등): migrate는 **Start Command** 앞에 붙입니다.

**Start Command:**

```bash
pnpm --filter @snack/api exec prisma migrate deploy && cd apps/api && node render-dist/main.js
```

(Pre-Deploy UI가 있으면 migrate는 Pre-Deploy만 쓰고 Start는 `cd apps/api && node render-dist/main.js` 만 해도 됩니다.)

`DATABASE_URL`은 **Internal** URL, snack-api와 snack-db **리전 동일** (예: Singapore).

### Start 시 `P1001: Can't reach database server at dpg-...-a:5432`

1. **리전 확인** — `snack-api`(Settings → Region)와 `snack-db`(Info → Region)가 **같아야** 합니다.  
   API만 Singapore, DB가 Oregon이면 Internal URL로는 연결되지 않습니다.  
   - 해결: DB를 API와 같은 리전에 새로 만들거나, API 리전을 DB에 맞춤.

2. **DATABASE_URL 다시 붙여넣기** — `snack-db` → **Connections** → **Internal Database URL** 복사  
   → `snack-api` → **Environment** → `DATABASE_URL`, `DIRECT_URL` 둘 다 동일 값으로 저장.

3. **DB 상태** — Postgres가 **Available** 인지 (Free는 휴면 후 첫 접속이 느릴 수 있음).

4. **임시 테스트** — migrate 없이 API만: Start Command를  
   `cd apps/api && node render-dist/main.js` 로 바꿔 `/health` 확인.  
   여기서도 P1001이면 URL/리전 문제 확정.

리전을 맞춘 뒤에는 Start를 다시 migrate 포함으로 되돌립니다.

### `JWT_SECRET is required in production` (snack-web)

**snack-web → Environment**에 `JWT_SECRET`(API와 동일) 추가 후 재배포.

### `Cannot find module .../dist/main.js` (시작 단계)

루트 `.gitignore`의 `dist` 때문에 Render가 빌드 결과 `apps/api/dist`를 배포물에 넣지 않을 수 있습니다.

- **Build Command** 끝에: `cp -r apps/api/dist apps/api/render-dist`
- **Start Command:** `cd apps/api && node render-dist/main.js`

(`render-dist`는 gitignore에 넣지 마세요.)

### Failed 후 재배포

서비스 페이지 → **Manual Deploy** → **Deploy latest commit** (api → web 순서 권장).

### 로그인 429 (rate limit) — Render 테스트용

**snack-api → Environment:**

| Key | Render 테스트 | 운영 복구 시 |
|-----|----------------|--------------|
| `THROTTLE_AUTH_DISABLED` | `true` | 변수 삭제 또는 `false` |
| `THROTTLE_AUTH_LIMIT` | (비활성 시 무시) | `5` 등 |

`render.yaml`에 `THROTTLE_AUTH_DISABLED=true` 가 있어도, Blueprint sync 전에는 Dashboard에 동일 값을 넣고 **snack-api 재시작**해야 합니다.

### onrender — 예전 방식( API URL 직접 호출) 트러블슈팅

**증상:** `login` 성공 후 `cart` **401**, 메뉴에서 다시 로그인.

**해결:** §3 프록시 — `NEXT_PUBLIC_API_URL=/api`, `API_URL`=snack-api onrender URL, Web **재빌드**.  
Dashboard에 예전 값(`https://snack-api-….onrender.com`만)이 남아 있으면 덮어쓰기.

**snack-api:** `COOKIE_DOMAIN=off`, `CORS_ORIGINS`/`FRONTEND_URL`=실제 snack-web onrender URL.

### 초대 메일 500 / Connection timeout

Render는 **SMTP 587 아웃바운드가 막히거나 타임아웃**되는 경우가 많습니다. 초대 DB는 생성되지만 메일 대기 중 **Web `/api` 프록시가 500**으로 끊길 수 있습니다.

**권장 (HTTPS 443 — AWS SES API):**

| Key | 값 |
|-----|-----|
| `MAIL_PROVIDER` | `ses` |
| `MAIL_FROM` | SES에서 **Verified** 한 주소 (예: `Snack <you@domain.com>`) |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | S3와 동일 IAM + **`ses:SendEmail`** 권한 |
| `AWS_REGION` | SES 리전 (예: `ap-northeast-2`) |

AWS Console → SES → Verified identities → 발신 이메일/도메인 인증 후 테스트.

Render에서 **`SMTP_HOST` 등 SMTP 변수는 제거**하거나 두어도 `MAIL_PROVIDER=ses`면 SMTP를 쓰지 않습니다.

**로컬 개발:** `MAIL_PROVIDER=smtp` + Gmail SMTP (또는 `auto` + SMTP만 설정).

로그: `Invite mail sent via SES` / `mailProvider=ses emailSent=true`
