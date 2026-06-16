'use client';

import type { ReactNode } from 'react';

interface Props {
  isError: boolean;
  error: unknown;
  isPending: boolean;
  isEmpty: boolean;
  errorClassName: string;
  loadingClassName: string;
  empty: ReactNode;
  children: ReactNode;
  errorMessage?: string;
  loadingMessage?: string;
}

export default function AsyncListBody({
  isError,
  error,
  isPending,
  isEmpty,
  errorClassName,
  loadingClassName,
  empty,
  children,
  errorMessage = '목록을 불러오지 못했습니다.',
  loadingMessage = '불러오는 중...',
}: Props) {
  if (isError) {
    return (
      <p className={errorClassName} role="alert">
        {error instanceof Error ? error.message : errorMessage}
      </p>
    );
  }

  if (isPending) {
    return <p className={loadingClassName}>{loadingMessage}</p>;
  }

  if (isEmpty) {
    return empty;
  }

  return children;
}
