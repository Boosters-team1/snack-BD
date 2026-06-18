import type {  OrderReceipt, OrderStatus } from './order.types';

export interface ApprovedOrderSummary {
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
  totalQuantity: number;
}

export interface ApprovedOrderListResponse {
  orders: ApprovedOrderSummary[];
  meta: {
    totalCount: number;
    currentPage: number;
    itemsPerPage: number;
    totalPages: number;
  };
}

/** GET /admin/orders/:id?status=approved */
export interface ApprovedOrderDetail {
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
}

export interface BudgetSummary {
  currentMonthBudget: number;
  currentMonthExpense: number;
  previousMonthBudget: number;
  previousMonthExpense: number;
  currentYearTotalExpense: number;
  previousYearTotalExpense: number;
}



export {type OrderListOrderBy} from './order.types';