import { BadRequestException, NotFoundException } from '@nestjs/common';
import { OrderStatus, type Prisma } from '@prisma/client';
import type { PrismaService } from '../prisma/prisma.service';
import { revertBudgetAndSalesInTx } from './order-budget.helper';
import { mapOrder, receiptLinesSelect, receiptSelect } from './order.mapper';
import { adminUnpaidDetailFilter } from './orders.shared';

type PrismaClient = PrismaService | Prisma.TransactionClient;

export async function findOrderByIdForCompany(
  prisma: PrismaService,
  orderId: string,
  companyId: number,
) {
  const order = await prisma.order.findFirst({
    where: { id: orderId, companyId },
    include: {
      receipts: { select: receiptSelect },
      user: { select: { id: true, role: true } },
    },
  });
  if (!order) {
    throw new NotFoundException('주문을 찾을 수 없습니다.');
  }
  return order;
}

export async function requirePendingCompanyOrder(
  prisma: PrismaService,
  orderId: string,
  companyId: number,
  pendingMessage: string,
) {
  const order = await prisma.order.findFirst({
    where: { id: orderId, companyId },
  });
  if (!order) {
    throw new NotFoundException('주문을 찾을 수 없습니다.');
  }
  if (order.status !== OrderStatus.PENDING) {
    throw new BadRequestException(pendingMessage);
  }
  return order;
}

export async function findPendingOrderWithReceiptLines(
  prisma: PrismaService,
  orderId: string,
  companyId: number,
) {
  const order = await prisma.order.findFirst({
    where: { id: orderId, companyId },
    include: { receipts: { select: receiptLinesSelect } },
  });
  if (!order) {
    throw new NotFoundException('주문을 찾을 수 없습니다.');
  }
  if (order.status !== OrderStatus.PENDING) {
    throw new BadRequestException('대기 중인 주문만 처리할 수 있습니다.');
  }
  return order;
}

export async function updateOrderWithReceipts(
  prisma: PrismaClient,
  orderId: string,
  data: Prisma.OrderUpdateInput,
) {
  const updated = await prisma.order.update({
    where: { id: orderId },
    data,
    include: { receipts: { select: receiptSelect } },
  });
  return mapOrder(updated);
}

export async function cancelUnpaidApprovedOrder(
  prisma: PrismaService,
  orderId: string,
  companyId: number,
) {
  const order = await prisma.order.findFirst({
    where: adminUnpaidDetailFilter(orderId, companyId),
    include: { receipts: { select: receiptLinesSelect } },
  });
  if (!order) {
    throw new NotFoundException('취소할 수 있는 주문을 찾을 수 없습니다.');
  }

  return prisma.$transaction(async (tx) => {
    await revertBudgetAndSalesInTx(tx, companyId, order, order.receipts);
    return updateOrderWithReceipts(tx, orderId, {
      status: OrderStatus.CANCELED,
      paymentGroupId: null,
    });
  });
}
