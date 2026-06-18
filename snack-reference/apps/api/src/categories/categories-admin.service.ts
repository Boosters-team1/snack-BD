import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { OrderStatus, Role, type Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

export interface AdminCategory {
  id: number;
  companyId: number;
  name: string;
  parentId: number | null;
  childCount: number;
  productCount: number;
}

const APPROVED_STATUSES: OrderStatus[] = [OrderStatus.APPROVED, OrderStatus.INSTANT_APPROVED];

@Injectable()
export class CategoriesAdminService {
  constructor(private readonly prisma: PrismaService) {}

  private normalizeName(name: string): string {
    const trimmed = name.trim();
    if (trimmed.length === 0 || trimmed.length > 20) {
      throw new BadRequestException('카테고리명은 1자 이상 20자 이하여야 합니다.');
    }
    if (!/^[a-zA-Z0-9가-힣ㄱ-ㅎㅏ-ㅣ\s/]+$/.test(trimmed)) {
      throw new BadRequestException('카테고리명에 사용할 수 없는 문자가 포함되어 있습니다.');
    }
    return trimmed;
  }

  private async getCategoryOrThrow(id: number, companyId: number) {
    const category = await this.prisma.category.findFirst({
      where: { id, companyId },
    });
    if (!category) {
      throw new NotFoundException('카테고리를 찾을 수 없습니다.');
    }
    return category;
  }

  private async assertUniqueSiblingName(
    companyId: number,
    parentId: number | null,
    name: string,
    excludeId?: number,
  ): Promise<void> {
    const duplicate = await this.prisma.category.findFirst({
      where: {
        companyId,
        parentId,
        name,
        ...(excludeId ? { NOT: { id: excludeId } } : {}),
      },
      select: { id: true },
    });
    if (duplicate) {
      throw new BadRequestException('중복된 메뉴가 있습니다.');
    }
  }

  private async collectSubtreeCategoryIds(
    companyId: number,
    rootCategoryId: number,
  ): Promise<number[]> {
    const categories = await this.prisma.category.findMany({
      where: { companyId },
      select: { id: true, parentId: true },
    });
    const childrenByParent = new Map<number, number[]>();
    for (const row of categories) {
      if (row.parentId === null) continue;
      const list = childrenByParent.get(row.parentId) ?? [];
      list.push(row.id);
      childrenByParent.set(row.parentId, list);
    }
    const ids: number[] = [];
    const stack = [rootCategoryId];
    while (stack.length > 0) {
      const id = stack.pop();
      if (id === undefined) continue;
      ids.push(id);
      const children = childrenByParent.get(id) ?? [];
      stack.push(...children);
    }
    return ids;
  }

  private async resolveCompanyId(userId: string): Promise<number> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { companyId: true },
    });
    if (!user) {
      throw new NotFoundException('사용자를 찾을 수 없습니다.');
    }
    return user.companyId;
  }

  async listCategories(userId: string): Promise<{ categories: AdminCategory[] }> {
    const companyId = await this.resolveCompanyId(userId);
    return this.listCategoriesByCompany(companyId);
  }

  async createCategory(
    userId: string,
    input: { name: string; parentId?: number | null },
  ): Promise<AdminCategory> {
    const companyId = await this.resolveCompanyId(userId);
    return this.createCategoryByCompany(companyId, input);
  }

  async updateCategory(
    userId: string,
    categoryId: number,
    input: { name: string },
  ): Promise<AdminCategory> {
    const companyId = await this.resolveCompanyId(userId);
    return this.updateCategoryByCompany(companyId, categoryId, input);
  }

  async deleteCategory(userId: string, categoryId: number): Promise<void> {
    const companyId = await this.resolveCompanyId(userId);
    return this.deleteCategoryByCompany(companyId, categoryId);
  }

  async listCategoriesByCompany(companyId: number): Promise<{ categories: AdminCategory[] }> {
    const categories = await this.prisma.category.findMany({
      where: { companyId },
      orderBy: [{ parentId: 'asc' }, { id: 'asc' }],
    });

    const childCountByParent = new Map<number, number>();
    for (const row of categories) {
      if (row.parentId === null) continue;
      childCountByParent.set(row.parentId, (childCountByParent.get(row.parentId) ?? 0) + 1);
    }

    const productCounts = await this.prisma.product.groupBy({
      by: ['categoryId'],
      where: { companyId, deletedAt: null },
      _count: { categoryId: true },
    });
    const productCountByCategory = new Map(
      productCounts.map((row) => [row.categoryId, row._count.categoryId]),
    );

    return {
      categories: categories.map((row) => ({
        id: row.id,
        companyId: row.companyId,
        name: row.name,
        parentId: row.parentId,
        childCount: row.parentId === null ? (childCountByParent.get(row.id) ?? 0) : 0,
        productCount: productCountByCategory.get(row.id) ?? 0,
      })),
    };
  }

  async createCategoryByCompany(
    companyId: number,
    input: { name: string; parentId?: number | null },
  ): Promise<AdminCategory> {
    const name = this.normalizeName(input.name);
    const parentId = input.parentId ?? null;

    if (parentId !== null) {
      const parent = await this.getCategoryOrThrow(parentId, companyId);
      if (parent.parentId !== null) {
        throw new BadRequestException('소분류 아래에는 카테고리를 추가할 수 없습니다.');
      }
    }

    await this.assertUniqueSiblingName(companyId, parentId, name);

    const created = await this.prisma.category.create({
      data: { companyId, name, parentId },
    });

    return {
      id: created.id,
      companyId: created.companyId,
      name: created.name,
      parentId: created.parentId,
      childCount: 0,
      productCount: 0,
    };
  }

  async updateCategoryByCompany(
    companyId: number,
    categoryId: number,
    input: { name: string },
  ): Promise<AdminCategory> {
    const existing = await this.getCategoryOrThrow(categoryId, companyId);
    const name = this.normalizeName(input.name);
    await this.assertUniqueSiblingName(companyId, existing.parentId, name, categoryId);

    const updated = await this.prisma.category.update({
      where: { id: categoryId },
      data: { name },
    });

    const childCount =
      updated.parentId === null
        ? await this.prisma.category.count({ where: { companyId, parentId: updated.id } })
        : 0;
    const productCount = await this.prisma.product.count({
      where: { companyId, categoryId: updated.id, deletedAt: null },
    });

    return {
      id: updated.id,
      companyId: updated.companyId,
      name: updated.name,
      parentId: updated.parentId,
      childCount,
      productCount,
    };
  }

  async deleteCategoryByCompany(companyId: number, categoryId: number): Promise<void> {
    await this.getCategoryOrThrow(categoryId, companyId);

    const childCount = await this.prisma.category.count({
      where: { companyId, parentId: categoryId },
    });
    if (childCount > 0) {
      throw new BadRequestException('하위 카테고리를 먼저 삭제해주세요.');
    }

    const categoryIds = await this.collectSubtreeCategoryIds(companyId, categoryId);

    const activeProductCount = await this.prisma.product.count({
      where: { companyId, categoryId: { in: categoryIds }, deletedAt: null },
    });
    if (activeProductCount > 0) {
      throw new BadRequestException('등록된 상품이 있어 삭제할 수 없습니다.');
    }

    const blockingOrderWhere: Prisma.OrderWhereInput = {
      companyId,
      OR: [
        {
          status: OrderStatus.PENDING,
          user: { role: Role.USER },
          receipts: { some: { product: { categoryId: { in: categoryIds } } } },
        },
        {
          status: { in: APPROVED_STATUSES },
          payment: { none: {} },
          receipts: { some: { product: { categoryId: { in: categoryIds } } } },
        },
      ],
    };

    const blockingOrder = await this.prisma.order.findFirst({
      where: blockingOrderWhere,
      select: { id: true },
    });
    if (blockingOrder) {
      throw new BadRequestException('구매요청 또는 미결제 내역이 있습니다.');
    }

    await this.prisma.category.delete({ where: { id: categoryId } });
  }
}
