'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { cancelOrder } from '@/lib/api/order.api';
import { useTimedToast } from '@/hooks/useTimedToast';

export function useMyOrderListMutations() {
  const queryClient = useQueryClient();
  const { toast, showToast } = useTimedToast();

  const cancelMut = useMutation({
    mutationFn: (orderId: string) => cancelOrder(orderId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['myOrders'] });
      showToast('요청이 성공적으로 취소되었습니다.');
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '취소에 실패했습니다.', 'error');
    },
  });

  return { toast, cancelMut };
}
