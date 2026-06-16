'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Toast from '@/components/ui/Toast';
import PaginationBar from '@/components/ui/PaginationBar';
import { navCart } from '@/components/ui/paginationBar.css';
import { useMatchMedia } from '@/hooks/useMatchMedia';
import { matchMediaQuery } from '@/styles/breakpoints';
import { useAuth } from '@/providers/AuthProvider';
import { getCartItems } from '@/lib/api/cart.api';
import { cartItemsQueryKey } from '@/lib/queryKeys/cart';
import { getBudgetSummary } from '@/lib/api/orderHistory.api';
import type { CartLine } from '@/types/cart.types';
import CartPurchaseRequestModal from './_components/CartPurchaseRequestModal';
import CartDeleteConfirmModal from './_components/CartDeleteConfirmModal';
import CartBottomBar from './_components/CartBottomBar';
import CartSidebar from './_components/CartSidebar';
import { CartTableItemRows } from './_components/CartTableItemRows';
import { useCartMutations } from './hooks/useCartMutations';
import { useCartSelection } from './hooks/useCartSelection';
import * as styles from './cartPage.css';

const DELIVERY_FEE = 3000;
const DESKTOP_PAGE_SIZE = 4;
const MOBILE_PAGE_SIZE = 2;

export default function CartPage() {
  const { user } = useAuth();
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);
  const [purchaseModalCartItemIds, setPurchaseModalCartItemIds] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    ids: number[];
    title: string;
    message: string;
  } | null>(null);
  const isDesktop = useMatchMedia(matchMediaQuery.desktop);

  const pageSize = isDesktop ? DESKTOP_PAGE_SIZE : MOBILE_PAGE_SIZE;
  const isAdmin = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';
  const showRemainingBudget = isAdmin;

  const { data: budgetSummary, isPending: isBudgetSummaryPending } = useQuery({
    queryKey: ['budgetSummary'],
    queryFn: getBudgetSummary,
    enabled: Boolean(showRemainingBudget && user),
  });

  const remainingBudgetAmount = useMemo(() => {
    if (!budgetSummary) return 0;
    return Math.max(0, budgetSummary.currentMonthBudget - budgetSummary.currentMonthExpense);
  }, [budgetSummary]);

  const { data, isPending, isError, error } = useQuery({
    queryKey: cartItemsQueryKey,
    queryFn: getCartItems,
  });

  const cart = useMemo(() => data?.cart ?? [], [data]);

  const { checkedIds, allChecked, selectedProductTotal, setAllChecked, toggleItemChecked } =
    useCartSelection(cart, isPending);

  const { toast, showToast, qtyMut, delOneMut, delSelMut, purchaseMut } = useCartMutations({
    isAdmin,
    userRole: user?.role,
    onDeleteConfirmDismiss: () => {
      setDeleteConfirm(null);
    },
    onPurchaseSuccess: () => {
      setPurchaseModalOpen(false);
    },
  });

  const totalPages = Math.max(1, Math.ceil(cart.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const [prevPageSize, setPrevPageSize] = useState(pageSize);
  if (prevPageSize !== pageSize) {
    setPrevPageSize(pageSize);
    setPage(1);
  }

  if (page > totalPages) {
    setPage(totalPages);
  }

  const visibleCart = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return cart.slice(start, start + pageSize);
  }, [cart, safePage, pageSize]);

  const orderTotal = selectedProductTotal + (checkedIds.length > 0 ? DELIVERY_FEE : 0);

  const modalPurchaseLines = useMemo(
    () => cart.filter((item) => purchaseModalCartItemIds.includes(item.id)),
    [cart, purchaseModalCartItemIds],
  );

  const handlePurchase = () => {
    if (checkedIds.length === 0) {
      showToast('1개 이상의 상품을 선택하세요.');
      return;
    }
    setPurchaseModalCartItemIds([...checkedIds]);
    setPurchaseModalOpen(true);
  };

  const handlePurchaseModalSubmit = (requestMessage: string) => {
    purchaseMut.mutate({
      cartItemIds: [...purchaseModalCartItemIds],
      requestMessage: requestMessage.trim() || undefined,
      isInstant: false,
    });
  };

  const handleInstantRequest = (itemId: number) => {
    if (user?.role === 'USER') {
      setPurchaseModalCartItemIds([itemId]);
      setPurchaseModalOpen(true);
      return;
    }
    purchaseMut.mutate({ cartItemIds: [itemId], isInstant: true });
  };

  const openDeleteAllConfirm = () => {
    if (cart.length === 0) return;
    setDeleteConfirm({
      ids: cart.map((i) => i.id),
      title: '전체 상품 삭제',
      message: '장바구니의 모든 상품을 삭제할까요?',
    });
  };

  const openDeleteSelectedConfirm = () => {
    if (checkedIds.length === 0) return;
    setDeleteConfirm({
      ids: [...checkedIds],
      title: '선택 상품 삭제',
      message: `선택한 ${String(checkedIds.length)}개 상품을 장바구니에서 삭제할까요?`,
    });
  };

  const handleDeleteConfirm = () => {
    if (!deleteConfirm) return;
    delSelMut.mutate(deleteConfirm.ids, {
      onError: (err) => {
        showToast(err instanceof Error ? err.message : '삭제에 실패했습니다.', 'error');
      },
    });
  };

  const renderCartRow = (item: CartLine, index: number) => {
    const lineTotal = item.product.price * item.quantity;
    const isLast = index === visibleCart.length - 1;
    return (
      <CartTableItemRows
        key={item.id}
        item={item}
        lineTotal={lineTotal}
        isLast={isLast}
        isChecked={checkedIds.includes(item.id)}
        onToggleChecked={(checked) => {
          toggleItemChecked(item.id, checked);
        }}
        userRole={user?.role}
        deliveryFee={DELIVERY_FEE}
        onInstantRequest={() => {
          handleInstantRequest(item.id);
        }}
        onDeleteLine={() => {
          delOneMut.mutate(item.id, {
            onError: (err) => {
              showToast(err instanceof Error ? err.message : '삭제에 실패했습니다.', 'error');
            },
          });
        }}
        onQuantityChange={(q) => {
          qtyMut.mutate(
            { id: item.id, quantity: q },
            {
              onError: (err) => {
                showToast(err instanceof Error ? err.message : '수량 변경에 실패했습니다.', 'error');
              },
            },
          );
        }}
        qtyDisabled={qtyMut.isPending}
        deleteDisabled={delOneMut.isPending}
        purchaseDisabled={purchaseMut.isPending}
      />
    );
  };

  if (isError) {
    return (
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>장바구니</h1>
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : '장바구니를 불러오지 못했습니다.'}
        </p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>장바구니</h1>

      {isPending ? (
        <p className={styles.empty}>불러오는 중...</p>
      ) : cart.length === 0 ? (
        <div className={styles.empty}>
          <p>장바구니가 비어 있어요.</p>
          <Link href="/products" className={styles.emptyLink}>
            상품 보러 가기
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.mainCol}>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <colgroup>
                  <col className={styles.colCheck} />
                  <col className={styles.colProduct} />
                  <col className={styles.colQty} />
                  <col className={styles.colOrder} />
                  <col className={styles.colDelivery} />
                </colgroup>
                <thead className={styles.cartThead}>
                  <tr>
                    <th className={styles.headCheckboxCell}>
                      <input
                        type="checkbox"
                        className={styles.rowCheckbox}
                        checked={allChecked}
                        onChange={(e) => {
                          setAllChecked(e.target.checked);
                        }}
                        aria-label="전체 선택"
                      />
                    </th>
                    <th className={styles.th}>상품정보</th>
                    <th className={styles.thCenter}>수량</th>
                    <th className={styles.thOrder}>주문 금액</th>
                    <th className={styles.thDelivery}>배송 정보</th>
                  </tr>
                </thead>
                <tbody className={styles.tableBody}>
                  {visibleCart.map((item, index) => renderCartRow(item, index))}
                </tbody>
              </table>
            </div>

            <PaginationBar
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setPage}
              className={navCart}
              mode="all"
              ariaLabel="장바구니 페이지"
            />

            <CartBottomBar
              cartCount={cart.length}
              checkedCount={checkedIds.length}
              isDeletePending={delSelMut.isPending}
              onDeleteAll={openDeleteAllConfirm}
              onDeleteSelected={openDeleteSelectedConfirm}
            />
          </div>

          <CartSidebar
            checkedCount={checkedIds.length}
            selectedProductTotal={selectedProductTotal}
            deliveryFee={DELIVERY_FEE}
            orderTotal={orderTotal}
            showRemainingBudget={showRemainingBudget}
            isBudgetSummaryPending={isBudgetSummaryPending}
            remainingBudgetAmount={remainingBudgetAmount}
            isPurchasePending={purchaseMut.isPending}
            purchaseLabel={user?.role === 'USER' ? '구매 요청' : '구매하기'}
            onPurchase={handlePurchase}
          />
        </div>
      )}

      <CartDeleteConfirmModal
        open={deleteConfirm !== null}
        title={deleteConfirm?.title ?? ''}
        message={deleteConfirm?.message ?? ''}
        isSubmitting={delSelMut.isPending}
        onClose={() => {
          if (!delSelMut.isPending) setDeleteConfirm(null);
        }}
        onConfirm={handleDeleteConfirm}
      />

      <CartPurchaseRequestModal
        open={purchaseModalOpen}
        requesterName={user?.name ?? ''}
        items={modalPurchaseLines}
        isSubmitting={purchaseMut.isPending}
        onClose={() => {
          if (!purchaseMut.isPending) {
            setPurchaseModalOpen(false);
            setPurchaseModalCartItemIds([]);
          }
        }}
        onSubmit={handlePurchaseModalSubmit}
      />

      {toast ? <Toast text={toast.text} variant={toast.variant} isVisible /> : null}
    </div>
  );
}
