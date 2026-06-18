import type {  OrderReceipt, OrderStatus } from './order.types';

export interface PendingOrderSummary {
  id: string;
  userId: string;
  companyId: number;
  productsPriceTotal: number;
  deliveryFee: number;
  createdAt: string;
  updatedAt: string;
  status: OrderStatus;
  requestMessage: string | null;
  adminMessage: string | null;
  approver: string | null;
  receipts: OrderReceipt[];
  requester: string;
  productName: string;
  /** 승인 완료 후 토스 결제가 필요한 경우 */
  needsPayment?: boolean;
}

export interface PendingOrderListResponse {
  orders: PendingOrderSummary[];
  meta: {
    totalCount: number;
    currentPage: number;
    itemsPerPage: number;
    totalPages: number;
  };
}

export interface OrderBudgetSnapshot {
  currentMonthBudget: number;
  currentMonthExpense: number;
}

export interface PendingOrderDetail {
  id: string;
  userId: string;
  companyId: number;
  productsPriceTotal: number;
  deliveryFee: number;
  createdAt: string;
  updatedAt: string;
  status: OrderStatus;
  requestMessage: string | null;
  adminMessage: string | null;
  approver: string | null;
  receipts: OrderReceipt[];
  requester: string;
  budget: OrderBudgetSnapshot;
  needsPayment?: boolean;
}



export {type OrderListOrderBy} from './order.types';