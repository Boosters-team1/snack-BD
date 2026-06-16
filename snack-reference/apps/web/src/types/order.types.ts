export type OrderStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'CANCELED'
  | 'INSTANT_APPROVED';

export type OrderListOrderBy = 'latest' | 'priceLow' | 'priceHigh';

export interface OrderReceipt {
  id: number;
  productId: number;
  productName: string;
  price: number;
  imageUrl: string;
  quantity: number;
  /** 승인 주문 상세 등에서만 포함될 수 있음 */
  categoryId?: number;
}

export interface OrderWithReceipts {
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
}

export interface OrderListResponse {
  items: OrderWithReceipts[];
  meta: {
    totalCount: number;
    currentPage: number;
    itemsPerPage: number;
    totalPages: number;
  };
}
