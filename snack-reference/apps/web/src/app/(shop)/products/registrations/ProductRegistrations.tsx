'use client';

import Link from 'next/link';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import AsyncListBody from '@/components/ui/AsyncListBody';
import { useSafeListPage } from '@/hooks/usePaginatedListControls';
import { useProductPaginatedListControls } from '@/hooks/useProductPaginatedListControls';
import { getMyProducts } from '@/lib/api/product.api';
import PaginationBar from '@/components/ui/PaginationBar';
import { COMPACT_DESKTOP_LIST_SIZES } from '@/styles/listPagination.constants';
import ProductRegistrationsDesktopTable from './_components/ProductRegistrationsDesktopTable';
import ProductRegistrationsMobileCard from './_components/ProductRegistrationsMobileCard';
import ProductRegistrationsToolbar from './_components/ProductRegistrationsToolbar';
import * as styles from './productRegistrations.css';

export default function ProductRegistrations() {
  const { page, setPage, orderBy, setOrderBy, pageSize } =
    useProductPaginatedListControls(COMPACT_DESKTOP_LIST_SIZES);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['myProducts', page, pageSize, orderBy],
    queryFn: () => getMyProducts({ page, limit: pageSize, orderBy }),
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.meta.totalPages;
  const paginationTotalPages = totalPages ?? 1;
  const safePage = useSafeListPage(page, totalPages, setPage);
  const items = data?.items ?? [];

  return (
    <div className={styles.page}>
      <ProductRegistrationsToolbar orderBy={orderBy} onOrderByChange={setOrderBy} />

      <AsyncListBody
        isError={isError}
        error={error}
        isPending={isPending}
        isEmpty={items.length === 0}
        errorClassName={styles.errorText}
        loadingClassName={styles.empty}
        empty={
          <div className={styles.empty}>
            <p>등록한 상품이 없어요.</p>
            <Link href="/products" className={styles.emptyLink}>
              상품 리스트로 이동
            </Link>
          </div>
        }
      >
        <div className={styles.listMain}>
          <div className={styles.tableCard}>
            <ProductRegistrationsDesktopTable items={items} />
            <div className={styles.mobileList}>
              {items.map((item) => (
                <ProductRegistrationsMobileCard key={item.id} item={item} />
              ))}
            </div>
          </div>

          <PaginationBar
            currentPage={safePage}
            totalPages={paginationTotalPages}
            onPageChange={setPage}
            mode="ellipsis"
          />
        </div>
      </AsyncListBody>
    </div>
  );
}
