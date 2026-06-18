import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import OrderManage from '../OrderManage';

export default function OrderManagePaymentPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <OrderManage mode="payment" />
    </Suspense>
  );
}
