import { Suspense } from 'react';
import { PageLoadingFallback } from '@/components/ui/PageLoadingFallback';
import BoardPostDetail from './BoardPostDetail';

interface Props {
  params: Promise<{ postId: string }>;
}

export default async function BoardPostPage({ params }: Props) {
  const { postId } = await params;
  return (
    <Suspense fallback={<PageLoadingFallback />}>
      <BoardPostDetail postId={postId} />
    </Suspense>
  );
}
