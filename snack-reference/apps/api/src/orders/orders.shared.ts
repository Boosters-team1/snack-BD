import { BadRequestException } from '@nestjs/common';
import { OrderStatus, Role, type Prisma } from '@prisma/client';
import type { OrderListQueryDto } from '../common/dto/order-list-query.dto';
import type { AdminOrderListQueryDto } from './dto/admin-order-list-query.dto';
import type { AdminOrderTabStatus, OrderListOrderBy, OrderSortInput } from './order.types';

export const DELIVERY_FEE = 3000;

export const ORDER_SORT: Record<OrderListOrderBy, OrderSortInput> = {
  latest: { createdAt: 'desc' },
  priceLow: { productsPriceTotal: 'asc' },
  priceHigh: { productsPriceTotal: 'desc' },
};

export const APPROVED_ORDER_SORT: Record<OrderListOrderBy, OrderSortInput> =
  {
    latest: { updatedAt: 'desc' },
    priceLow: { productsPriceTotal: 'asc' },
    priceHigh: { productsPriceTotal: 'desc' },
  };

export const APPROVED_STATUSES: OrderStatus[] = [
  OrderStatus.APPROVED,
  OrderStatus.INSTANT_APPROVED,
];

export function formatAdminProductName(receipts: { productName: string }[]): string {
  if (receipts.length === 0) return '상품 없음';
  if (receipts.length === 1) return receipts[0].productName;
  return `${receipts[0].productName} 외 ${String(receipts.length - 1)}건`;
}

export function parseListQuery(query: OrderListQueryDto) {
  const page = query.page ?? 1;
  const limit = query.limit ?? 6;
  const orderBy = query.orderBy ?? 'latest';
  return { page, limit, orderBy };
}

export function parseAdminListQuery(query: AdminOrderListQueryDto) {
  const base = parseListQuery(query);
  const createdAt: Prisma.DateTimeFilter = {};
  if (query.from) {
    const start = new Date(query.from);
    if (Number.isNaN(start.getTime())) {
      throw new BadRequestException('요청기간 시작일(from) 형식이 올바르지 않습니다.');
    }
    start.setHours(0, 0, 0, 0);
    createdAt.gte = start;
  }
  if (query.to) {
    const end = new Date(query.to);
    if (Number.isNaN(end.getTime())) {
      throw new BadRequestException('요청기간 종료일(to) 형식이 올바르지 않습니다.');
    }
    end.setHours(23, 59, 59, 999);
    createdAt.lte = end;
  }
  const dateFilter =
    Object.keys(createdAt).length > 0 ? { createdAt } : {};
  return {
    ...base,
    dateFilter,
  };
}

export function adminApprovedPaidFilter(companyId: number): Prisma.OrderWhereInput {
  return {
    companyId,
    status: { in: APPROVED_STATUSES },
    payment: { some: {} },
  };
}

export function adminPendingFilter(
  companyId: number,
  dateFilter: Prisma.OrderWhereInput = {},
): Prisma.OrderWhereInput {
  return {
    companyId,
    user: { role: Role.USER },
    status: OrderStatus.PENDING,
    ...dateFilter,
  };
}

export function adminUnpaidFilter(
  companyId: number,
  dateFilter: Prisma.OrderWhereInput = {},
): Prisma.OrderWhereInput {
  return {
    companyId,
    status: { in: APPROVED_STATUSES },
    payment: { none: {} },
    ...dateFilter,
  };
}

export function adminApprovedDetailFilter(
  orderId: string,
  companyId: number,
): Prisma.OrderWhereInput {
  return { id: orderId, companyId, status: { in: APPROVED_STATUSES } };
}

export function adminPendingDetailFilter(
  orderId: string,
  companyId: number,
): Prisma.OrderWhereInput {
  return {
    id: orderId,
    companyId,
    user: { role: Role.USER },
    status: OrderStatus.PENDING,
  };
}

export function adminUnpaidDetailFilter(
  orderId: string,
  companyId: number,
): Prisma.OrderWhereInput {
  return {
    id: orderId,
    companyId,
    status: { in: APPROVED_STATUSES },
    payment: { none: {} },
  };
}

export function resolveAdminListQueryByStatus(
  status: AdminOrderTabStatus,
  companyId: number,
  orderBy: OrderListOrderBy,
  dateFilter: Prisma.OrderWhereInput = {},
): {
  where: Prisma.OrderWhereInput;
  orderBy: OrderSortInput;
  listOptions?: { includeTotalQuantity?: boolean };
} {
  if (status === 'pending') {
    return {
      where: adminPendingFilter(companyId, dateFilter),
      orderBy: ORDER_SORT[orderBy],
    };
  }
  if (status === 'unpaid') {
    return {
      where: adminUnpaidFilter(companyId, dateFilter),
      orderBy: ORDER_SORT[orderBy],
    };
  }
  return {
    where: adminApprovedPaidFilter(companyId),
    orderBy: APPROVED_ORDER_SORT[orderBy],
    listOptions: { includeTotalQuantity: true },
  };
}

export function resolveAdminDetailWhereByStatus(
  orderId: string,
  companyId: number,
  status: AdminOrderTabStatus,
): Prisma.OrderWhereInput {
  if (status === 'pending') {
    return adminPendingDetailFilter(orderId, companyId);
  }
  if (status === 'unpaid') {
    return adminUnpaidDetailFilter(orderId, companyId);
  }
  return adminApprovedDetailFilter(orderId, companyId);
}
