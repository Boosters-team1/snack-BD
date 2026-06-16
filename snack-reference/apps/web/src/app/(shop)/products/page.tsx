import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import ProductsPageContent from './_components/ProductsPageContent';

export default function ProductsPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <ProductsPageContent />
    </Suspense>
  );
}
