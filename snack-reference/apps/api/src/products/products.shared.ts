import type { Prisma } from '@prisma/client';
import type { MyProductListQueryDto } from './dto/my-product-list-query.dto';
import type { ProductListQueryDto } from './dto/product-list-query.dto';
import type { CategoryTree, MyProductOrderBy, ProductSort } from './product.types';

export type { CategoryTree, MyProductListItem, MyProductOrderBy, MyProductsMeta, ProductListItem, ProductSort } from './product.types';

export const PRODUCT_CATALOG_SORT: Record<ProductSort, Prisma.ProductOrderByWithRelationInput> = {
  latest: { createdAt: 'desc' },
  popular: { cumulativeSales: 'desc' },
  low: { price: 'asc' },
  high: { price: 'desc' },
};

export const MY_PRODUCT_SORT: Record<MyProductOrderBy, Prisma.ProductOrderByWithRelationInput> = {
  latest: { createdAt: 'desc' },
  priceLow: { price: 'asc' },
  priceHigh: { price: 'desc' },
};

export function parseProductListQuery(query: ProductListQueryDto): {
  sort: ProductSort;
  categoryId?: number;
  take: number;
  cursorId?: number;
} {
  const sort = query.sort ?? 'latest';
  const categoryId = query.category;
  const takeUnbounded = query.limit ?? 9;
  const take = Math.min(takeUnbounded, 50);
  const cursorId = query.cursor;
  return { sort, categoryId, take, cursorId };
}

export function parseMyProductsQuery(query: MyProductListQueryDto): {
  page: number;
  limit: number;
  orderBy: MyProductOrderBy;
} {
  const page = query.page ?? 1;
  const limitUnbounded = query.limit ?? 6;
  const limit = Math.min(limitUnbounded, 50);
  const orderBy = query.orderBy ?? 'latest';
  return { page, limit, orderBy };
}

export function buildCategoryTree(
  categories: { id: number; name: string; parentId: number | null }[],
): CategoryTree {
  const parentCategory = categories
    .filter((c) => c.parentId === null)
    .map((c) => ({ id: c.id, name: c.name }));

  const childrenCategory: Record<string, { id: number; name: string }[]> = {};
  for (const parent of parentCategory) {
    childrenCategory[parent.name] = categories
      .filter((c) => c.parentId === parent.id)
      .map((c) => ({ id: c.id, name: c.name }));
  }

  return { parentCategory, childrenCategory };
}
