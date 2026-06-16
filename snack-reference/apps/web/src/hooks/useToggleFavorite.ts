import { type InfiniteData, useMutation, useQueryClient } from '@tanstack/react-query';
import { createFavorite, deleteFavorite } from '@/lib/api/favorite.api';
import type { ProductListItem } from '@/types/product.types';

interface ProductsPageData { items: ProductListItem[]; nextCursor: number | null }

export const useToggleFavorite = (
  productId: number,
  {
    onMutate,
    onError,
  }: {
    onMutate?: () => void;
    onError?: () => void;
  } = {},
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (isFavoriteNow: boolean) => {
      await (isFavoriteNow ? deleteFavorite(productId) : createFavorite(productId));
    },
    onMutate: async (isFavoriteNow) => {
      onMutate?.();

      await queryClient.cancelQueries({ queryKey: ['product', productId] });

      const prevProduct = queryClient.getQueryData<ProductListItem>(['product', productId]);
      if (prevProduct) {
        queryClient.setQueryData<ProductListItem>(['product', productId], {
          ...prevProduct,
          isFavorite: !isFavoriteNow,
        });
      }

      const prevProducts = queryClient.getQueriesData<InfiniteData<ProductsPageData>>({
        queryKey: ['products'],
      });

      queryClient.setQueriesData<InfiniteData<ProductsPageData>>({ queryKey: ['products'] }, (old) => {
        if (!old) return old;
        return {
          ...old,
          pages: old.pages.map((page) => ({
            ...page,
            items: page.items.map((item) =>
              item.id === productId ? { ...item, isFavorite: !isFavoriteNow } : item,
            ),
          })),
        };
      });

      return { prevProduct, prevProducts };
    },
    onError: (_err, _variables, context) => {
      onError?.();
      if (context?.prevProduct) {
        queryClient.setQueryData(['product', productId], context.prevProduct);
      }
      if (context?.prevProducts) {
        for (const [key, data] of context.prevProducts) {
          queryClient.setQueryData(key, data);
        }
      }
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: ['product', productId] });
      void queryClient.invalidateQueries({ queryKey: ['favorites'] });
      void queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};
