import type { Prisma } from '@prisma/client';
import type { MyProductListItem, MyProductsMeta, ProductListItem } from './product.types';

// --- Shared — mapProductListItem (catalog / mine / favorites) ---

function toIso(d: Date | null): string | null {
  return d ? d.toISOString() : null;
}

interface ProductListItemInput {
  id: number;
  categoryId: number;
  creatorId: string;
  name: string;
  price: number;
  imageUrl: string;
  linkUrl: string;
  cumulativeSales: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  category: { id: number; name: string; parentId: number | null };
}

export function mapProductListItem(
  product: ProductListItemInput,
  isFavorite: boolean,
): ProductListItem {
  return {
    id: product.id,
    categoryId: product.categoryId,
    creatorId: product.creatorId,
    name: product.name,
    price: product.price,
    imageUrl: product.imageUrl,
    linkUrl: product.linkUrl,
    cumulativeSales: product.cumulativeSales,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
    deletedAt: toIso(product.deletedAt),
    category: {
      id: product.category.id,
      name: product.category.name,
      parentId: product.category.parentId,
    },
    isFavorite,
  };
}

// --- Catalog list (GET /products) ---

export function productListInclude(userId: string) {
  return {
    category: true,
    favorites: {
      where: { userId },
      select: { id: true },
    },
  } as const;
}

export type ProductListRow = Prisma.ProductGetPayload<{
  include: ReturnType<typeof productListInclude>;
}>;

export function mapProductListRow(product: ProductListRow): ProductListItem {
  const { favorites, ...rest } = product;
  return mapProductListItem(rest, favorites.length > 0);
}

// --- My registrations (GET /products/mine) ---

export function myProductListInclude(userId: string) {
  return {
    category: { include: { parent: true } },
    favorites: {
      where: { userId },
      select: { id: true },
    },
  } as const;
}

export type MyProductListRow = Prisma.ProductGetPayload<{
  include: ReturnType<typeof myProductListInclude>;
}>;

export function mapMyProductListRow(product: MyProductListRow): MyProductListItem {
  const base = mapProductListRow(product);
  const parentName = product.category.parent?.name;
  const categoryLabel = parentName
    ? `${parentName} · ${product.category.name}`
    : product.category.name;
  return { ...base, categoryLabel };
}

export function buildMyProductsMeta(
  totalCount: number,
  page: number,
  limit: number,
): MyProductsMeta {
  return {
    totalCount,
    currentPage: page,
    itemsPerPage: limit,
    totalPages: Math.max(1, Math.ceil(totalCount / limit)),
  };
}

// --- Favorites (GET /favorites) ---

export const favoriteProductInclude = {
  category: true,
} as const;

export type FavoriteProductRow = Prisma.ProductGetPayload<{
  include: typeof favoriteProductInclude;
}>;

export function mapFavoriteProductRow(product: FavoriteProductRow): ProductListItem {
  return mapProductListItem(product, true);
}
