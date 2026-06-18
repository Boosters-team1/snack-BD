'use client';

import { useState } from 'react';
import {
  usePaginatedListControls,
  type ListPageSizeConfig,
} from '@/hooks/usePaginatedListControls';
import type { MyProductOrderBy } from '@/types/product.types';

/** 상품 등록 내역 — `usePaginatedListControls` + 정렬(`orderBy`) */
export function useProductPaginatedListControls(
  pageSizes: ListPageSizeConfig,
  resetDeps: readonly unknown[] = [],
) {
  const [orderBy, setOrderBy] = useState<MyProductOrderBy>('latest');
  const pagination = usePaginatedListControls(pageSizes, [orderBy, ...resetDeps]);
  return { ...pagination, orderBy, setOrderBy };
}
