'use client';

import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createOrder } from '@/lib/api/order.api';
import type { OrderWithReceipts } from '@/types/order.types';
import {
  deleteCartItem,
  deleteSelectedItems,
  getCartItems,
  updateItemQuantity,
} from '@/lib/api/cart.api';
import { cartItemsQueryKey } from '@/lib/queryKeys/cart';
import { useTimedToast } from '@/hooks/useTimedToast';

export interface UseCartMutationsOptions {
  isAdmin: boolean;
  userRole?: string;
  onDeleteConfirmDismiss?: () => void;
  onPurchaseSuccess?: () => void;
}

export function useCartMutations({
  isAdmin,
  userRole,
  onDeleteConfirmDismiss,
  onPurchaseSuccess,
}: UseCartMutationsOptions) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { toast, showToast } = useTimedToast();

  const invalidate = async () => {
    await queryClient.invalidateQueries({ queryKey: cartItemsQueryKey });
  };

  const qtyMut = useMutation({
    mutationFn: ({ id, quantity }: { id: number; quantity: number }) =>
      updateItemQuantity(id, quantity),
    onSuccess: () => {
      void invalidate();
    },
  });

  const delOneMut = useMutation({
    mutationFn: (id: number) => deleteCartItem(id),
    onSuccess: () => {
      void invalidate();
    },
  });

  const delSelMut = useMutation({
    mutationFn: (ids: number[]) => deleteSelectedItems(ids),
    onSuccess: () => {
      onDeleteConfirmDismiss?.();
      void invalidate();
    },
  });

  const purchaseMut = useMutation({
    mutationFn: (params: {
      cartItemIds: number[];
      requestMessage?: string;
      isInstant?: boolean;
    }) =>
      createOrder({
        cartItemIds: params.cartItemIds,
        requestMessage: params.requestMessage,
      }),
    onSuccess: async (_order: OrderWithReceipts, variables) => {
      onPurchaseSuccess?.();
      void queryClient.invalidateQueries({ queryKey: ['myOrders'] });
      if (isAdmin) {
        void queryClient.invalidateQueries({ queryKey: ['unpaidOrders'] });
        void queryClient.invalidateQueries({ queryKey: ['budgetSummary'] });
      }
      await invalidate();
      const cartRes = await queryClient.fetchQuery({
        queryKey: cartItemsQueryKey,
        queryFn: getCartItems,
      });
      const remaining = cartRes.cart.length;

      if (variables.isInstant && isAdmin) {
        showToast('즉시 구매가 처리되었습니다.', 'success');
      } else {
        showToast('구매 요청이 완료되었습니다.', 'success');
      }

      if (remaining > 0) {
        return;
      }

      if (userRole === 'USER') {
        router.push('/my/order-list');
        return;
      }
      router.push('/order-manage/payment');
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '구매 요청에 실패했습니다.', 'error');
    },
  });

  return {
    toast,
    showToast,
    qtyMut,
    delOneMut,
    delSelMut,
    purchaseMut,
  };
}
