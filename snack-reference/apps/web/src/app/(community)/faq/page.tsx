import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import FaqPage from './FaqPage';

export default function FaqRoutePage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <FaqPage />
    </Suspense>
  );
}
