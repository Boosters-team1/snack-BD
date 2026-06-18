/** API 429 + `Retry-After`(초) 헤더 기반 사용자 메시지 */
export function rateLimitUserMessage(
  retryAfterHeader: string | null,
  fallback = '요청 횟수가 초과되었습니다. 잠시 후 다시 시도해 주세요.',
): string {
  if (!retryAfterHeader) return fallback;
  const sec = Number.parseInt(retryAfterHeader, 10);
  if (!Number.isFinite(sec) || sec <= 0) return fallback;
  if (sec < 60) {
    return `${fallback} (약 ${String(sec)}초 후 재시도 가능)`;
  }
  const min = Math.ceil(sec / 60);
  return `${fallback} (약 ${String(min)}분 후 재시도 가능)`;
}
