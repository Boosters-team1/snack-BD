'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import AppButton from '@/components/ui/AppButton';
import { createBoardPost } from '@/lib/api/board.api';
import { BOARD_CATEGORIES, type BoardCategory } from '../boardCategories';
import * as styles from './boardNew.css';

export default function BoardNew() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [category, setCategory] = useState<BoardCategory>(BOARD_CATEGORIES[0]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    setError(null);
    if (title.trim().length < 2) {
      setError('제목은 2자 이상 입력해 주세요.');
      return;
    }
    if (content.trim().length < 10) {
      setError('본문은 10자 이상 입력해 주세요.');
      return;
    }
    setSubmitting(true);
    try {
      const created = await createBoardPost({
        category,
        title: title.trim(),
        content: content.replaceAll('\r\n', '\n').trim(),
      });
      await queryClient.invalidateQueries({ queryKey: ['boardPosts'] });
      router.push(`/board/${String(created.id)}`);
    } catch (error_) {
      setError(error_ instanceof Error ? error_.message : '게시글 등록에 실패했습니다.');
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.page}>
      <Link href="/board" className={styles.back}>
        ← 목록
      </Link>
      <h1 className={styles.title}>게시글 작성</h1>
      <p className={styles.lead}>간식·구매 요청과 관련된 이야기를 공유해 주세요.</p>

      <form className={styles.form} onSubmit={(e) => void handleSubmit(e)}>
        <label className={styles.label}>
          분류
          <select
            className={styles.select}
            value={category}
            onChange={(e) => { setCategory(e.target.value as BoardCategory); }}
          >
            {BOARD_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.label}>
          제목
          <input
            className={styles.input}
            value={title}
            onChange={(e) => { setTitle(e.target.value); }}
            maxLength={120}
            placeholder="제목을 입력하세요"
            required
          />
        </label>

        <label className={styles.label}>
          본문
          <textarea
            className={styles.textarea}
            value={content}
            onChange={(e) => { setContent(e.target.value); }}
            rows={12}
            maxLength={8000}
            placeholder="내용을 입력하세요 (10자 이상)"
            required
          />
        </label>

        {error ? (
          <p className={styles.errorText} role="alert">
            {error}
          </p>
        ) : null}

        <div className={styles.actions}>
          <AppButton
            label={submitting ? '등록 중…' : '등록하기'}
            nativeType="submit"
            disabled={submitting}
            variant="primary"
          />
          <Link href="/board" className={styles.cancelLink}>
            취소
          </Link>
        </div>
      </form>
    </div>
  );
}
