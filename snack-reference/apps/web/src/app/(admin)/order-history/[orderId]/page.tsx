import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import OrderHistoryDetail from './OrderHistoryDetail';

interface PageProps {
  params: Promise<{ orderId: string }>;
}

export default async function OrderHistoryDetailPage({ params }: PageProps) {
  const { orderId } = await params;

  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <OrderHistoryDetail orderId={orderId} />
    </Suspense>
  );
}
