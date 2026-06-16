import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProduct } from '@/lib/api/product.api';

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, formData }: { id: number; formData: FormData }) => updateProduct(id, formData),
    onSuccess: async (_data, variables) => {
      await queryClient.invalidateQueries({ queryKey: ['products'] });
      await queryClient.invalidateQueries({ queryKey: ['product', variables.id] });
    },
  });
}
