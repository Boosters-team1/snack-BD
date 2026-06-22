import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderStatus, Role } from '@prisma/client';
import type { OrderListQueryDto } from '../common/dto/order-list-query.dto';
import { PrismaService } from '../prisma/prisma.service';
import { applyBudgetAndSalesInTx } from './order-budget.helper';
import {
  buildOrderListMeta,
  mapOrder,
  receiptSelect,
  type MyOrdersListResult,
} from './order.mapper';
import type { OrderListOrderBy } from './order.types';
import {
  DELIVERY_FEE,
  ORDER_SORT,
  parseListQuery,
} from './orders.shared';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async resolveUser(userId: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
      select: { id: true, companyId: true, role: true, name: true },
    });
    if (!user) {
      throw new NotFoundException('사용자를 찾을 수 없습니다.');
    }
    return user;
  }

  parseListQuery(query: OrderListQueryDto): {
    page: number;
    limit: number;
    orderBy: OrderListOrderBy;
  } {
    return parseListQuery(query);
  }

  async createOrder(params: {
    userId: string;
    companyId: number;
    role: Role;
    cartItemIds: number[];
    requestMessage?: string;
    adminMessage?: string;
    approverName?: string;
  }) {
    const { userId, companyId, role, cartItemIds, requestMessage, adminMessage, approverName } =
      params;

    if (cartItemIds.length === 0) {
      throw new BadRequestException('장바구니 아이템이 필요합니다.');
    }

    return this.prisma.$transaction(async (tx) => {
      const cartItems = await tx.cartItem.findMany({
        where: {
          id: { in: cartItemIds },
          userId,
          deletedAt: null,
        },
        include: { product: true },
      });

      if (cartItems.length !== cartItemIds.length) {
        throw new BadRequestException('일부 장바구니 항목을 찾을 수 없습니다.');
      }

      const productsPriceTotal = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
      );

      const status: OrderStatus =
        role === Role.USER ? OrderStatus.PENDING : OrderStatus.INSTANT_APPROVED;

      const order = await tx.order.create({
        data: {
          userId,
          companyId,
          requestMessage: requestMessage ?? null,
          adminMessage: adminMessage ?? null,
          productsPriceTotal,
          deliveryFee: DELIVERY_FEE,
          status,
        },
      });

      await Promise.all(
        cartItems.map((item) =>
          tx.receipt.create({
            data: {
              productId: item.productId,
              orderId: order.id,
              productName: item.product.name,
              price: item.product.price,
              imageUrl: item.product.imageUrl,
              quantity: item.quantity,
            },
          }),
        ),
      );

      await tx.cartItem.updateMany({
        where: { id: { in: cartItemIds } },
        data: { deletedAt: new Date() },
      });

      if (role !== Role.USER) {
        await applyBudgetAndSalesInTx(tx, companyId, order, cartItems);
        await tx.order.update({
          where: { id: order.id },
          data: { approver: approverName ?? '관리자' },
        });
      }

      return tx.order.findUnique({
        where: { id: order.id },
        include: { receipts: { select: receiptSelect } },
      });
    });
  }

  async getMyOrders(
    userId: string,
    page: number,
    limit: number,
    orderBy: OrderListOrderBy,
  ): Promise<MyOrdersListResult> {
    const where = {
      userId,
      status: { not: OrderStatus.CANCELED },
    };

    const [totalCount, orders] = await Promise.all([
      this.prisma.order.count({ where }),
      this.prisma.order.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: ORDER_SORT[orderBy],
        include: { receipts: { select: receiptSelect } },
      }),
    ]);

    return {
      items: orders.map((o) => mapOrder(o)),
      meta: buildOrderListMeta(totalCount, page, limit),
    };
  }

  async getMyOrder(orderId: string, userId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
      include: { receipts: { select: receiptSelect } },
    });
    if (!order) {
      throw new NotFoundException('주문을 찾을 수 없습니다.');
    }
    return mapOrder(order);
  }

  async cancelOrder(orderId: string, userId: string) {
    const order = await this.prisma.order.findFirst({
      where: { id: orderId, userId },
    });
    if (!order) {
      throw new NotFoundException('주문을 찾을 수 없습니다.');
    }
    if (order.status !== 'PENDING') {
      throw new BadRequestException('대기 중인 주문만 취소할 수 있습니다.');
    }

    const updated = await this.prisma.order.update({
      where: { id: orderId },
      data: { status: 'CANCELED' },
      include: { receipts: { select: receiptSelect } },
    });

    return mapOrder(updated);
  }
}
