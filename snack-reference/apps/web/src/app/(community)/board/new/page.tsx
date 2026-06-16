import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import BoardNew from './BoardNew';

export default function BoardNewPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <BoardNew />
    </Suspense>
  );
}
