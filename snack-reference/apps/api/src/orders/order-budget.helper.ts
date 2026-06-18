import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { PrismaService } from '../prisma/prisma.service';

export function getBudgetYearMonth(): { year: string; month: string } {
  const now = new Date();
  return {
    year: String(now.getFullYear()),
    month: String(now.getMonth() + 1).padStart(2, '0'),
  };
}

function orderTotal(order: { productsPriceTotal: number; deliveryFee: number }) {
  return order.productsPriceTotal + order.deliveryFee;
}

export async function applyBudgetAndSalesInTx(
  tx: Prisma.TransactionClient,
  companyId: number,
  order: { productsPriceTotal: number; deliveryFee: number },
  receipts: { productId: number; quantity: number }[],
) {
  const { year, month } = getBudgetYearMonth();
  const total = orderTotal(order);

  const monthlyBudget = await tx.monthlyBudget.findFirst({
    where: { companyId, year, month, deletedAt: null },
  });
  if (!monthlyBudget) {
    throw new NotFoundException('예산이 존재하지 않습니다.');
  }

  const nextExpense = monthlyBudget.currentMonthExpense + total;
  if (monthlyBudget.currentMonthBudget < nextExpense) {
    throw new BadRequestException('예산이 부족합니다.');
  }

  await tx.monthlyBudget.update({
    where: { id: monthlyBudget.id },
    data: { currentMonthExpense: nextExpense },
  });

  if (receipts.length > 0) {
    await Promise.all(
      receipts.map((receipt) =>
        tx.product.update({
          where: { id: receipt.productId },
          data: { cumulativeSales: { increment: receipt.quantity } },
        }),
      ),
    );
  }
}

export async function getCompanyBudgetSnapshot(prisma: PrismaService, companyId: number) {
  const { year, month } = getBudgetYearMonth();
  const budget = await prisma.monthlyBudget.findFirst({
    where: { companyId, year, month, deletedAt: null },
  });
  return {
    currentMonthBudget: budget?.currentMonthBudget ?? 0,
    currentMonthExpense: budget?.currentMonthExpense ?? 0,
  };
}

export async function revertBudgetAndSalesInTx(
  tx: Prisma.TransactionClient,
  companyId: number,
  order: { productsPriceTotal: number; deliveryFee: number },
  receipts: { productId: number; quantity: number }[],
) {
  const { year, month } = getBudgetYearMonth();
  const total = orderTotal(order);

  const monthlyBudget = await tx.monthlyBudget.findFirst({
    where: { companyId, year, month, deletedAt: null },
  });
  if (!monthlyBudget) {
    throw new NotFoundException('예산이 존재하지 않습니다.');
  }

  const nextExpense = Math.max(0, monthlyBudget.currentMonthExpense - total);
  await tx.monthlyBudget.update({
    where: { id: monthlyBudget.id },
    data: { currentMonthExpense: nextExpense },
  });

  if (receipts.length > 0) {
    await Promise.all(
      receipts.map((receipt) =>
        tx.product.update({
          where: { id: receipt.productId },
          data: { cumulativeSales: { decrement: receipt.quantity } },
        }),
      ),
    );
  }
}
