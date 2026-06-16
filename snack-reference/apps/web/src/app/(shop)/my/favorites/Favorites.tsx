'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useMemo } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import ProductCardList from '@/app/(shop)/_components/ProductCardList';
import ProductListPageShell from '@/app/(shop)/_components/ProductListPageShell';
import { useProductGridPageLimit } from '@/hooks/useProductGridPageLimit';
import { getFavorites } from '@/lib/api/favorite.api';
import type { ProductListItem } from '@/types/product.types';
import * as gridStyles from '@/app/(shop)/_components/ProductCardList.css';
import * as styles from './favorites.css';

function buildProductHref(product: ProductListItem): string {
  return `/products/${String(product.id)}?category=${String(product.categoryId)}`;
}

export default function Favorites() {
  const limit = useProductGridPageLimit();

  const { data, isLoading, isError, error, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery({
      queryKey: ['favorites', limit],
      queryFn: ({ pageParam }) =>
        getFavorites({
          cursor: pageParam ? String(pageParam) : undefined,
          limit: String(limit),
        }),
      initialPageParam: undefined as number | undefined,
      getNextPageParam: (lastPage) => {
        if (lastPage.favorites.length === 0) return;
        return lastPage.meta.nextCursor ?? undefined;
      },
      staleTime: 60 * 1000,
    });

  const products = useMemo(
    () => data?.pages.flatMap((page) => page.favorites.map((f) => f.product)) ?? [],
    [data],
  );

  let body: ReactNode;

  if (isLoading) {
    body = <p className={styles.message}>로딩 중...</p>;
  } else if (isError) {
    body = (
      <p className={styles.errorText} role="alert">
        {error instanceof Error ? error.message : '찜 목록을 불러오지 못했습니다.'}
      </p>
    );
  } else if (products.length === 0) {
    body = (
      <div className={styles.listSection}>
        <div className={styles.message}>
          <p>아직 상품을 찜하지 않았습니다.</p>
          <p>원하는 상품을 찜해보세요!</p>
          <Link href="/products" style={{ marginTop: 16, display: 'inline-block', fontWeight: 600 }}>
            상품 보러가기
          </Link>
        </div>
      </div>
    );
  } else {
    body = (
      <div className={styles.listSection}>
        <div className={gridStyles.listBlock}>
          <ProductCardList
            products={products}
            getHref={buildProductHref}
            hasNextPage={hasNextPage}
            onFetchNextPage={() => {
              void fetchNextPage();
            }}
            isFetchingNextPage={isFetchingNextPage}
          />
        </div>
      </div>
    );
  }

  return (
    <ProductListPageShell
      header={
        <header className={styles.pageHeader}>
          <h1 className={styles.title}>나의 찜목록</h1>
          <div className={styles.divider} />
        </header>
      }
    >
      {body}
    </ProductListPageShell>
  );
}
