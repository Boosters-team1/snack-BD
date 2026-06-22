import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createProduct } from '@/lib/api/product.api';

export function useCreateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['products'] });
      void queryClient.invalidateQueries({ queryKey: ['myProducts'] });
    },
  });
}
