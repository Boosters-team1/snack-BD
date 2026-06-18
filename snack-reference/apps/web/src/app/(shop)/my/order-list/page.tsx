import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import OrderList from './OrderList';

export default function MyOrderListPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <OrderList />
    </Suspense>
  );
}
