'use client';

import { useState } from 'react';
import {
  usePaginatedListControls,
  type ListPageSizeConfig,
} from '@/hooks/usePaginatedListControls';
import type { OrderListOrderBy } from '@/types/order.types';

export function useOrderListSort() {
  const [orderBy, setOrderBy] = useState<OrderListOrderBy>('latest');
  return { orderBy, setOrderBy };
}

/** 주문 목록 전용 — `usePaginatedListControls` + 정렬(`orderBy`) */
export function useOrderPaginatedListControls(
  pageSizes: ListPageSizeConfig,
  resetDeps: readonly unknown[] = [],
) {
  const { orderBy, setOrderBy } = useOrderListSort();
  const pagination = usePaginatedListControls(pageSizes, [orderBy, ...resetDeps]);
  return { ...pagination, orderBy, setOrderBy };
}
