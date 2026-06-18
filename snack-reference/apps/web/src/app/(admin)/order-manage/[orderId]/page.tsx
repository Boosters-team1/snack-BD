import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import OrderManageDetail from './OrderManageDetail';

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export default async function OrderManageDetailPage({ params }: PageProps) {
  const { orderId } = await params;

  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <OrderManageDetail orderId={orderId} />
    </Suspense>
  );
}
