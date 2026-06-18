import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import ProductDetailContent from './ProductDetailContent';

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<PageLoadingFallback as="main" />}>
      <ProductDetailContent />
    </Suspense>
  );
}
