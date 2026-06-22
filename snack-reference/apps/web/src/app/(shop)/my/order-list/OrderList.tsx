'use client';

import { useCallback } from 'react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import Toast from '@/components/ui/Toast';
import AsyncListBody from '@/components/ui/AsyncListBody';
import OrderEmptyIllustration from '@/components/order/OrderEmptyIllustration';
import { useSafeListPage } from '@/hooks/usePaginatedListControls';
import { useOrderPaginatedListControls } from '@/hooks/useOrderPaginatedListControls';
import { getMyOrders } from '@/lib/api/order.api';
import PaginationBar from '@/components/ui/PaginationBar';
import { COMPACT_DESKTOP_LIST_SIZES } from '@/styles/listPagination.constants';
import OrderListDesktopTable from './_components/OrderListDesktopTable';
import OrderListMobileCard from './_components/OrderListMobileCard';
import OrderListToolbar from './_components/OrderListToolbar';
import { useMyOrderListMutations } from './hooks/useMyOrderListMutations';
import * as styles from './orderList.css';

export default function OrderList() {
  const { page, setPage, orderBy, setOrderBy, pageSize } =
    useOrderPaginatedListControls(COMPACT_DESKTOP_LIST_SIZES);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['myOrders', page, pageSize, orderBy],
    queryFn: () => getMyOrders({ page, limit: pageSize, orderBy }),
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.meta.totalPages;
  const paginationTotalPages = totalPages ?? 1;
  const safePage = useSafeListPage(page, totalPages, setPage);
  const items = data?.items ?? [];

  const { toast, cancelMut } = useMyOrderListMutations();

  const handleCancel = useCallback(
    (orderId: string, productTitle: string) => {
      if (
        !globalThis.confirm(
          `「${productTitle}」 구매 요청을 취소할까요?\n구매 요청 취소 후에는 복구할 수 없습니다.`,
        )
      ) {
        return;
      }
      cancelMut.mutate(orderId);
    },
    [cancelMut],
  );

  return (
    <div className={styles.page}>
      <OrderListToolbar
        showSort={items.length > 0 || isPending || isError}
        orderBy={orderBy}
        onOrderByChange={setOrderBy}
      />

      <AsyncListBody
        isError={isError}
        error={error}
        isPending={isPending}
        isEmpty={items.length === 0}
        errorClassName={styles.errorText}
        loadingClassName={styles.loadingText}
        empty={
          <OrderEmptyIllustration
            title="구매 요청한 내역이 없어요"
            subtitle={
              <>
                상품 리스트를 둘러보고
                <br />
                관리자에게 요청해보세요!
              </>
            }
            ariaLabel="구매 요청 내역 없음"
            classNames={{
              wrap: styles.emptyWrap,
              artBlock: styles.emptyArtBlock,
              illustration: styles.emptyIllustration,
              title: styles.emptyTitle,
              subtitle: styles.emptySub,
            }}
          />
        }
      >
        <div className={styles.listMain}>
          <div className={styles.tableCard}>
            <OrderListDesktopTable
              items={items}
              isCancelPending={cancelMut.isPending}
              onCancel={handleCancel}
            />
            <div className={styles.cardList}>
              {items.map((item) => (
                <OrderListMobileCard
                  key={item.id}
                  item={item}
                  showDivider
                  isCancelPending={cancelMut.isPending}
                  onCancel={handleCancel}
                />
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

      {toast ? <Toast text={toast.text} variant={toast.variant} isVisible /> : null}
    </div>
  );
}
