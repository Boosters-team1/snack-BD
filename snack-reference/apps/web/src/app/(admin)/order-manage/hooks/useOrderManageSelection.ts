'use client';

import { useCallback, useMemo, useState } from 'react';
import type { PendingOrderSummary } from '@/types/orderManage.types';
import { getOrderTotalAmount } from '@/lib/utils/orderDisplay';

export function useOrderManageSelection(items: PendingOrderSummary[], resetKey: string) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [prevResetKey, setPrevResetKey] = useState(resetKey);

  if (prevResetKey !== resetKey) {
    setPrevResetKey(resetKey);
    setSelectedIds([]);
  }

  const allSelected = items.length > 0 && selectedIds.length === items.length;

  const selectedTotal = useMemo(() => {
    return items
      .filter((i) => selectedIds.includes(i.id))
      .reduce((sum, i) => sum + getOrderTotalAmount(i), 0);
  }, [items, selectedIds]);

  const toggleSelect = useCallback((id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      if (items.length > 0 && prev.length === items.length) {
        return [];
      }
      return items.map((i) => i.id);
    });
  }, [items]);

  const deselectOne = useCallback((orderId: string) => {
    setSelectedIds((prev) => prev.filter((id) => id !== orderId));
  }, []);

  const deselectMany = useCallback((orderIds: string[]) => {
    setSelectedIds((prev) => prev.filter((id) => !orderIds.includes(id)));
  }, []);

  return {
    selectedIds,
    allSelected,
    selectedTotal,
    toggleSelect,
    toggleSelectAll,
    deselectOne,
    deselectMany,
  };
}
