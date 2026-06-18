import type {
  CategoryTree,
  MyProductOrderBy,
  MyProductsResponse,
  ProductListItem,
} from '@/types/product.types';
import { cookieFetch } from './fetchClient.api';

interface ProductsListResponse {
  items: ProductListItem[];
  nextCursor?: number | null;
}

export const getCategoryTree = (): Promise<CategoryTree> => {
  return cookieFetch<CategoryTree>('/products/category');
};

export const getProducts = async (params?: {
  category?: number;
  sort?: 'latest' | 'popular' | 'low' | 'high';
  cursor?: number;
  limit?: number;
}): Promise<ProductsListResponse> => {
  const searchParams = new URLSearchParams();

  if (params?.category) searchParams.append('category', params.category.toString());
  if (params?.sort) searchParams.append('sort', params.sort);
  if (params?.cursor) searchParams.append('cursor', params.cursor.toString());
  if (params?.limit) searchParams.append('limit', params.limit.toString());

  const queryString = searchParams.toString();
  const url = queryString ? `/products?${queryString}` : '/products';

  return cookieFetch<ProductsListResponse>(url);
};

export const getProduct = async (id: number): Promise<ProductListItem> => {
  return cookieFetch<ProductListItem>(`/products/${String(id)}`);
};

export type CreateProductResponse = Pick<
  ProductListItem,
  'id' | 'name' | 'price' | 'imageUrl' | 'linkUrl' | 'categoryId' | 'creatorId' | 'createdAt' | 'updatedAt'
>;

export const createProduct = async (formData: FormData): Promise<CreateProductResponse> => {
  return cookieFetch<CreateProductResponse>('/products', {
    method: 'POST',
    body: formData,
  });
};

export const updateProduct = async (
  id: number,
  formData: FormData,
): Promise<CreateProductResponse> => {
  return cookieFetch<CreateProductResponse>(`/products/${String(id)}`, {
    method: 'PATCH',
    body: formData,
  });
};

export const deleteProduct = async (id: number): Promise<void> => {
  await cookieFetch<null>(`/products/${String(id)}`, {
    method: 'DELETE',
  });
};

export const getMyProducts = async (params: {
  page: number;
  limit: number;
  orderBy: MyProductOrderBy;
}): Promise<MyProductsResponse> => {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
    orderBy: params.orderBy,
  });
  return cookieFetch<MyProductsResponse>(`/products/mine?${searchParams.toString()}`);
};
