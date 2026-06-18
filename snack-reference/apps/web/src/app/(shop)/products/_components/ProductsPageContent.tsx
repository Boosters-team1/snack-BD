'use client';

import { useSearchParams } from 'next/navigation';
import type { ReadonlyURLSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useProductGridPageLimit } from '@/hooks/useProductGridPageLimit';
import { useQuery } from '@tanstack/react-query';
import { useProducts } from '@/hooks/useProductsInfinite';
import { getCategoryTree } from '@/lib/api/product.api';
import ProductCardList, { ProductLoadMoreFooter } from '@/app/(shop)/_components/ProductCardList';
import ProductListPageShell from '@/app/(shop)/_components/ProductListPageShell';
import * as gridStyles from '@/app/(shop)/_components/ProductCardList.css';
import type { ProductListItem } from '@/types/product.types';
import ProductCategoryNav from './ProductCategoryNav';
import ProductRegistrationModal from './ProductRegistrationModal';
import { parseCategoryIdFromSearchParams } from './categorySelection';
import * as styles from './productsPage.css';

const SORT_OPTIONS = [
  { label: '최신순', value: 'latest' as const },
  { label: '판매순', value: 'popular' as const },
  { label: '낮은 가격순', value: 'low' as const },
  { label: '높은 가격순', value: 'high' as const },
];

export type ProductSort = (typeof SORT_OPTIONS)[number]['value'];

function buildProductHref(product: ProductListItem, searchParams: ReadonlyURLSearchParams): string {
  const categoryParam = searchParams.get('category') ?? String(product.categoryId);
  const categoryQuery = searchParams.toString();
  return categoryQuery.length > 0
    ? `/products/${String(product.id)}?${categoryQuery}`
    : `/products/${String(product.id)}?category=${encodeURIComponent(categoryParam)}`;
}

function ProductsRegisterFab({ onRegisterClick }: { onRegisterClick?: () => void }) {
  if (!onRegisterClick) return null;

  return (
    <button
      type="button"
      className={gridStyles.registerFabAnchored}
      onClick={onRegisterClick}
      aria-label="상품 등록"
    >
      + 상품 등록
    </button>
  );
}

function ProductsListFooter({ onRegisterClick }: { onRegisterClick?: () => void }) {
  return (
    <>
      <ProductsRegisterFab onRegisterClick={onRegisterClick} />
      <ProductLoadMoreFooter />
    </>
  );
}

interface ProductsListBodyProps {
  category: number | undefined;
  sort: ProductSort;
  limit: number;
  searchParams: ReadonlyURLSearchParams;
  onRegisterClick?: () => void;
}

function ProductsListBody({
  category,
  sort,
  limit,
  searchParams,
  onRegisterClick,
}: ProductsListBodyProps) {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } =
    useProducts({
      category,
      sort,
      limit,
    });

  const allProducts = useMemo(() => data?.pages.flatMap((page) => page.items) ?? [], [data]);

  if (isLoading) {
    return (
      <div className={gridStyles.listBlock}>
        <p className={styles.message}>로딩 중...</p>
        <ProductsListFooter onRegisterClick={onRegisterClick} />
      </div>
    );
  }
  if (isError) {
    return (
      <div className={gridStyles.listBlock}>
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : '목록을 불러오지 못했습니다.'}
        </p>
        <ProductsListFooter onRegisterClick={onRegisterClick} />
      </div>
    );
  }
  if (allProducts.length === 0) {
    return (
      <div className={gridStyles.listBlock}>
        <p className={styles.message}>등록된 상품이 없습니다.</p>
        <ProductsListFooter onRegisterClick={onRegisterClick} />
      </div>
    );
  }

  return (
    <div className={gridStyles.listBlock}>
      <ProductsRegisterFab onRegisterClick={onRegisterClick} />
      <ProductCardList
        products={allProducts}
        getHref={(product) => buildProductHref(product, searchParams)}
        hasNextPage={hasNextPage}
        onFetchNextPage={() => {
          void fetchNextPage();
        }}
        isFetchingNextPage={isFetchingNextPage}
      />
    </div>
  );
}

export default function ProductsPageContent() {
  const searchParams = useSearchParams();
  const [sort, setSort] = useState<ProductSort>('latest');
  const [registerOpen, setRegisterOpen] = useState(false);

  const category = useMemo(() => parseCategoryIdFromSearchParams(searchParams), [searchParams]);

  const limit = useProductGridPageLimit();

  const { data: tree } = useQuery({
    queryKey: ['categoryTree'],
    queryFn: getCategoryTree,
    staleTime: 5 * 60 * 1000,
  });

  const listMountKey = `${String(category ?? 'all')}-${sort}-${String(limit)}`;

  return (
    <>
      <ProductListPageShell
        header={
          <>
            {tree ? <ProductCategoryNav tree={tree} selectedCategoryId={category} /> : null}
            <div className={styles.toolbar}>
              <label
                htmlFor="product-sort"
                style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}
              >
                정렬
              </label>
              <select
                id="product-sort"
                className={styles.sortSelect}
                value={sort}
                onChange={(e) => {
                  const v = e.target.value as ProductSort;
                  if (SORT_OPTIONS.some((o) => o.value === v)) setSort(v);
                }}
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          </>
        }
      >
        <ProductsListBody
          key={listMountKey}
          category={category}
          sort={sort}
          limit={limit}
          searchParams={searchParams}
          onRegisterClick={tree ? () => { setRegisterOpen(true); } : undefined}
        />
      </ProductListPageShell>

      {tree ? (
        <ProductRegistrationModal
          open={registerOpen}
          onClose={() => {
            setRegisterOpen(false);
          }}
          tree={tree}
        />
      ) : null}
    </>
  );
}
