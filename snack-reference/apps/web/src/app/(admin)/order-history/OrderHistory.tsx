'use client';

import Link from 'next/link';
import AppButton from '@/components/ui/AppButton';
import AsyncListBody from '@/components/ui/AsyncListBody';
import OrderListSortSelect from '@/components/ui/OrderListSortSelect';
import { useSafeListPage } from '@/hooks/usePaginatedListControls';
import { useOrderPaginatedListControls } from '@/hooks/useOrderPaginatedListControls';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getAdminOrders } from '@/lib/api/adminOrders.api';
import { getBudgetSummary } from '@/lib/api/orderHistory.api';
import type { ApprovedOrderListResponse } from '@/types/orderHistory.types';
import PaginationBar from '@/components/ui/PaginationBar';
import { COMPACT_DESKTOP_LIST_SIZES } from '@/styles/listPagination.constants';
import OrderHistoryBudgetCards from './_components/OrderHistoryBudgetCards';
import OrderHistoryCardItem from './_components/OrderHistoryCardItem';
import OrderHistoryTable from './_components/OrderHistoryTable';
import * as pageStyles from './styles/orderHistoryPage.css';
import * as tableStyles from './styles/orderHistoryTable.css';

export default function OrderHistory() {
  const { page, setPage, orderBy, setOrderBy, pageSize } =
    useOrderPaginatedListControls(COMPACT_DESKTOP_LIST_SIZES);

  const { data: budget, isPending: isBudgetPending } = useQuery({
    queryKey: ['budgetSummary'],
    queryFn: getBudgetSummary,
  });

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['approvedOrders', page, pageSize, orderBy],
    queryFn: () =>
      getAdminOrders<ApprovedOrderListResponse>({
        status: 'approved',
        page,
        limit: pageSize,
        orderBy,
      }),
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.meta.totalPages;
  const paginationTotalPages = totalPages ?? 1;
  const items = data?.orders ?? [];
  const safePage = useSafeListPage(page, totalPages, setPage);

  const showSort = items.length > 0 || isPending || isError;

  return (
    <div className={pageStyles.page}>
      <div className={pageStyles.toolbar}>
        <h1 className={pageStyles.pageTitle}>구매 내역 확인</h1>
        {showSort ? (
          <OrderListSortSelect
            className={pageStyles.sortSelect}
            value={orderBy}
            onChange={setOrderBy}
          />
        ) : null}
      </div>

      {!isBudgetPending && budget ? <OrderHistoryBudgetCards budget={budget} /> : null}

      <AsyncListBody
        isError={isError}
        error={error}
        isPending={isPending}
        isEmpty={items.length === 0}
        errorClassName={tableStyles.errorText}
        loadingClassName={tableStyles.loadingText}
        empty={
          <section className={tableStyles.emptyWrap} role="status" aria-label="구매 내역 없음">
            <h2 className={tableStyles.emptyTitle}>구매 내역이 없어요</h2>
            <p className={tableStyles.emptySub}>아직 승인완료 후 결제된 구매 내역이 없습니다.</p>
            <Link href="/products" className={tableStyles.emptyCta}>
              <AppButton label="상품 보러가기" variant="primary" />
            </Link>
          </section>
        }
      >
        <div className={tableStyles.listMain}>
          <div className={tableStyles.tableCard}>
            <OrderHistoryTable items={items} />
            <div className={tableStyles.mobileList}>
              {items.map((item) => (
                <OrderHistoryCardItem key={item.id} item={item} />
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
