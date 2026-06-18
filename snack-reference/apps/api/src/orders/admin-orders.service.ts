import { Injectable, NotFoundException } from '@nestjs/common';
import { OrderStatus, type Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { AdminOrderListQueryDto } from './dto/admin-order-list-query.dto';
import type { AdminOrderTabStatus, OrderListOrderBy, OrderSortInput } from './order.types';
import { applyBudgetAndSalesInTx, getCompanyBudgetSnapshot } from './order-budget.helper';
import {
  adminOrderDetailInclude,
  adminOrderListInclude,
  buildOrderListMeta,
  mapAdminOrderDetail,
  type AdminOrderDetailRow,
  mapAdminListItem,
  mapOrder,
} from './order.mapper';
import {
  cancelUnpaidApprovedOrder as executeCancelUnpaidApprovedOrder,
  findOrderByIdForCompany,
  findPendingOrderWithReceiptLines,
  requirePendingCompanyOrder,
  updateOrderWithReceipts,
} from './order-query.helper';
import {
  parseAdminListQuery as parseAdminOrderListQuery,
  resolveAdminDetailWhereByStatus,
  resolveAdminListQueryByStatus,
} from './orders.shared';

@Injectable()
export class AdminOrdersService {
  constructor(private readonly prisma: PrismaService) {}

  parseAdminListQuery(query: AdminOrderListQueryDto) {
    return parseAdminOrderListQuery(query);
  }

  async listForAdmin(
    companyId: number,
    page: number,
    limit: number,
    orderBy: OrderListOrderBy,
    status: AdminOrderTabStatus,
    dateFilter: Prisma.OrderWhereInput = {},
  ) {
    const query = resolveAdminListQueryByStatus(status, companyId, orderBy, dateFilter);
    return this.listOrdersForAdmin(
      query.where,
      page,
      limit,
      query.orderBy,
      query.listOptions,
    );
  }

  async getOrderForPaymentSuccess(orderId: string, companyId: number) {
    const order = await findOrderByIdForCompany(this.prisma, orderId, companyId);
    return mapOrder(order);
  }

  async getOrderDetailForAdmin(
    orderId: string,
    companyId: number,
    status: AdminOrderTabStatus,
  ) {
    const order = await this.findAdminOrderDetail(
      resolveAdminDetailWhereByStatus(orderId, companyId, status),
    );
    // approved(결제 완료) 탭 상세는 예산 스냅샷 불필요
    if (status !== 'approved') {
      return this.mapAdminOrderDetailWithBudget(order);
    }
    return mapAdminOrderDetail(order);
  }

  async updateOrderByAdmin(params: {
    orderId: string;
    companyId: number;
    approverName: string;
    status: 'APPROVED' | 'REJECTED';
    adminMessage?: string;
  }) {
    const order = await findPendingOrderWithReceiptLines(
      this.prisma,
      params.orderId,
      params.companyId,
    );

    if (params.status === 'REJECTED') {
      return updateOrderWithReceipts(this.prisma, params.orderId, {
        status: OrderStatus.REJECTED,
        approver: params.approverName,
        adminMessage: params.adminMessage ?? null,
      });
    }

    return this.prisma.$transaction(async (tx) => {
      await applyBudgetAndSalesInTx(tx, params.companyId, order, order.receipts);
      return updateOrderWithReceipts(tx, params.orderId, {
        status: OrderStatus.APPROVED,
        approver: params.approverName,
        adminMessage: params.adminMessage ?? null,
      });
    });
  }

  async savePendingAdminMessage(params: {
    orderId: string;
    companyId: number;
    adminMessage: string;
  }) {
    await requirePendingCompanyOrder(
      this.prisma,
      params.orderId,
      params.companyId,
      '대기 중인 주문만 비고를 저장할 수 있습니다.',
    );

    return updateOrderWithReceipts(this.prisma, params.orderId, {
      adminMessage: params.adminMessage.trim() || null,
    });
  }

  async cancelUnpaidApprovedOrder(orderId: string, companyId: number) {
    return executeCancelUnpaidApprovedOrder(this.prisma, orderId, companyId);
  }

  private async listOrdersForAdmin(
    where: Prisma.OrderWhereInput,
    page: number,
    limit: number,
    orderBy: OrderSortInput,
    options?: { includeTotalQuantity?: boolean },
  ) {
    const [totalCount, orders] = await Promise.all([
      this.prisma.order.count({ where }),
      this.prisma.order.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy,
        include: adminOrderListInclude,
      }),
    ]);

    return {
      orders: orders.map((order) => mapAdminListItem(order, options)),
      meta: buildOrderListMeta(totalCount, page, limit),
    };
  }

  private async findAdminOrderDetail(where: Prisma.OrderWhereInput) {
    const order = await this.prisma.order.findFirst({
      where,
      include: adminOrderDetailInclude,
    });
    if (!order) {
      throw new NotFoundException('주문 내역을 찾을 수 없습니다.');
    }
    return order;
  }

  private async mapAdminOrderDetailWithBudget(order: AdminOrderDetailRow) {
    return {
      ...mapAdminOrderDetail(order),
      budget: await getCompanyBudgetSnapshot(this.prisma, order.companyId),
    };
  }
}
