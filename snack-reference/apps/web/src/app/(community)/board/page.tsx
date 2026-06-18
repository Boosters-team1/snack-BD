import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import BoardList from './BoardList';

export default function BoardPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <BoardList />
    </Suspense>
  );
}
