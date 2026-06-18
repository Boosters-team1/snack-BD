import Link from 'next/link';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/providers/AuthProvider';
import { deleteBoardPost } from '@/lib/api/board.api';
import type { BoardPostSummary } from '@/types/board.types';
import { formatBoardDate } from '@/lib/utils/formatBoardDate';
import * as actionStyles from './BoardActions.css';
import * as rowStyles from './BoardPostCard.css';
import BoardLikeButton from './BoardLikeButton';

interface Props {
  post?: BoardPostSummary;
  placeholder?: boolean;
}

export default function BoardPostCard({ post, placeholder = false }: Props) {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const deleteMutation = useMutation({
    mutationFn: () => {
      if (!post) throw new Error('Post is required');
      return deleteBoardPost(post.id);
    },
    onSuccess: () => {
      if (!post) return;
      void queryClient.invalidateQueries({ queryKey: ['boardPosts'] });
      void queryClient.invalidateQueries({ queryKey: ['boardPost', post.id] });
    },
  });

  if (placeholder || !post) {
    return <article className={rowStyles.postRowPlaceholder} role="row" aria-hidden />;
  }

  const dateLabel = formatBoardDate(post.publishedAt);
  const canDelete = user?.id === post.authorId;

  return (
    <article className={rowStyles.postRow} role="row">
      <div className={rowStyles.cellNo}>
        <span className={`${rowStyles.metaText} ${rowStyles.cellNoText}`} title={String(post.id)}>
          {post.id}
        </span>
      </div>

      <div className={rowStyles.cellCategory}>
        <span className={rowStyles.cardCategory}>{post.category}</span>
      </div>

      <div className={rowStyles.cellTitle}>
        <Link href={`/board/${String(post.id)}`} className={rowStyles.cellLink}>
          <div className={rowStyles.cardTitleBlock}>
            <div className={rowStyles.cardTitleRow}>
              <span className={rowStyles.cardCategoryMobile}>{post.category}</span>
              <h2 className={rowStyles.cardTitle}>{post.title}</h2>
            </div>
            <p className={rowStyles.cardPreviewMobile}>{post.contentPreview}</p>
            <span className={rowStyles.metaTextMobile}>
              {post.authorName} · {dateLabel}
            </span>
          </div>
        </Link>
      </div>

      <div className={rowStyles.cellPreview}>
        <Link href={`/board/${String(post.id)}`} className={rowStyles.cellLink}>
          <p className={rowStyles.cardPreview}>{post.contentPreview}</p>
        </Link>
      </div>

      <div className={rowStyles.cellAuthor}>
        <span className={rowStyles.metaText}>{post.authorName}</span>
      </div>

      <div className={rowStyles.cellDate}>
        <span className={rowStyles.metaText}>{dateLabel}</span>
      </div>

      <div className={rowStyles.cellActions}>
        {canDelete ? (
          <button
            type="button"
            className={actionStyles.deleteIconBtn}
            aria-label="게시글 삭제"
            disabled={deleteMutation.isPending}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (deleteMutation.isPending) return;
              if (!globalThis.confirm('이 게시글을 삭제할까요?')) return;
              deleteMutation.mutate();
            }}
          >
            <span className={actionStyles.deleteIcon} aria-hidden>
              🗑️
            </span>
          </button>
        ) : null}
        <BoardLikeButton
          postId={post.id}
          likeCount={post.likeCount}
          likedByMe={post.likedByMe}
          canLike={post.canLike}
          size="sm"
        />
        <span
          className={actionStyles.commentStatStatic}
          role="group"
          aria-label={`댓글 ${String(post.commentCount)}개`}
        >
          <span className={actionStyles.commentStatIcon} aria-hidden>
            💬
          </span>
          <span className={actionStyles.commentStatCount}>{post.commentCount}</span>
        </span>
      </div>
    </article>
  );
}
