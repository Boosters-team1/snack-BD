import { create } from 'zustand';
import type { OrderWithReceipts } from '@/types/order.types';
import {
  clearPaymentAdminMessage,
  persistPaymentAdminMessage,
} from '@/lib/utils/paymentAdminMessage';
import { clearPaymentBatch, persistPaymentBatch } from '@/lib/utils/paymentBatchSession';
import type { PaymentBatch } from './types';

interface CheckoutStoreState {
  order: OrderWithReceipts | null;
  adminMessage: string | null;
  paymentBatch: PaymentBatch | null;
  setOrder: (order: OrderWithReceipts, adminMessage?: string | null) => void;
  setPaymentBatch: (batch: PaymentBatch) => void;
  clearOrder: () => void;
  clearPaymentBatch: () => void;
  clearCheckout: () => void;
}

export const useCheckoutStore = create<CheckoutStoreState>((set) => ({
  order: null,
  adminMessage: null,
  paymentBatch: null,
  setOrder: (order, adminMessage = null) => {
    persistPaymentAdminMessage(order.id, adminMessage);
    set({ order, adminMessage, paymentBatch: null });
  },
  setPaymentBatch: (batch) => {
    persistPaymentAdminMessage(batch.groupId, null);
    persistPaymentBatch(batch);
    set({ paymentBatch: batch, order: null, adminMessage: null });
  },
  clearOrder: () => {
    set((state) => {
      if (state.order?.id) {
        clearPaymentAdminMessage(state.order.id);
      }
      return { order: null, adminMessage: null };
    });
  },
  clearPaymentBatch: () => {
    set((state) => {
      if (state.paymentBatch?.groupId) {
        clearPaymentAdminMessage(state.paymentBatch.groupId);
        clearPaymentBatch(state.paymentBatch.groupId);
      }
      return { paymentBatch: null };
    });
  },
  clearCheckout: () => {
    set((state) => {
      if (state.order?.id) {
        clearPaymentAdminMessage(state.order.id);
      }
      if (state.paymentBatch?.groupId) {
        clearPaymentAdminMessage(state.paymentBatch.groupId);
        clearPaymentBatch(state.paymentBatch.groupId);
      }
      return { order: null, adminMessage: null, paymentBatch: null };
    });
  },
}));
