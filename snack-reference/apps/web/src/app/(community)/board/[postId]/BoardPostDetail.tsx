'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteBoardComment, deleteBoardPost, getBoardPost } from '@/lib/api/board.api';
import { useAuth } from '@/providers/AuthProvider';
import { formatBoardDate } from '@/lib/utils/formatBoardDate';
import BoardMultilineText from '../../_shared/BoardMultilineText';
import BoardCommentForm from '../_components/BoardCommentForm';
import BoardLikeButton from '../_components/BoardLikeButton';
import * as actionStyles from '../_components/BoardActions.css';
import * as rowStyles from '../_components/BoardPostCard.css';
import * as styles from './boardDetail.css';

interface Props {
  postId: string;
}

export default function BoardPostDetail({ postId }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const postIdNum = Number.parseInt(postId, 10);
  const invalidPostId = Number.isNaN(postIdNum);

  const { data: post, isLoading, isError, error } = useQuery({
    queryKey: ['boardPost', postIdNum],
    queryFn: () => getBoardPost(postIdNum),
    enabled: !invalidPostId,
  });

  const deletePostMutation = useMutation({
    mutationFn: () => deleteBoardPost(postIdNum),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['boardPosts'] });
      void queryClient.invalidateQueries({ queryKey: ['boardPost', postIdNum] });
      router.replace('/board');
    },
  });

  const deleteCommentMutation = useMutation({
    mutationFn: ({ commentId }: { commentId: number }) =>
      deleteBoardComment(postIdNum, commentId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['boardPost', postIdNum] });
      void queryClient.invalidateQueries({ queryKey: ['boardPosts'] });
    },
  });

  if (invalidPostId) {
    return (
      <div className={styles.page}>
        <p className={styles.message} role="alert">
          잘못된 게시글 주소입니다.
        </p>
        <Link href="/board" className={styles.back}>
          ← 목록
        </Link>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className={styles.page}>
        <p className={styles.message}>불러오는 중…</p>
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className={styles.page}>
        <Link href="/board" className={styles.back}>
          ← 목록
        </Link>
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : '게시글을 찾을 수 없습니다.'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link href="/board" className={styles.back}>
        ← 목록
      </Link>

      <article className={styles.detailCard}>
        <div className={styles.detailHead}>
          <div className={styles.titleRow}>
            <span className={styles.detailNo} aria-label={`게시글 번호 ${String(post.id)}`}>
              <span className={styles.detailNoLabel}>No</span>
              {post.id}
            </span>
            <span className={rowStyles.cardCategory}>{post.category}</span>
            <h1 className={styles.detailTitle}>{post.title}</h1>
          </div>
          <div className={styles.metaRow}>
            <span className={styles.metaAuthor}>{post.authorName}</span>
            <span className={styles.metaDate}>{formatBoardDate(post.publishedAt)}</span>
            <div className={styles.metaActions}>
              {user?.id === post.authorId ? (
                <button
                  type="button"
                  className={actionStyles.deleteIconBtn}
                  aria-label="게시글 삭제"
                  disabled={deletePostMutation.isPending}
                  onClick={() => {
                    if (deletePostMutation.isPending) return;
                    if (!globalThis.confirm('이 게시글을 삭제할까요?')) return;
                    deletePostMutation.mutate();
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
                aria-label={`댓글 ${String(post.comments.length)}개`}
              >
                <span className={actionStyles.commentStatIcon} aria-hidden>
                  💬
                </span>
                <span className={actionStyles.commentStatCount}>{post.comments.length}</span>
              </span>
            </div>
          </div>
        </div>
        <div className={styles.detailBody}>
          <BoardMultilineText text={post.fullContent} className={styles.body} />
        </div>
      </article>

      <section className={styles.commentsWrap}>
        <p className={styles.commentPrompt}>댓글을 남겨주세요</p>
        <BoardCommentForm postId={postIdNum} />
        {post.comments.length > 0 ? (
          <div className={styles.commentListScroll}>
            <ul className={styles.commentList}>
              {post.comments.map((c) => (
                <li key={c.id} className={styles.commentItem}>
                  <div className={styles.commentHeadRow}>
                    <p className={styles.commentMeta}>
                      {c.authorName} · {formatBoardDate(c.createdAt)}
                    </p>
                    {user?.id === c.authorId ? (
                      <button
                        type="button"
                        className={actionStyles.deleteIconBtn}
                        aria-label="댓글 삭제"
                        disabled={deleteCommentMutation.isPending}
                        onClick={() => {
                          if (deleteCommentMutation.isPending) return;
                          if (!globalThis.confirm('이 댓글을 삭제할까요?')) return;
                          deleteCommentMutation.mutate({ commentId: c.id });
                        }}
                      >
                        <span className={actionStyles.deleteIcon} aria-hidden>
                          🗑️
                        </span>
                      </button>
                    ) : null}
                  </div>
                  <p className={styles.commentBody}>{c.content}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </section>
    </div>
  );
}
