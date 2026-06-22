'use client';

import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getFaqItems } from '@/lib/api/faq.api';
import * as styles from './faq.css';

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function FaqPage() {
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<Record<number, boolean>>({});

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['faq'],
    queryFn: getFaqItems,
  });

  const filtered = useMemo(() => {
    const items = data ?? [];
    const t = query.trim().toLowerCase();
    if (!t) return items;
    return items.filter(
      (item) => item.question.toLowerCase().includes(t) || item.answer.toLowerCase().includes(t),
    );
  }, [data, query]);

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>FAQ</h1>
      <p className={styles.subtitleBold}>무엇을 도와드릴까요?</p>
      <p className={styles.subtitleMuted}>스낵 서비스 이용에 대한 자주 묻는 질문입니다.</p>

      <div className={styles.searchWrap}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="검색어를 입력해 보세요"
          value={query}
          onChange={(e) => { setQuery(e.target.value); }}
          aria-label="FAQ 검색"
          autoComplete="off"
        />
      </div>

      <hr className={styles.hr} />

      {isLoading ? <p className={styles.message}>불러오는 중…</p> : null}
      {isError ? (
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : 'FAQ를 불러오지 못했습니다.'}
        </p>
      ) : null}

      {!isLoading && !isError && filtered.length === 0 ? (
        <p className={styles.empty}>검색 결과가 없습니다.</p>
      ) : (
        <ul className={styles.list}>
          {filtered.map((item) => {
            const expanded = openId[item.id];
            return (
              <li key={item.id} className={styles.itemRow}>
                <button
                  type="button"
                  className={styles.toggle}
                  onClick={() => { setOpenId((prev) => ({ ...prev, [item.id]: !prev[item.id] })); }}
                  aria-expanded={expanded}
                >
                  <span className={styles.questionText}>{item.question}</span>
                  <ChevronDown open={expanded} />
                </button>
                {expanded ? <p className={styles.answer}>{item.answer}</p> : null}
                <hr className={styles.itemHr} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
