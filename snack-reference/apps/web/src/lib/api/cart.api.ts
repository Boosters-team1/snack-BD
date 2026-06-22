import type { CartItemsResponse } from '@/types/cart.types';
import { cookieFetch } from './fetchClient.api';

export interface CartItemMutationResult {
  id: number;
  userId: string;
  productId: number;
  quantity: number;
  deletedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export const getCartItems = (): Promise<CartItemsResponse> => {
  return cookieFetch<CartItemsResponse>('/cart');
};

export const addToCart = (productId: number, quantity: number): Promise<CartItemMutationResult> => {
  return cookieFetch<CartItemMutationResult>('/cart', {
    method: 'POST',
    body: JSON.stringify({ productId, quantity }),
  });
};

export const deleteSelectedItems = (itemIds: number[]): Promise<null> => {
  return cookieFetch<null>('/cart', {
    method: 'DELETE',
    body: JSON.stringify({ itemIds }),
  });
};

export const deleteCartItem = (cartItemId: number): Promise<null> => {
  return cookieFetch<null>(`/cart/${String(cartItemId)}`, {
    method: 'DELETE',
  });
};

export const updateItemQuantity = (cartItemId: number, quantity: number): Promise<null> => {
  return cookieFetch<null>(`/cart/${String(cartItemId)}/quantity`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
};
