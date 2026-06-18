export type ProductSort = 'latest' | 'popular' | 'low' | 'high';
export type MyProductOrderBy = 'latest' | 'priceLow' | 'priceHigh';

export interface MyProductsMeta {
  totalCount: number;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
}

export interface CategoryTree {
  parentCategory: { id: number; name: string }[];
  /** Legacy shape: keyed by parent category `name` */
  childrenCategory: Record<string, { id: number; name: string }[]>;
}

export interface ProductListItem {
  id: number;
  categoryId: number;
  creatorId: string;
  name: string;
  price: number;
  imageUrl: string;
  linkUrl: string;
  cumulativeSales: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  category: { id: number; name: string; parentId: number | null };
  isFavorite: boolean;
}

export interface MyProductListItem extends ProductListItem {
  categoryLabel: string;
}
