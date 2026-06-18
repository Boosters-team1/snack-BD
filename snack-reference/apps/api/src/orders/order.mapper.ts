import type { OrderStatus } from '@prisma/client';
import { formatAdminProductName } from './orders.shared';

// --- Shared — receiptSelect & mapOrder (my orders / admin / payment / query) ---

export const receiptSelect = {
  id: true,
  productId: true,
  productName: true,
  price: true,
  imageUrl: true,
  quantity: true,
} as const;

export const receiptLinesSelect = {
  productId: true,
  quantity: true,
} as const;

export interface ReceiptRow {
  id: number;
  productId: number;
  productName: string;
  price: number;
  imageUrl: string;
  quantity: number;
}

export interface OrderRow {
  id: string;
  userId: string;
  companyId: number;
  productsPriceTotal: number;
  deliveryFee: number;
  createdAt: Date;
  updatedAt: Date;
  status: OrderStatus;
  requestMessage: string | null;
  adminMessage: string | null;
  approver: string | null;
  receipts: ReceiptRow[];
}

export function mapOrder(order: OrderRow) {
  return {
    id: order.id,
    userId: order.userId,
    companyId: order.companyId,
    productsPriceTotal: order.productsPriceTotal,
    deliveryFee: order.deliveryFee,
    createdAt: order.createdAt.toISOString(),
    updatedAt: order.updatedAt.toISOString(),
    status: order.status,
    requestMessage: order.requestMessage,
    adminMessage: order.adminMessage,
    approver: order.approver,
    receipts: order.receipts,
  };
}

export type MappedOrder = ReturnType<typeof mapOrder>;

// --- My orders list (GET /orders) ---

export function buildOrderListMeta(totalCount: number, page: number, limit: number) {
  return {
    totalCount,
    currentPage: page,
    itemsPerPage: limit,
    totalPages: Math.max(1, Math.ceil(totalCount / limit)),
  };
}

export interface MyOrdersListResult {
  items: MappedOrder[];
  meta: ReturnType<typeof buildOrderListMeta>;
}

// --- Admin list (GET /admin/orders) ---

export const adminOrderListInclude = {
  receipts: { select: receiptSelect },
  user: { select: { name: true } },
} as const;

export type AdminOrderListRow = OrderRow & { user: { name: string } };

export function mapAdminListItem(
  order: AdminOrderListRow,
  options?: { includeTotalQuantity?: boolean },
) {
  const { user, receipts, ...rest } = order;
  const item = {
    ...mapOrder({ ...rest, receipts }),
    requester: user.name,
    productName: formatAdminProductName(receipts),
  };
  if (options?.includeTotalQuantity) {
    return { ...item, totalQuantity: receipts.reduce((sum, r) => sum + r.quantity, 0) };
  }
  return item;
}

// --- Admin detail (GET /admin/orders/:id) ---

export const adminOrderDetailInclude = {
  receipts: {
    select: {
      ...receiptSelect,
      product: { select: { categoryId: true } },
    },
  },
  user: { select: { name: true } },
} as const;

type ReceiptRowWithNestedCategory = ReceiptRow & { product: { categoryId: number } };

export type AdminOrderDetailRow = Omit<OrderRow, 'receipts'> & {
  user: { name: string };
  receipts: ReceiptRowWithNestedCategory[];
};

export function mapAdminOrderDetail(order: AdminOrderDetailRow) {
  const { user, ...rest } = order;
  const receipts = order.receipts.map(({ product, ...r }) => ({
    ...r,
    categoryId: product.categoryId,
  }));
  return {
    ...mapOrder({ ...rest, receipts }),
    requester: user.name,
  };
}
