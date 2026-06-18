# Render 커스텀 도메인 설정 (A안)

Web·API를 **같은 루트 도메인**(`example.com`)으로 맞추면:

- 로그인 쿠키 `Domain=.example.com` → **Web middleware**와 **API**가 같은 쿠키를 사용
- `onrender.com` 두 개로 쓸 때 생기던 **「메뉴/장바구니 → 다시 로그인」** 문제 해결

**접속은 반드시 `https://example.com` 만 사용** (`*.onrender.com` URL로 테스트하지 마세요).

---

## 0. 준비물

- 도메인 **`example.com`** 구매·DNS 관리 권한 (가비아, Cloudflare, Route53 등)
- Render **snack-web**, **snack-api** 서비스가 이미 배포됨
- `snack-api` / `snack-web` Environment에 `JWT_SECRET` 등 비밀 값 입력됨

---

## 1. Render에 커스텀 도메인 추가

### snack-api

1. [Render Dashboard](https://dashboard.render.com) → **Projects** → **snack-api**
2. **Settings** → **Custom Domains** → **Add Custom Domain**
3. 입력: `api.example.com`
4. 화면에 나오는 **DNS 안내**(CNAME 대상)를 **복사**해 둡니다.  
   예: `snack-api-fm7z.onrender.com` (실제 값은 Dashboard에 표시된 그대로)

### snack-web

1. **snack-web** → **Settings** → **Custom Domains**
2. **Add Custom Domain** → `example.com`
3. (선택) `www.example.com` 도 추가하고, Render 안내에 따라 루트 → www 리다이렉트 설정

DNS 안내의 **CNAME / ALIAS 대상**을 각각 복사합니다.

---

## 2. 도메인 업체(DNS)에 레코드 추가

Render가 보여준 **호스트·값**을 그대로 넣습니다. 아래는 예시입니다.

| 타입 | 호스트(이름) | 값(대상) |
|------|----------------|----------|
| **CNAME** | `api` | `snack-api-xxxx.onrender.com` ← Render가 준 값 |
| **CNAME** 또는 **ALIAS** | `@` (루트) | `snack-web-xxxx.onrender.com` ← Render가 준 값 |
| **CNAME** | `www` | `snack-web-xxxx.onrender.com` (www 쓸 때) |

### 자주 막히는 점

- **루트(`@`) CNAME** — 일부 업체는 루트에 CNAME 불가 → **ALIAS/ANAME** 또는 **www만 CNAME** + 루트는 업체 리다이렉트
- **AAAA / CAA** — Render Custom Domains 화면에 **추가 지시**가 있으면 그대로 따름
- 전파: 수분~24시간. Render에서 **Verified** 될 때까지 대기

### 검증

- Render **snack-api** / **snack-web** Custom Domains에 **Verified** (초록) 표시
- 터미널: `dig api.example.com` / `dig example.com` 로 CNAME 확인

---

## 3. Environment 변수 (Verified 이후)

Blueprint의 `onrender.com` URL·`COOKIE_DOMAIN=off` 는 **덮어씁니다.**

### snack-api → Environment

| Key | 값 |
|-----|-----|
| `COOKIE_DOMAIN` | `.example.com` |
| `COOKIE_SAMESITE` | **삭제** (비우거나 변수 제거 → 기본 `lax`) |
| `COOKIE_SECURE` | **삭제** (production 기본 HTTPS `true`) |
| `CORS_ORIGINS` | `https://example.com` |
| `FRONTEND_URL` | `https://example.com` |
| `THROTTLE_AUTH_DISABLED` | 테스트 끝나면 **삭제** |

`www`만 쓸 경우 Origin을 실제 접속 URL과 맞춥니다 (예: `https://www.example.com`).

→ **Save** → **snack-api** 재배포(또는 Restart)

### snack-web → Environment

| Key | 값 |
|-----|-----|
| `NEXT_PUBLIC_API_URL` | `https://api.example.com` |
| `API_URL` | `https://api.example.com` |
| `JWT_SECRET` | snack-api와 **동일** |

→ **Save** → **Manual Deploy (재빌드 필수)** — `NEXT_PUBLIC_*` 는 빌드 시 박힘

---

## 4. 배포 순서

1. DNS **Verified**
2. **snack-api** env 저장 → Deploy/Restart
3. **snack-web** env 저장 → **Manual Deploy (재빌드)**
4. 브라우저: `onrender.com` / 로컬 hosts 쿠키 **삭제**
5. **`https://example.com`** 만 열고 로그인

---

## 5. 동작 확인

| 확인 | 기대 |
|------|------|
| `https://api.example.com/health` | 200 |
| `POST …/auth/login` Response `Set-Cookie` | `Domain=.example.com`, `SameSite=Lax` (또는 None 없음) |
| Application → Cookies → `example.com` | `accessToken` 있음 |
| `/cart`, `/my`, 메뉴 이동 | **로그인 유지** (middleware 통과) |
| `GET /cart` Request `Cookie` | `accessToken=...` |

---

## 6. 로컬 prod와 Render 운영 (동시 사용)

| | 로컬 (`/etc/hosts`) | Render (커스텀 도메인) |
|--|---------------------|-------------------------|
| Web | `http://example.com:3000` | `https://example.com` |
| API | `http://api.example.com:4000` | `https://api.example.com` |
| env | `apps/*/env/.env.production` | Render Dashboard |
| DB | 로컬 Postgres | Render Postgres |

서로 **다른 서버·다른 DB**라 동시에 켜 두어도 됩니다. env만 섞지 않으면 됩니다.

---

## 7. 이전 onrender URL

- `https://snack-web-rh3c.onrender.com` 등은 **테스트용으로 두지 마세요**
- 커스텀 도메인 전환 후에는 Bookmark·`NEXT_PUBLIC_API_URL` 모두 커스텀 도메인 기준

---

## 8. 문제 해결

| 증상 | 조치 |
|------|------|
| Custom Domain **Verified** 실패 | DNS 레코드·CAA·전파 시간 확인 |
| 로그인 후 메뉴에서 다시 로그인 | `https://example.com` 로 접속했는지, `COOKIE_DOMAIN=.example.com` 인지 |
| API 401 | Web 재빌드 후 `NEXT_PUBLIC_API_URL`이 `https://api.example.com` 인지 |
| CORS 에러 | `CORS_ORIGINS`가 브라우저 주소창 Origin과 **완전 일치**하는지 |

더 보기: [DEPLOY-RENDER.md](./DEPLOY-RENDER.md)
