export interface CartProduct {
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
}

export interface CartLine {
  id: number;
  userId: string;
  productId: number;
  quantity: number;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  product: CartProduct;
}

export interface CartItemsResponse {
  cart: CartLine[];
}
