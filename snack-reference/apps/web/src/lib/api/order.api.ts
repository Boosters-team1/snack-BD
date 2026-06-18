import { cookieFetch } from '@/lib/api/fetchClient.api';
import type { OrderWithReceipts, OrderListOrderBy, OrderListResponse } from '@/types/order.types';

export const getMyOrders = async (params: {
  page: number;
  limit: number;
  orderBy: OrderListOrderBy;
}): Promise<OrderListResponse> => {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
    orderBy: params.orderBy,
  });
  return cookieFetch<OrderListResponse>(`/orders?${searchParams.toString()}`);
};

export const getMyOrder = async (orderId: string): Promise<OrderWithReceipts> => {
  return cookieFetch<OrderWithReceipts>(`/orders/${orderId}`);
};

export const createOrder = async (body: {
  cartItemIds: number[];
  requestMessage?: string;
}): Promise<OrderWithReceipts> => {
  return cookieFetch<OrderWithReceipts>('/orders', {
    method: 'POST',
    body: JSON.stringify(body),
  });
};

export const cancelOrder = async (orderId: string): Promise<OrderWithReceipts> => {
  return cookieFetch<OrderWithReceipts>(`/orders/${orderId}`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'CANCELED' }),
  });
};
