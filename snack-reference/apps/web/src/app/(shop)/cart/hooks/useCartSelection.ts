'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { CartLine } from '@/types/cart.types';

export function useCartSelection(cart: CartLine[], isCartPending: boolean) {
  const [selectedIds, setSelectedIds] = useState<Set<number>>(() => new Set());
  const hasInitializedSelectionRef = useRef(false);

  /* eslint-disable react-hooks/set-state-in-effect -- sync user selection with server cart IDs after load/mutations */
  useEffect(() => {
    if (isCartPending) return;
    const cartIds = cart.map((i) => i.id);
    if (cartIds.length === 0) {
      setSelectedIds(new Set());
      hasInitializedSelectionRef.current = false;
      return;
    }
    if (!hasInitializedSelectionRef.current) {
      setSelectedIds(new Set(cartIds));
      hasInitializedSelectionRef.current = true;
      return;
    }
    setSelectedIds((prev) => {
      const idSet = new Set(cartIds);
      const next = new Set<number>();
      for (const id of prev) {
        if (idSet.has(id)) next.add(id);
      }
      for (const id of cartIds) {
        if (!prev.has(id)) next.add(id);
      }
      return next;
    });
  }, [cart, isCartPending]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const checkedIds = useMemo(
    () => cart.filter((i) => selectedIds.has(i.id)).map((i) => i.id),
    [cart, selectedIds],
  );

  const allChecked = cart.length > 0 && checkedIds.length === cart.length;

  const selectedProductTotal = useMemo(
    () =>
      cart
        .filter((i) => selectedIds.has(i.id))
        .reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [cart, selectedIds],
  );

  const setAllChecked = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(cart.map((i) => i.id)));
      return;
    }
    setSelectedIds(new Set());
  };

  const toggleItemChecked = (itemId: number, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(itemId);
      else next.delete(itemId);
      return next;
    });
  };

  return {
    selectedIds,
    checkedIds,
    allChecked,
    selectedProductTotal,
    setAllChecked,
    toggleItemChecked,
  };
}
