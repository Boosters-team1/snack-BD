import type {
  AddFavoriteResponse,
  FavoriteListResponse,
  FavoriteListParams,
} from '@/types/favorite.types';
import { cookieFetch } from './fetchClient.api';

export const getFavorites = async (
  params: FavoriteListParams,
): Promise<FavoriteListResponse> => {
  const queryString = new URLSearchParams();
  if (params.cursor) {
    queryString.set('cursor', params.cursor);
  }
  queryString.set('limit', params.limit);
  return cookieFetch<FavoriteListResponse>(`/favorites?${queryString.toString()}`);
};

export const createFavorite = async (productId: number): Promise<AddFavoriteResponse> => {
  return cookieFetch<AddFavoriteResponse>(`/favorites/${String(productId)}`, {
    method: 'POST',
  });
};

export const deleteFavorite = async (productId: number): Promise<void> => {
  await cookieFetch<null>(`/favorites/${String(productId)}`, {
    method: 'DELETE',
  });
};
