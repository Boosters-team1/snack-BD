'use client';

import { usePaginatedListControls } from '@/hooks/usePaginatedListControls';
import { BOARD_PAGE_SIZES } from '@/app/(community)/board/boardList.constants';

export function useBoardListPageControls(resetDeps: readonly unknown[] = []) {
  return usePaginatedListControls(BOARD_PAGE_SIZES, resetDeps);
}
