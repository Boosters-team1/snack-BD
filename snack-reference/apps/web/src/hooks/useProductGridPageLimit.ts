import { useSyncExternalStore } from 'react';
import { matchMediaQuery } from '@/styles/breakpoints';

function subscribeIsMobileLayout(onStoreChange: () => void) {
  const mq = globalThis.window.matchMedia(matchMediaQuery.mobile);
  mq.addEventListener('change', onStoreChange);
  return () => {
    mq.removeEventListener('change', onStoreChange);
  };
}

function getIsMobileLayoutSnapshot() {
  return globalThis.window.matchMedia(matchMediaQuery.mobile).matches;
}

/** 상품·찜 그리드 1페이지: 모바일 2열×2행(4) / 태블릿·데스크톱 4열×2행(8) */
export function useProductGridPageLimit(): number {
  const isMobile = useSyncExternalStore(
    subscribeIsMobileLayout,
    getIsMobileLayoutSnapshot,
    () => false,
  );
  return isMobile ? 4 : 8;
}
