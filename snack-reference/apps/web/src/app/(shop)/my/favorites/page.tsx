import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import Favorites from './Favorites';

export default function MyFavoritesPage() {
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <Favorites />
    </Suspense>
  );
}
