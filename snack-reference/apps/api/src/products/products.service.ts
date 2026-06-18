import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import type { MyProductListQueryDto } from './dto/my-product-list-query.dto';
import type { ProductListQueryDto } from './dto/product-list-query.dto';
import {
  assertCategoryInCompany,
  expandCategoryIdsWithChildren,
  resolveUserCompanyId,
} from './product-query.helper';
import { validateProductCoreFields } from './product-validation.helper';
import {
  buildMyProductsMeta,
  mapMyProductListRow,
  mapProductListRow,
  myProductListInclude,
  productListInclude,
} from './product.mapper';
import type {
  CategoryTree,
  MyProductListItem,
  MyProductOrderBy,
  MyProductsMeta,
  ProductListItem,
  ProductSort,
} from './product.types';
import {
  buildCategoryTree,
  MY_PRODUCT_SORT,
  parseMyProductsQuery,
  parseProductListQuery,
  PRODUCT_CATALOG_SORT,
} from './products.shared';

export type {
  CategoryTree,
  MyProductListItem,
  MyProductOrderBy,
  MyProductsMeta,
  ProductListItem,
  ProductSort,
} from './product.types';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  private isAdminRole(role: Role): boolean {
    return role === Role.ADMIN || role === Role.SUPER_ADMIN;
  }

  private assertCanManageProduct(creatorId: string, userId: string, role: Role): void {
    if (this.isAdminRole(role)) return;
    if (creatorId !== userId) {
      throw new ForbiddenException('본인이 등록한 상품만 변경할 수 있습니다.');
    }
  }

  async getCategoryTreeForUser(userId: string): Promise<CategoryTree> {
    const companyId = await resolveUserCompanyId(this.prisma, userId);
    return this.getCategoryTree(companyId);
  }

  async getCategoryTree(companyId: number): Promise<CategoryTree> {
    const categories = await this.prisma.category.findMany({
      where: { companyId },
      orderBy: { id: 'asc' },
    });
    return buildCategoryTree(categories);
  }

  parseListQuery(query: ProductListQueryDto) {
    return parseProductListQuery(query);
  }

  async getProductList(opts: {
    sort: ProductSort;
    categoryId?: number;
    take: number;
    cursorId?: number;
    userId: string;
  }): Promise<{ items: ProductListItem[]; nextCursor: number | null }> {
    const { sort, categoryId, take, cursorId, userId } = opts;
    const companyId = await resolveUserCompanyId(this.prisma, userId);

    const categoryIds = categoryId
      ? await expandCategoryIdsWithChildren(this.prisma, categoryId, companyId)
      : undefined;

    const products = await this.prisma.product.findMany({
      where: {
        companyId,
        deletedAt: null,
        ...(categoryIds ? { categoryId: { in: categoryIds } } : {}),
      },
      orderBy: PRODUCT_CATALOG_SORT[sort],
      take,
      cursor: cursorId ? { id: cursorId } : undefined,
      skip: cursorId ? 1 : 0,
      include: productListInclude(userId),
    });

    const items = products.map((p) => mapProductListRow(p));
    const nextCursor = items.length === take ? (items.at(-1)?.id ?? null) : null;
    return { items, nextCursor };
  }

  parseMyProductsQuery(query: MyProductListQueryDto) {
    return parseMyProductsQuery(query);
  }

  async getMyProductList(opts: {
    creatorId: string;
    page: number;
    limit: number;
    orderBy: MyProductOrderBy;
    userId: string;
  }): Promise<{ items: MyProductListItem[]; meta: MyProductsMeta }> {
    const { creatorId, page, limit, orderBy, userId } = opts;
    const companyId = await resolveUserCompanyId(this.prisma, userId);
    const skip = (page - 1) * limit;
    const where = { creatorId, companyId, deletedAt: null };

    const [products, totalCount] = await Promise.all([
      this.prisma.product.findMany({
        where,
        orderBy: MY_PRODUCT_SORT[orderBy],
        skip,
        take: limit,
        include: myProductListInclude(userId),
      }),
      this.prisma.product.count({ where }),
    ]);

    return {
      items: products.map((p) => mapMyProductListRow(p)),
      meta: buildMyProductsMeta(totalCount, page, limit),
    };
  }

  async createProduct(input: {
    userId: string;
    name: string;
    price: number;
    linkUrl: string;
    categoryId: number;
    imageUrl: string;
  }): Promise<ProductListItem> {
    const { userId, name, price, linkUrl, categoryId, imageUrl } = input;
    const companyId = await resolveUserCompanyId(this.prisma, userId);

    const { name: trimmedName, linkUrl: trimmedLink } = validateProductCoreFields(
      name,
      price,
      linkUrl,
    );

    await assertCategoryInCompany(this.prisma, categoryId, companyId);

    if (!imageUrl) {
      throw new BadRequestException('이미지 URL이 필요합니다.');
    }

    const created = await this.prisma.product.create({
      data: {
        companyId,
        name: trimmedName,
        price,
        linkUrl: trimmedLink,
        categoryId,
        imageUrl,
        creatorId: userId,
      },
      include: productListInclude(userId),
    });

    return mapProductListRow(created);
  }

  async getProductById(id: number, userId: string): Promise<ProductListItem> {
    const companyId = await resolveUserCompanyId(this.prisma, userId);
    const product = await this.prisma.product.findFirst({
      where: { id, companyId, deletedAt: null },
      include: productListInclude(userId),
    });
    if (!product) {
      throw new NotFoundException('상품을 찾을 수 없습니다.');
    }
    return mapProductListRow(product);
  }

  async deleteProduct(productId: number, userId: string, role: Role): Promise<void> {
    const companyId = await resolveUserCompanyId(this.prisma, userId);
    await this.prisma.$transaction(async (tx) => {
      const product = await tx.product.findFirst({
        where: { id: productId, companyId, deletedAt: null },
        select: { id: true, creatorId: true },
      });
      if (!product) {
        throw new NotFoundException('상품을 찾을 수 없습니다.');
      }
      this.assertCanManageProduct(product.creatorId, userId, role);

      await tx.product.update({
        where: { id: productId },
        data: { deletedAt: new Date() },
      });
      await tx.cartItem.updateMany({
        where: { productId, deletedAt: null },
        data: { deletedAt: new Date() },
      });
      await tx.favorite.deleteMany({
        where: { productId },
      });
    });
  }

  async updateProduct(
    productId: number,
    userId: string,
    role: Role,
    input: {
      name: string;
      price: number;
      linkUrl: string;
      categoryId: number;
      /** When omitted, existing image URL is kept. */
      imageUrl?: string;
    },
  ): Promise<ProductListItem> {
    const companyId = await resolveUserCompanyId(this.prisma, userId);
    const existing = await this.prisma.product.findFirst({
      where: { id: productId, companyId, deletedAt: null },
      include: productListInclude(userId),
    });
    if (!existing) {
      throw new NotFoundException('상품을 찾을 수 없습니다.');
    }
    this.assertCanManageProduct(existing.creatorId, userId, role);

    const { name: trimmedName, linkUrl: trimmedLink } = validateProductCoreFields(
      input.name,
      input.price,
      input.linkUrl,
    );

    await assertCategoryInCompany(this.prisma, input.categoryId, companyId);

    const imageUrl = input.imageUrl ?? existing.imageUrl;
    if (!imageUrl) {
      throw new BadRequestException('이미지 URL이 필요합니다.');
    }

    const updated = await this.prisma.product.update({
      where: { id: productId },
      data: {
        name: trimmedName,
        price: input.price,
        linkUrl: trimmedLink,
        categoryId: input.categoryId,
        imageUrl,
      },
      include: productListInclude(userId),
    });

    return mapProductListRow(updated);
  }
}
