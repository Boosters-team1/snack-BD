import { randomUUID } from 'node:crypto';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { mapOrder, receiptSelect } from './order.mapper';
import { cancelUnpaidApprovedOrder, findOrderByIdForCompany } from './order-query.helper';
import {
  adminUnpaidFilter,
  APPROVED_STATUSES,
  formatAdminProductName,
} from './orders.shared';

@Injectable()
export class OrderPaymentService {
  constructor(private readonly prisma: PrismaService) {}

  async getOrderByIdForCompany(orderId: string, companyId: number) {
    return findOrderByIdForCompany(this.prisma, orderId, companyId);
  }

  async recordPaymentAndFinalize(params: {
    orderId: string;
    companyId: number;
    approverName: string;
    adminMessage?: string | null;
    payment: {
      paymentKey: string;
      orderName: string;
      method: string | null;
      requestedAt: string;
      approvedAt: string | null;
      totalAmount: number;
      suppliedAmount: number;
      vat: number;
    };
  }) {
    const order = await findOrderByIdForCompany(this.prisma, params.orderId, params.companyId);
    if (!APPROVED_STATUSES.includes(order.status)) {
      throw new BadRequestException('승인된 주문만 결제할 수 있습니다.');
    }

    const existingPayment = await this.prisma.payment.findFirst({
      where: { orderId: params.orderId },
      select: { id: true },
    });
    if (existingPayment) {
      throw new BadRequestException('이미 결제된 주문입니다.');
    }

    const orderTotal = order.productsPriceTotal + order.deliveryFee;
    if (params.payment.totalAmount !== orderTotal) {
      throw new BadRequestException('결제 금액이 일치하지 않습니다.');
    }

    return this.prisma.$transaction(async (tx) => {
      await tx.payment.create({
        data: {
          orderId: params.orderId,
          ...params.payment,
        },
      });

      const message =
        [params.adminMessage?.trim(), order.adminMessage?.trim()].find(Boolean) ?? null;
      const updated = await tx.order.update({
        where: { id: params.orderId },
        data: {
          adminMessage: message,
          paymentGroupId: null,
        },
        include: { receipts: { select: receiptSelect } },
      });

      return mapOrder(updated);
    });
  }

  async findOrdersByPaymentGroupId(paymentGroupId: string, companyId: number) {
    return this.prisma.order.findMany({
      where: {
        ...adminUnpaidFilter(companyId),
        paymentGroupId,
      },
      include: {
        receipts: { select: { productId: true, quantity: true } },
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  async getPaymentGroup(paymentGroupId: string, companyId: number) {
    const orders = await this.prisma.order.findMany({
      where: {
        ...adminUnpaidFilter(companyId),
        paymentGroupId,
      },
      include: { receipts: { select: receiptSelect } },
      orderBy: { createdAt: 'asc' },
    });

    if (orders.length === 0) {
      throw new NotFoundException('결제 그룹을 찾을 수 없습니다.');
    }

    const totalAmount = orders.reduce(
      (sum, o) => sum + o.productsPriceTotal + o.deliveryFee,
      0,
    );

    return {
      groupId: paymentGroupId,
      totalAmount,
      orderName:
        orders.length === 1
          ? formatAdminProductName(orders[0].receipts)
          : `구매 결재 ${String(orders.length)}건`,
      orderIds: orders.map((o) => o.id),
    };
  }

  async createPaymentGroup(orderIds: string[], companyId: number) {
    if (orderIds.length === 0) {
      throw new BadRequestException('결제할 주문을 선택해주세요.');
    }

    const orders = await this.prisma.order.findMany({
      where: {
        ...adminUnpaidFilter(companyId),
        id: { in: orderIds },
      },
      include: { receipts: { select: receiptSelect } },
    });

    if (orders.length !== orderIds.length) {
      throw new BadRequestException('결제할 수 없는 주문이 포함되어 있습니다.');
    }

    const groupId = randomUUID();
    const totalAmount = orders.reduce(
      (sum, o) => sum + o.productsPriceTotal + o.deliveryFee,
      0,
    );

    await this.prisma.order.updateMany({
      where: { id: { in: orderIds }, companyId },
      data: { paymentGroupId: groupId },
    });

    return {
      groupId,
      totalAmount,
      orderName:
        orders.length === 1
          ? formatAdminProductName(orders[0].receipts)
          : `구매 결재 ${String(orders.length)}건`,
      orderIds: orders.map((o) => o.id),
    };
  }

  async recordBatchPaymentAndFinalize(params: {
    paymentGroupId: string;
    companyId: number;
    paymentKey: string;
    orderName: string;
    method: string | null;
    requestedAt: string;
    approvedAt: string | null;
    totalAmount: number;
    suppliedAmount: number;
    vat: number;
  }) {
    const orders = await this.findOrdersByPaymentGroupId(
      params.paymentGroupId,
      params.companyId,
    );
    if (orders.length === 0) {
      throw new NotFoundException('결제 대기 주문을 찾을 수 없습니다.');
    }

    const expectedTotal = orders.reduce(
      (sum, o) => sum + o.productsPriceTotal + o.deliveryFee,
      0,
    );
    if (params.totalAmount !== expectedTotal) {
      throw new BadRequestException('결제 금액이 일치하지 않습니다.');
    }

    return this.prisma.$transaction(async (tx) => {
      for (const order of orders) {
        const orderTotal = order.productsPriceTotal + order.deliveryFee;
        const ratio = orderTotal / expectedTotal;
        await tx.payment.create({
          data: {
            orderId: order.id,
            paymentKey: params.paymentKey,
            orderName: params.orderName,
            method: params.method,
            requestedAt: params.requestedAt,
            approvedAt: params.approvedAt,
            totalAmount: orderTotal,
            suppliedAmount: Math.round(params.suppliedAmount * ratio),
            vat: Math.round(params.vat * ratio),
          },
        });
        await tx.order.update({
          where: { id: order.id },
          data: { paymentGroupId: null },
        });
      }
      return { orderIds: orders.map((o) => o.id), totalAmount: expectedTotal };
    });
  }

  async clearPaymentGroup(paymentGroupId: string, companyId: number) {
    await this.prisma.order.updateMany({
      where: { companyId, paymentGroupId },
      data: { paymentGroupId: null },
    });
  }

  async revertOrderAfterPaymentFailure(orderId: string, companyId: number) {
    const batchOrders = await this.findOrdersByPaymentGroupId(orderId, companyId);
    if (batchOrders.length > 0) {
      await this.clearPaymentGroup(orderId, companyId);
      return;
    }

    await this.clearPaymentGroup(orderId, companyId);
  }

  async cancelUnpaidOrder(orderId: string, companyId: number, actingUserId: string) {
    void actingUserId;
    const batchOrders = await this.findOrdersByPaymentGroupId(orderId, companyId);
    if (batchOrders.length > 0) {
      await this.clearPaymentGroup(orderId, companyId);
      return { message: '결제 준비가 취소되었습니다.' };
    }

    await cancelUnpaidApprovedOrder(this.prisma, orderId, companyId);
    return { message: '주문이 취소되었습니다.' };
  }
}
