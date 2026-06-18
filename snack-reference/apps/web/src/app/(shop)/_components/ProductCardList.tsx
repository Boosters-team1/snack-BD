'use client';

import ProductCard from '@/app/(shop)/_components/ProductCard';
import type { ProductListItem } from '@/types/product.types';
import * as gridStyles from './ProductCardList.css';

interface ProductLoadMoreFooterProps {
  hasNextPage?: boolean;
  onFetchNextPage?: () => void;
  isFetchingNextPage?: boolean;
}

export function ProductLoadMoreFooter({
  hasNextPage,
  onFetchNextPage,
  isFetchingNextPage,
}: ProductLoadMoreFooterProps) {
  return (
    <div className={gridStyles.loadMoreWrap}>
      {hasNextPage ? (
        <button
          type="button"
          className={gridStyles.loadMoreBtn}
          disabled={isFetchingNextPage}
          onClick={() => {
            onFetchNextPage?.();
          }}
        >
          {isFetchingNextPage ? '불러오는 중...' : '더 보기'}
        </button>
      ) : (
        <div className={gridStyles.loadMoreSpacer} aria-hidden />
      )}
    </div>
  );
}

interface ProductCardListProps {
  products: ProductListItem[];
  getHref: (product: ProductListItem) => string;
  hasNextPage?: boolean;
  onFetchNextPage?: () => void;
  isFetchingNextPage?: boolean;
}

export default function ProductCardList({
  products,
  getHref,
  hasNextPage,
  onFetchNextPage,
  isFetchingNextPage,
}: ProductCardListProps) {
  return (
    <>
      <div className={gridStyles.productGrid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} href={getHref(product)} />
        ))}
      </div>
      <ProductLoadMoreFooter
        hasNextPage={hasNextPage}
        onFetchNextPage={onFetchNextPage}
        isFetchingNextPage={isFetchingNextPage}
      />
    </>
  );
}
