import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import ProductRegistrations from './ProductRegistrations';

export default function ProductRegistrationsPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <ProductRegistrations />
    </Suspense>
  );
}
