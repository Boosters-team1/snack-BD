'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Toast from '@/components/ui/Toast';
import { useDeleteProduct } from '@/hooks/useDeleteProduct';
import ProductFavoriteButton from '@/app/(shop)/_components/ProductFavoriteButton';
import { addToCart } from '@/lib/api/cart.api';
import { cartItemsQueryKey } from '@/lib/queryKeys/cart';
import { getCategoryTree, getProduct } from '@/lib/api/product.api';
import { belowDesktopImageSizes } from '@/styles/breakpoints';
import { objectContain } from '@/styles/image.css';
import { useAuth } from '@/providers/AuthProvider';
import type { CategoryTree, ProductListItem } from '@/types/product.types';
import { formatCategoryLabelFromProduct } from '@/lib/utils/formatCategoryLabel';
import { formatPrice } from '@/lib/utils/formatPrice';
import ProductCategoryNav from '../_components/ProductCategoryNav';
import ProductDeleteConfirmModal from '../_components/ProductDeleteConfirmModal';
import ProductRegistrationModal from '../_components/ProductRegistrationModal';
import { parseCategoryIdFromSearchParams } from '../_components/categorySelection';
import * as shellStyles from '../_components/styles/productDetailShell.css';
import QuantityStepper from '@/app/(shop)/_components/QuantityStepper';
import ProductDetailActionsMenu from './ProductDetailActionsMenu';
import * as styles from './productDetail.css';

type BreadcrumbItem =
  | { type: 'link'; href: string; label: string }
  | { type: 'text'; label: string };

function buildProductBreadcrumbItems(
  tree: CategoryTree | undefined,
  category: ProductListItem['category'],
): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [{ type: 'link', href: '/', label: '홈' }];

  if (!tree) {
    items.push({ type: 'text', label: category.name });
    return items;
  }

  if (category.parentId === null) {
    items.push({ type: 'text', label: category.name });
    return items;
  }

  const parent = tree.parentCategory.find((p) => p.id === category.parentId);
  if (parent) {
    items.push({
      type: 'link',
      href: `/products?category=${String(parent.id)}`,
      label: parent.name,
    });
  }
  items.push({ type: 'text', label: category.name });
  return items;
}

function canManageProduct(user: { id: string; role?: string } | null, creatorId: string): boolean {
  if (!user) return false;
  if (user.id === creatorId) return true;
  return user.role === 'ADMIN' || user.role === 'SUPER_ADMIN';
}

export default function ProductDetailContent() {
  const params = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const rawId = params.productId;
  const id =
    typeof rawId === 'string' ? Number(rawId) : Array.isArray(rawId) ? Number(rawId[0]) : Number.NaN;

  const invalidId = !Number.isFinite(id) || id <= 0;

  const categoryQ = searchParams.get('category') ?? '';
  const backHref = categoryQ ? `/products?category=${encodeURIComponent(categoryQ)}` : '/products';

  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState<{ text: string; variant: 'success' | 'error' } | null>(null);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const deleteMutation = useDeleteProduct();

  const { data: tree } = useQuery({
    queryKey: ['categoryTree'],
    queryFn: getCategoryTree,
    staleTime: 5 * 60 * 1000,
  });

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => getProduct(id),
    enabled: !invalidId,
  });

  const highlightCategoryId = useMemo(() => {
    if (product) {
      return parseCategoryIdFromSearchParams(searchParams) ?? product.categoryId;
    }
    return parseCategoryIdFromSearchParams(searchParams);
  }, [searchParams, product]);

  const breadcrumbItems = useMemo(
    () => (product ? buildProductBreadcrumbItems(tree, product.category) : []),
    [tree, product],
  );

  const metaLine = useMemo(
    () => (product ? formatCategoryLabelFromProduct(tree, product.category) : ''),
    [tree, product],
  );

  const canManage = useMemo(
    () => (product ? canManageProduct(user, product.creatorId) : false),
    [user, product],
  );

  const addCartMutation = useMutation({
    mutationFn: async () => {
      if (!product) throw new Error('상품 정보가 없습니다.');
      return addToCart(product.id, quantity);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: cartItemsQueryKey });
      setToast({ text: '장바구니에 담았습니다.', variant: 'success' });
      globalThis.setTimeout(() => {
        setToast(null);
        router.push('/cart');
      }, 800);
    },
    onError: (err: unknown) => {
      const message = err instanceof Error ? err.message : '장바구니 담기에 실패했습니다.';
      setToast({ text: message, variant: 'error' });
      globalThis.setTimeout(() => {
        setToast(null);
      }, 2800);
    },
  });

  if (invalidId || isError) {
    return (
      <div className={shellStyles.productDetailPage}>
        {tree ? <ProductCategoryNav tree={tree} selectedCategoryId={highlightCategoryId} /> : null}
        <div className={shellStyles.detailBodyInset}>
          <div className={styles.emptyState}>
            <h1 className={styles.emptyTitle}>상품을 찾을 수 없어요</h1>
            <p className={styles.emptyDesc}>요청하신 상품이 없거나 삭제되었을 수 있어요.</p>
            <Link href={backHref} className={styles.primaryButton}>
              상품 목록으로
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (isLoading || !product) {
    return (
      <div className={shellStyles.productDetailPage}>
        {tree ? <ProductCategoryNav tree={tree} selectedCategoryId={highlightCategoryId} /> : null}
        <div className={shellStyles.detailBodyInset}>
          <p className={shellStyles.message}>로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={shellStyles.productDetailPage}>
      {tree ? <ProductCategoryNav tree={tree} selectedCategoryId={highlightCategoryId} /> : null}

      <div className={shellStyles.detailBodyInset}>
        <nav className={styles.breadcrumb} aria-label="현재 위치">
          {breadcrumbItems.map((item, i) => (
            <Fragment key={`${item.type}-${item.label}-${String(i)}`}>
              {i > 0 ? (
                <span className={styles.breadcrumbSep} aria-hidden>
                  ›
                </span>
              ) : null}
              {item.type === 'link' ? (
                <Link href={item.href} className={styles.breadcrumbLink}>
                  {item.label}
                </Link>
              ) : (
                <span className={styles.breadcrumbCurrent} aria-current="page">
                  {item.label}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        <div className={styles.layout}>
          <div className={styles.galleryFrame}>
            <div className={styles.galleryImageWrap}>
              <Image
                src={product.imageUrl}
                alt=""
                fill
                sizes={belowDesktopImageSizes('90vw', '588px')}
                unoptimized
                className={objectContain}
              />
            </div>
          </div>

          <div className={styles.infoColumn}>
          <p className={styles.categoryMetaLine}>{metaLine}</p>

          <div className={styles.titleRow}>
            <h1 className={styles.productTitle}>{product.name}</h1>
            {canManage ? (
              <ProductDetailActionsMenu
                onEdit={() => {
                  if (!tree) {
                    setToast({ text: '카테고리 정보를 불러오는 중입니다. 잠시 후 다시 시도해주세요.', variant: 'error' });
                    globalThis.setTimeout(() => {
                      setToast(null);
                    }, 2400);
                    return;
                  }
                  setEditOpen(true);
                }}
                onDelete={() => {
                  setDeleteOpen(true);
                }}
              />
            ) : null}
          </div>

          <span className={styles.purchaseBadge}>{formatPrice(product.cumulativeSales)}회 구매</span>

          <div className={styles.detailPrice}>{formatPrice(product.price)}원</div>

          <hr className={styles.divider} />

          <div className={styles.specList}>
            <div className={styles.specRow}>
              <span className={styles.specLabel}>구매혜택</span>
              <span className={styles.specValue}>5포인트 적립 예정</span>
            </div>
            <div className={styles.specRow}>
              <span className={styles.specLabel}>배송방법</span>
              <span className={styles.specValue}>택배</span>
            </div>
            <div className={styles.specRow}>
              <span className={styles.specLabel}>배송비</span>
              <span className={`${styles.specValue} ${styles.specValueMuted}`}>
                3,000원(50,000원 이상 무료배송){' '}
                <span className={styles.specShippingExtra}>| 도서산간 배송비 추가</span>
              </span>
            </div>
          </div>

          <hr className={styles.divider} />

          <div className={styles.actionRow}>
            <div className={styles.qtyWrap}>
              <QuantityStepper
                id="product-detail-qty"
                value={quantity}
                onChange={setQuantity}
                variant="detail"
              />
            </div>
            <ProductFavoriteButton
              productId={product.id}
              isFavorite={product.isFavorite}
              className={styles.favoriteBtn}
            />
            <button
              type="button"
              className={styles.addCartBtn}
              disabled={addCartMutation.isPending}
              onClick={() => {
                addCartMutation.mutate();
              }}
            >
              {addCartMutation.isPending ? '담는 중...' : '장바구니 담기'}
            </button>
          </div>
          </div>
        </div>
      </div>

      {tree ? (
        <ProductRegistrationModal
          open={editOpen}
          onClose={() => {
            setEditOpen(false);
          }}
          tree={tree}
          editingProduct={editOpen ? product : null}
          onSuccess={() => {
            setToast({ text: '상품을 수정했습니다.', variant: 'success' });
            globalThis.setTimeout(() => {
              setToast(null);
            }, 2200);
            void queryClient.invalidateQueries({ queryKey: ['product', id] });
          }}
        />
      ) : null}

      <ProductDeleteConfirmModal
        open={deleteOpen}
        productName={product.name}
        onCancel={() => {
          setDeleteOpen(false);
        }}
        isDeleting={deleteMutation.isPending}
        onConfirm={() => {
          deleteMutation.mutate(product.id, {
            onSuccess: () => {
              setDeleteOpen(false);
              setToast({ text: '상품을 삭제했습니다.', variant: 'success' });
              globalThis.setTimeout(() => {
                setToast(null);
              }, 600);
              router.push(backHref);
            },
            onError: (err: unknown) => {
              const message = err instanceof Error ? err.message : '삭제에 실패했습니다.';
              setToast({ text: message, variant: 'error' });
              globalThis.setTimeout(() => {
                setToast(null);
              }, 2800);
            },
          });
        }}
      />

      {toast ? <Toast text={toast.text} variant={toast.variant} isVisible /> : null}
    </div>
  );
}
