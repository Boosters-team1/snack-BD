import type { ProductListItem } from '@/types/product.types';

export interface FavoriteListResponse {
  favorites: {
    id: number;
    product: ProductListItem;
  }[];
  meta: {
    totalCount: number;
    itemsPerPage: number;
    totalPages: number;
    nextCursor?: number;
  };
}

export interface AddFavoriteResponse {
  id: number;
  userId: string;
  productId: number;
}

export interface FavoriteListParams {
  cursor?: string;
  limit: string;
}
