import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import OrderManageDetail from '../../[orderId]/OrderManageDetail';

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export default async function OrderManagePaymentDetailPage({ params }: PageProps) {
  const { orderId } = await params;

  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <OrderManageDetail orderId={orderId} mode="payment" />
    </Suspense>
  );
}
