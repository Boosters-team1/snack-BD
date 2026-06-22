import { cookieFetch } from '@/lib/api/fetchClient.api';
import type { OrderListOrderBy } from '@/types/order.types';

export type AdminOrderListStatus = 'pending' | 'unpaid' | 'approved';

/** status 제외 — 목록 공통 쿼리 (날짜 필터는 pending·unpaid) */
export interface AdminOrderListBaseParams {
  page: number;
  limit: number;
  orderBy: OrderListOrderBy;
  from?: string;
  to?: string;
}

export interface AdminOrderListQuery extends AdminOrderListBaseParams {
  status: AdminOrderListStatus;
}

function buildAdminOrderListQuery(params: AdminOrderListQuery): string {
  const searchParams = new URLSearchParams({
    status: params.status,
    page: String(params.page),
    limit: String(params.limit),
    orderBy: params.orderBy,
  });
  if (params.from) searchParams.set('from', params.from);
  if (params.to) searchParams.set('to', params.to);
  return searchParams.toString();
}

export function getAdminOrders<R>(params: AdminOrderListQuery): Promise<R> {
  return cookieFetch<R>(`/admin/orders?${buildAdminOrderListQuery(params)}`);
}

export function getAdminOrderDetail<R>(
  orderId: string,
  status: AdminOrderListStatus,
): Promise<R> {
  return cookieFetch<R>(`/admin/orders/${orderId}?status=${status}`);
}
