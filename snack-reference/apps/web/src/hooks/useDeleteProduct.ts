import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteProduct } from '@/lib/api/product.api';
import { cartItemsQueryKey } from '@/lib/queryKeys/cart';

export function useDeleteProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProduct,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      await queryClient.invalidateQueries({ queryKey: ['product'] });
      await queryClient.invalidateQueries({ queryKey: cartItemsQueryKey });
    },
  });
}
