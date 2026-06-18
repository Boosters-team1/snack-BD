'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { createBoardComment } from '@/lib/api/board.api';
import * as formStyles from './BoardCommentForm.css';

interface Props {
  postId: number;
}

export default function BoardCommentForm({ postId }: Props) {
  const queryClient = useQueryClient();
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: () => createBoardComment(postId, { content: content.trim() }),
    onSuccess: () => {
      setContent('');
      setError(null);
      void queryClient.invalidateQueries({ queryKey: ['boardPost', postId] });
      void queryClient.invalidateQueries({ queryKey: ['boardPosts'] });
    },
    onError: (err) => {
      setError(err instanceof Error ? err.message : '댓글 등록에 실패했습니다.');
    },
  });

  const handleCancel = () => {
    setContent('');
    setError(null);
  };

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = content.trim();
    if (!trimmed) {
      setError('댓글 내용을 입력해 주세요.');
      return;
    }
    mutation.mutate();
  };

  return (
    <form className={formStyles.commentForm} onSubmit={handleSubmit}>
      <textarea
        id={`comment-${String(postId)}`}
        className={formStyles.commentTextarea}
        value={content}
        onChange={(e) => { setContent(e.target.value); }}
        rows={4}
        maxLength={2000}
        placeholder="댓글을 입력하세요"
        disabled={mutation.isPending}
        aria-label="댓글 내용"
      />
      {error ? (
        <p className={formStyles.commentFormError} role="alert">
          {error}
        </p>
      ) : null}
      <div className={formStyles.commentFormActions}>
        <button
          type="button"
          className={formStyles.commentFormBtnCancel}
          disabled={mutation.isPending}
          onClick={handleCancel}
        >
          취소
        </button>
        <button
          type="submit"
          className={formStyles.commentFormBtnSubmit}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? '등록 중…' : '등록'}
        </button>
      </div>
    </form>
  );
}
