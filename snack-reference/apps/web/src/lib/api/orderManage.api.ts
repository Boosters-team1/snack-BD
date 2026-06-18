import { cookieFetch } from '@/lib/api/fetchClient.api';
import type { OrderWithReceipts } from '@/types/order.types';

export type { AdminOrderListBaseParams as AdminOrderListParams } from '@/lib/api/adminOrders.api';

export const getAdminOrderForPaymentSuccess = async (orderId: string): Promise<OrderWithReceipts> => {
  return cookieFetch<OrderWithReceipts>(`/admin/orders/${orderId}`);
};

export const updateAdminOrderStatus = async (params: {
  orderId: string;
  status: 'APPROVED' | 'REJECTED';
  adminMessage?: string;
}): Promise<OrderWithReceipts> => {
  return cookieFetch<OrderWithReceipts>(`/admin/orders/${params.orderId}`, {
    method: 'PATCH',
    body: JSON.stringify({
      status: params.status,
      adminMessage: params.adminMessage,
    }),
  });
};

export const savePendingAdminMessage = async (
  orderId: string,
  adminMessage: string,
): Promise<OrderWithReceipts> => {
  return cookieFetch<OrderWithReceipts>(`/admin/orders/${orderId}`, {
    method: 'PATCH',
    body: JSON.stringify({ adminMessage }),
  });
};

export const cancelUnpaidApprovedOrder = async (orderId: string): Promise<{ message: string }> => {
  return cookieFetch<{ message: string }>(`/admin/orders/${orderId}/cancel`, {
    method: 'POST',
  });
};

export interface PaymentGroup {
  groupId: string;
  totalAmount: number;
  orderName: string;
  orderIds: string[];
}

export const getPaymentGroup = async (groupId: string): Promise<PaymentGroup> => {
  return cookieFetch<PaymentGroup>(`/payments/groups/${groupId}`);
};

export const createPaymentGroup = async (orderIds: string[]): Promise<PaymentGroup> => {
  return cookieFetch<PaymentGroup>('/payments/groups', {
    method: 'POST',
    body: JSON.stringify({ orderIds }),
  });
};
