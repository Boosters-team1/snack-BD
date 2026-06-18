'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toggleBoardPostLike } from '@/lib/api/board.api';
import * as actionStyles from './BoardActions.css';

interface Props {
  postId: number;
  likeCount: number;
  likedByMe: boolean;
  canLike: boolean;
  size?: 'sm' | 'md';
}

export default function BoardLikeButton({
  postId,
  likeCount,
  likedByMe,
  canLike,
  size = 'md',
}: Props) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => toggleBoardPostLike(postId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['boardPosts'] });
      void queryClient.invalidateQueries({ queryKey: ['boardPost', postId] });
    },
  });

  const disabled = !canLike || mutation.isPending;

  return (
    <button
      type="button"
      className={`${actionStyles.likeBtn} ${size === 'sm' ? actionStyles.likeBtnSm : ''} ${likedByMe ? actionStyles.likeBtnActive : ''}`}
      disabled={disabled}
      aria-pressed={likedByMe}
      aria-label={
        likedByMe
          ? `엄지척 취소, ${String(likeCount)}개`
          : `엄지척, ${String(likeCount)}개`
      }
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (disabled) return;
        mutation.mutate();
      }}
    >
      <span className={actionStyles.likeIcon} aria-hidden>
        👍
      </span>
      <span className={actionStyles.likeCount}>{likeCount}</span>
    </button>
  );
}
