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
  category: {
    id: number;
    name: string;
    parentId: number | null;
  };
  isFavorite: boolean;
}

export type MyProductOrderBy = 'latest' | 'priceLow' | 'priceHigh';

export interface MyProductListItem extends ProductListItem {
  categoryLabel: string;
}

export interface MyProductsMeta {
  totalCount: number;
  currentPage: number;
  itemsPerPage: number;
  totalPages: number;
}

export interface MyProductsResponse {
  items: MyProductListItem[];
  meta: MyProductsMeta;
}

/** Legacy `GET /products/category` response */
export interface CategoryTree {
  parentCategory: { id: number; name: string }[];
  childrenCategory: Record<string, { id: number; name: string }[]>;
}
