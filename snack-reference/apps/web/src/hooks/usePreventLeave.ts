'use client';

import { useCallback, useEffect, useRef } from 'react';

/**
 * 결제 페이지 이탈 경고 (새로고침·탭 닫기).
 * 토스 결제 리다이렉트 전 `allowLeave()` 호출 필요.
 * popstate/history 조작·자동 취소 API는 토스 복귀와 충돌해 제거함.
 */
export function usePreventLeave(enabled: boolean) {
  const allowLeaveRef = useRef(false);

  const allowLeave = useCallback(() => {
    allowLeaveRef.current = true;
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (allowLeaveRef.current) return;
      e.preventDefault();
    };

    globalThis.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      globalThis.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [enabled]);

  return { allowLeave };
}
