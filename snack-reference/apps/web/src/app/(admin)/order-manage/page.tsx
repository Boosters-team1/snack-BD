import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import OrderManage from './OrderManage';

export default function OrderManagePage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <OrderManage mode="pending" />
    </Suspense>
  );
}
