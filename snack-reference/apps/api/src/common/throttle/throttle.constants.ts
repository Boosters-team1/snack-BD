/** Named throttlers — `@Throttle({ [THROTTLE_NAME_AUTH]: ... })` 와 이름 일치 */
export const THROTTLE_NAME_AUTH = 'auth';
export const THROTTLE_NAME_PASSWORD = 'password';

const DEFAULT_TTL_MS = 15 * 60 * 1000;
const DEFAULT_LIMIT = 5;

function envInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw == null || raw === '') return fallback;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

/** Render 테스트 등 — `THROTTLE_AUTH_DISABLED=true` 이면 login/signup 429 비활성 */
function isAuthThrottleDisabled(): boolean {
  const raw = process.env.THROTTLE_AUTH_DISABLED?.trim().toLowerCase();
  return raw === 'true' || raw === '1' || raw === 'yes';
}

export function getAuthThrottleOptions(): { limit: number; ttl: number } {
  if (isAuthThrottleDisabled()) {
    return { limit: 1_000_000, ttl: 60_000 };
  }
  return {
    limit: envInt('THROTTLE_AUTH_LIMIT', DEFAULT_LIMIT),
    ttl: envInt('THROTTLE_AUTH_TTL_MS', DEFAULT_TTL_MS),
  };
}

export function getPasswordThrottleOptions(): { limit: number; ttl: number } {
  return {
    limit: envInt('THROTTLE_PASSWORD_LIMIT', DEFAULT_LIMIT),
    ttl: envInt('THROTTLE_PASSWORD_TTL_MS', DEFAULT_TTL_MS),
  };
}

export function buildThrottlerModuleOptions() {
  const auth = getAuthThrottleOptions();
  const password = getPasswordThrottleOptions();

  return {
    errorMessage: '요청 횟수가 초과되었습니다. 잠시 후 다시 시도해 주세요.',
    setHeaders: true,
    throttlers: [
      { name: THROTTLE_NAME_AUTH, ttl: auth.ttl, limit: auth.limit },
      { name: THROTTLE_NAME_PASSWORD, ttl: password.ttl, limit: password.limit },
    ],
  };
}
