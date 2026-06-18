'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  cancelUnpaidApprovedOrder,
  createPaymentGroup,
  updateAdminOrderStatus,
} from '@/lib/api/orderManage.api';
import { useTimedToast } from '@/hooks/useTimedToast';

export interface UseOrderManageMutationsOptions {
  onStatusSuccess?: () => void;
  onBatchPaymentSuccess?: (batch: Awaited<ReturnType<typeof createPaymentGroup>>) => void;
  onSingleCancelSuccess?: (orderId: string) => void;
  onBatchCancelSuccess?: (orderIds: string[]) => void;
}

export function useOrderManageMutations(options: UseOrderManageMutationsOptions = {}) {
  const queryClient = useQueryClient();
  const { toast, showToast } = useTimedToast();

  const invalidatePaymentList = () => {
    void queryClient.invalidateQueries({ queryKey: ['unpaidOrders'] });
    void queryClient.invalidateQueries({ queryKey: ['budgetSummary'] });
  };

  const statusMut = useMutation({
    mutationFn: updateAdminOrderStatus,
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['pendingOrders'] });
      void queryClient.invalidateQueries({ queryKey: ['unpaidOrders'] });
      void queryClient.invalidateQueries({ queryKey: ['budgetSummary'] });
      options.onStatusSuccess?.();
      if (variables.status === 'REJECTED') {
        showToast('구매 요청이 반려되었습니다.');
      } else {
        showToast('구매 요청이 승인되었습니다.');
      }
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '처리에 실패했습니다.', 'error');
    },
  });

  const batchMut = useMutation({
    mutationFn: createPaymentGroup,
    onSuccess: (batch) => {
      options.onBatchPaymentSuccess?.(batch);
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '결제 준비에 실패했습니다.', 'error');
    },
  });

  const cancelMut = useMutation({
    mutationFn: (orderId: string) => cancelUnpaidApprovedOrder(orderId),
    onSuccess: (_data, orderId) => {
      invalidatePaymentList();
      options.onSingleCancelSuccess?.(orderId);
      showToast('승인이 취소되었습니다.');
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '승인 취소에 실패했습니다.', 'error');
    },
  });

  const batchCancelMut = useMutation({
    mutationFn: async (orderIds: string[]) => {
      for (const id of orderIds) {
        await cancelUnpaidApprovedOrder(id);
      }
    },
    onSuccess: (_data, orderIds) => {
      invalidatePaymentList();
      options.onBatchCancelSuccess?.(orderIds);
      showToast('선택한 구매 요청의 승인이 취소되었습니다.');
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '승인 취소에 실패했습니다.', 'error');
    },
  });

  const isCancelPending = cancelMut.isPending || batchCancelMut.isPending;
  const isPaymentActionPending = batchMut.isPending || isCancelPending;

  return {
    toast,
    showToast,
    statusMut,
    batchMut,
    cancelMut,
    batchCancelMut,
    isCancelPending,
    isPaymentActionPending,
  };
}
