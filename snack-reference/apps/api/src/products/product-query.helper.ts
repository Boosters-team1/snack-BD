import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { Prisma } from '@prisma/client';
import type { PrismaService } from '../prisma/prisma.service';

type PrismaClient = PrismaService | Prisma.TransactionClient;

export async function resolveUserCompanyId(prisma: PrismaClient, userId: string): Promise<number> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { companyId: true },
  });
  if (!user) {
    throw new NotFoundException('사용자를 찾을 수 없습니다.');
  }
  return user.companyId;
}

export async function assertCategoryInCompany(
  prisma: PrismaClient,
  categoryId: number,
  companyId: number,
): Promise<void> {
  const category = await prisma.category.findFirst({
    where: { id: categoryId, companyId },
    select: { id: true },
  });
  if (!category) {
    throw new BadRequestException('유효하지 않은 카테고리입니다.');
  }
}

export async function expandCategoryIdsWithChildren(
  prisma: PrismaClient,
  parentId: number,
  companyId: number,
): Promise<number[]> {
  const root = await prisma.category.findFirst({
    where: { id: parentId, companyId },
    select: { id: true },
  });
  if (!root) {
    throw new BadRequestException('유효하지 않은 카테고리입니다.');
  }
  const subCategories = await prisma.category.findMany({
    where: { parentId, companyId },
    select: { id: true },
  });
  return [parentId, ...subCategories.map((c) => c.id)];
}
