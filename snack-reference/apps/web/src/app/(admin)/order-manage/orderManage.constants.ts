import { getAdminOrders } from '@/lib/api/adminOrders.api';
import type { AdminOrderListParams } from '@/lib/api/orderManage.api';
import type { PendingOrderListResponse } from '@/types/orderManage.types';
import type { OrderManageMode } from './_components/OrderManageItemActions';

export interface OrderManageModeConfig {
  listKey: string;
  detailKey: string;
  detailBase: string;
  pageTitle: string;
  emptyTitle: string;
  emptySub: string;
  fetchList: (params: AdminOrderListParams) => Promise<PendingOrderListResponse>;
}

export const ORDER_MANAGE_MODE_CONFIG: Record<OrderManageMode, OrderManageModeConfig> = {
  pending: {
    listKey: 'pendingOrders',
    detailKey: 'pendingOrderDetail',
    detailBase: '/order-manage',
    pageTitle: '구매 요청 관리',
    emptyTitle: '요청 내역이 없어요',
    emptySub: '승인 대기 중인 구매 요청이 없습니다.',
    fetchList: (params) =>
      getAdminOrders<PendingOrderListResponse>({ ...params, status: 'pending' }),
  },
  payment: {
    listKey: 'unpaidOrders',
    detailKey: 'unpaidOrderDetail',
    detailBase: '/order-manage/payment',
    pageTitle: '구매 요청 결재',
    emptyTitle: '결제할 요청이 없어요',
    emptySub: '승인되었으나 아직 결제되지 않은 구매 요청이 없습니다.',
    fetchList: (params) =>
      getAdminOrders<PendingOrderListResponse>({ ...params, status: 'unpaid' }),
  },
};
