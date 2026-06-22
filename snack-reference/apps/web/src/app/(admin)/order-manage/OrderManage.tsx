'use client';

import { useCallback, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import Toast from '@/components/ui/Toast';
import AsyncListBody from '@/components/ui/AsyncListBody';
import { useSafeListPage } from '@/hooks/usePaginatedListControls';
import { useOrderPaginatedListControls } from '@/hooks/useOrderPaginatedListControls';
import { getAdminOrderDetail } from '@/lib/api/adminOrders.api';
import type { PendingOrderDetail, PendingOrderSummary } from '@/types/orderManage.types';
import { getOrderProductSummary, toCheckoutOrderFromUnpaidDetail } from '@/lib/utils/orderDisplay';
import { getDefaultOrderManageDateRange } from '@/lib/utils/dateInput';
import PaginationBar from '@/components/ui/PaginationBar';
import { COMPACT_DESKTOP_LIST_SIZES } from '@/styles/listPagination.constants';
import OrderManageModal, { type OrderManageModalMode } from './_components/OrderManageModal';
import OrderManageBatchBar from './_components/OrderManageBatchBar';
import OrderManageDesktopTable from './_components/OrderManageDesktopTable';
import OrderManageEmptyState from './_components/OrderManageEmptyState';
import OrderManageMobileCard from './_components/OrderManageMobileCard';
import OrderManageToolbar from './_components/OrderManageToolbar';
import CartDeleteConfirmModal from '@/app/(shop)/cart/_components/CartDeleteConfirmModal';
import { useCheckoutStore } from '@/lib/payment/checkoutStore';
import { useOrderManageMutations } from './hooks/useOrderManageMutations';
import { useOrderManageSelection } from './hooks/useOrderManageSelection';
import { ORDER_MANAGE_MODE_CONFIG } from './orderManage.constants';
import type {
  OrderManageItemActionHandlers,
  OrderManageMode,
} from './_components/OrderManageItemActions';
import * as styles from './orderManage.css';

interface Props {
  mode: OrderManageMode;
}

export default function OrderManage({ mode }: Props) {
  const modeConfig = ORDER_MANAGE_MODE_CONFIG[mode];
  const isPayment = mode === 'payment';
  const router = useRouter();
  const setOrder = useCheckoutStore((s) => s.setOrder);
  const setPaymentBatch = useCheckoutStore((s) => s.setPaymentBatch);
  const [dateFrom, setDateFrom] = useState(() => {
    const { from } = getDefaultOrderManageDateRange();
    return from;
  });
  const [dateTo, setDateTo] = useState(() => {
    const { to } = getDefaultOrderManageDateRange();
    return to;
  });
  const [modal, setModal] = useState<{ orderId: string; type: OrderManageModalMode } | null>(
    null,
  );
  const [cancelConfirm, setCancelConfirm] = useState<{
    orderIds: string[];
    title: string;
    message: string;
  } | null>(null);

  const { page, setPage, orderBy, setOrderBy, pageSize } =
    useOrderPaginatedListControls(COMPACT_DESKTOP_LIST_SIZES, [dateFrom, dateTo, mode]);

  const listParams = useMemo(
    () => ({
      page,
      limit: pageSize,
      orderBy,
      from: dateFrom || undefined,
      to: dateTo || undefined,
    }),
    [page, pageSize, orderBy, dateFrom, dateTo],
  );

  const { data, isPending, isError, error } = useQuery({
    queryKey: [modeConfig.listKey, listParams],
    queryFn: () => modeConfig.fetchList(listParams),
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.meta.totalPages;
  const paginationTotalPages = totalPages ?? 1;
  const safePage = useSafeListPage(page, totalPages, setPage);

  const items = useMemo(() => data?.orders ?? [], [data?.orders]);

  const selectionResetKey = `${orderBy}|${String(pageSize)}|${dateFrom}|${dateTo}|${mode}`;
  const {
    selectedIds,
    allSelected,
    selectedTotal,
    toggleSelect,
    toggleSelectAll,
    deselectOne,
    deselectMany,
  } = useOrderManageSelection(items, selectionResetKey);

  const {
    toast,
    showToast,
    statusMut,
    batchMut,
    cancelMut,
    batchCancelMut,
    isCancelPending,
    isPaymentActionPending,
  } = useOrderManageMutations({
    onStatusSuccess: () => {
      setModal(null);
    },
    onBatchPaymentSuccess: (batch) => {
      setPaymentBatch(batch);
      router.push('/checkout');
    },
    onSingleCancelSuccess: (orderId) => {
      setCancelConfirm(null);
      deselectOne(orderId);
    },
    onBatchCancelSuccess: (orderIds) => {
      setCancelConfirm(null);
      deselectMany(orderIds);
    },
  });

  const {
    data: modalDetail,
    isPending: isDetailLoading,
    isError: isDetailError,
    error: detailError,
  } = useQuery({
    queryKey: [modeConfig.detailKey, modal?.orderId],
    queryFn: () => {
      if (!modal?.orderId) throw new Error('Order id is required');
      return getAdminOrderDetail<PendingOrderDetail>(modal.orderId, 'pending');
    },
    enabled: Boolean(modal?.orderId) && !isPayment,
  });

  const openModal = useCallback((item: PendingOrderSummary, type: OrderManageModalMode) => {
    setModal({ orderId: item.id, type });
  }, []);

  const handleCancelApproval = useCallback((item: PendingOrderSummary) => {
    const summary = getOrderProductSummary(item.receipts);
    setCancelConfirm({
      orderIds: [item.id],
      title: '승인 취소',
      message: `「${summary.title}」 구매 요청 승인을 취소할까요?\n승인 취소 후에는 복구할 수 없습니다.`,
    });
  }, []);

  const handleBatchCancelApproval = useCallback(() => {
    if (selectedIds.length === 0) return;
    setCancelConfirm({
      orderIds: [...selectedIds],
      title: '선택 승인 취소',
      message: `선택한 ${String(selectedIds.length)}건의 승인을 취소할까요?\n승인 취소 후에는 복구할 수 없습니다.`,
    });
  }, [selectedIds]);

  const handleCancelConfirm = () => {
    if (!cancelConfirm) return;
    if (cancelConfirm.orderIds.length === 1) {
      cancelMut.mutate(cancelConfirm.orderIds[0]);
      return;
    }
    batchCancelMut.mutate(cancelConfirm.orderIds);
  };

  const goToCheckout = useCallback(
    async (orderId: string) => {
      try {
        const detail = await getAdminOrderDetail<PendingOrderDetail>(orderId, 'unpaid');
        setOrder(toCheckoutOrderFromUnpaidDetail(detail), detail.adminMessage);
        router.push('/checkout');
      } catch (error_) {
        showToast(
          error_ instanceof Error ? error_.message : '주문 정보를 불러오지 못했습니다.',
          'error',
        );
      }
    },
    [router, setOrder, showToast],
  );

  const getItemActionProps = useCallback(
    (item: PendingOrderSummary): OrderManageItemActionHandlers => ({
      mode,
      isStatusPending: statusMut.isPending,
      isPaymentActionPending,
      onReject: () => {
        openModal(item, 'reject');
      },
      onApprove: () => {
        openModal(item, 'approve');
      },
      onCancelApproval: () => {
        handleCancelApproval(item);
      },
      onPay: () => {
        void goToCheckout(item.id);
      },
    }),
    [
      mode,
      statusMut.isPending,
      isPaymentActionPending,
      openModal,
      handleCancelApproval,
      goToCheckout,
    ],
  );

  return (
    <div className={styles.page}>
      <OrderManageToolbar
        pageTitle={modeConfig.pageTitle}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDateFromChange={setDateFrom}
        onDateToChange={setDateTo}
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
          <OrderManageEmptyState
            title={modeConfig.emptyTitle}
            subtitle={modeConfig.emptySub}
          />
        }
      >
        <div className={styles.listMain}>
          <div className={styles.tableCard}>
            <OrderManageDesktopTable
              detailBase={modeConfig.detailBase}
              items={items}
              showSelection={isPayment}
              selectedIds={selectedIds}
              allSelected={allSelected}
              onToggleSelect={toggleSelect}
              onToggleSelectAll={toggleSelectAll}
              getItemActionProps={getItemActionProps}
            />

            <div className={styles.cardList}>
              {items.map((item) => (
                <OrderManageMobileCard
                  key={item.id}
                  item={item}
                  detailBase={modeConfig.detailBase}
                  showDivider
                  showSelection={isPayment}
                  isSelected={selectedIds.includes(item.id)}
                  onToggleSelect={toggleSelect}
                  itemActionProps={getItemActionProps(item)}
                />
              ))}
            </div>
          </div>

          {isPayment ? (
            <OrderManageBatchBar
              selectedCount={selectedIds.length}
              selectedTotal={selectedTotal}
              isActionPending={isPaymentActionPending}
              onBatchCancel={handleBatchCancelApproval}
              onBatchPay={() => {
                batchMut.mutate(selectedIds);
              }}
            />
          ) : null}

          <PaginationBar
            currentPage={safePage}
            totalPages={paginationTotalPages}
            onPageChange={setPage}
            mode="ellipsis"
          />
        </div>
      </AsyncListBody>

      {isPayment ? null : (
        <OrderManageModal
          open={Boolean(modal)}
          type={modal?.type ?? 'approve'}
          order={modalDetail ?? null}
          isLoading={Boolean(modal) && isDetailLoading}
          loadError={
            isDetailError
              ? detailError instanceof Error
                ? detailError.message
                : '주문 정보를 불러오지 못했습니다.'
              : null
          }
          isSubmitting={statusMut.isPending}
          onClose={() => {
            setModal(null);
          }}
          onConfirm={(adminMessage) => {
            if (!modal) return;

            if (modal.type === 'reject') {
              statusMut.mutate({
                orderId: modal.orderId,
                status: 'REJECTED',
                adminMessage: adminMessage.trim() || undefined,
              });
              return;
            }

            if (!modalDetail) return;

            const orderTotal = modalDetail.productsPriceTotal + modalDetail.deliveryFee;
            const remaining =
              modalDetail.budget.currentMonthBudget -
              modalDetail.budget.currentMonthExpense -
              orderTotal;

            if (remaining < 0) {
              showToast('예산 금액이 부족합니다', 'error');
              return;
            }

            statusMut.mutate({
              orderId: modal.orderId,
              status: 'APPROVED',
              adminMessage: adminMessage.trim() || undefined,
            });
          }}
        />
      )}

      <CartDeleteConfirmModal
        open={cancelConfirm !== null}
        title={cancelConfirm?.title ?? ''}
        message={cancelConfirm?.message ?? ''}
        confirmLabel="승인 취소"
        confirmLoadingLabel="취소 중…"
        isSubmitting={isCancelPending}
        onClose={() => {
          if (!isCancelPending) setCancelConfirm(null);
        }}
        onConfirm={handleCancelConfirm}
      />

      {toast ? <Toast text={toast.text} variant={toast.variant} isVisible /> : null}
    </div>
  );
}
