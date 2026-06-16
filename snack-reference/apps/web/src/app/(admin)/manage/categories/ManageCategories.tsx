'use client';

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import clsx from 'clsx';
import { useAuth } from '@/providers/AuthProvider';
import AppButton from '@/components/ui/AppButton';
import Toast from '@/components/ui/Toast';
import {
  createAdminCategory,
  deleteAdminCategory,
  fetchAdminCategories,
  updateAdminCategory,
  type AdminCategory,
} from '@/lib/api/categoryAdmin.api';
import CategoryFormModal from '../_components/CategoryFormModal';
import DeleteCategoryModal from '../_components/DeleteCategoryModal';
import CategoryRow from './_components/CategoryRow';
import * as pageStyles from '../_shared/managePage.css';
import * as cat from './manageCategories.css';

type CategoryFormState =
  | { mode: 'create-parent' }
  | { mode: 'create-child'; parent: AdminCategory }
  | { mode: 'edit'; category: AdminCategory };

function sortCategories(categories: AdminCategory[]): AdminCategory[] {
  const parents = categories.filter((c) => c.parentId === null).toSorted((a, b) => a.id - b.id);
  const childrenByParent = new Map<number, AdminCategory[]>();
  for (const row of categories) {
    if (row.parentId === null) continue;
    const list = childrenByParent.get(row.parentId) ?? [];
    list.push(row);
    childrenByParent.set(row.parentId, list);
  }
  const result: AdminCategory[] = [];
  for (const parent of parents) {
    result.push(parent);
    const children = (childrenByParent.get(parent.id) ?? []).toSorted((a, b) => a.id - b.id);
    result.push(...children);
  }
  return result;
}

function filterByParent(
  categories: AdminCategory[],
  parentFilterId: number | 'all',
): AdminCategory[] {
  if (parentFilterId === 'all') return categories;
  return categories.filter((c) => c.id === parentFilterId || c.parentId === parentFilterId);
}

function deleteBlockReason(category: AdminCategory, all: AdminCategory[]): string | null {
  if (category.parentId === null && category.childCount > 0) {
    return `하위 소분류 ${String(category.childCount)}개를 먼저 삭제해주세요.`;
  }
  const childProductTotal =
    category.parentId === null
      ? all.filter((c) => c.parentId === category.id).reduce((sum, c) => sum + c.productCount, 0)
      : 0;
  const productTotal = category.productCount + childProductTotal;
  if (productTotal > 0) {
    return `등록된 상품 ${String(productTotal)}개가 있어 삭제할 수 없습니다.`;
  }
  return null;
}

function ManageCategoriesInner() {
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [toastOpen, setToastOpen] = useState(false);
  const [toastText, setToastText] = useState('');
  const [toastVariant, setToastVariant] = useState<'error' | 'success'>('success');
  const [formState, setFormState] = useState<CategoryFormState | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminCategory | null>(null);
  const [parentFilterId, setParentFilterId] = useState<number | 'all'>('all');

  useEffect(() => {
    if (user && user.role !== 'SUPER_ADMIN') {
      router.replace('/products');
    }
  }, [user, router]);

  const { data, isLoading } = useQuery({
    queryKey: ['adminCategories'],
    queryFn: fetchAdminCategories,
    enabled: user?.role === 'SUPER_ADMIN',
  });

  const sorted = useMemo(() => sortCategories(data?.categories ?? []), [data?.categories]);

  const parentOptions = useMemo(
    () => sorted.filter((c) => c.parentId === null),
    [sorted],
  );

  const filtered = useMemo(
    () => filterByParent(sorted, parentFilterId),
    [sorted, parentFilterId],
  );

  if (parentFilterId !== 'all') {
    const exists = parentOptions.some((p) => p.id === parentFilterId);
    if (!exists) setParentFilterId('all');
  }

  const showToast = useCallback((text: string, variant: 'error' | 'success' = 'success') => {
    setToastText(text);
    setToastVariant(variant);
    setToastOpen(true);
    setTimeout(() => {
      setToastOpen(false);
    }, 2800);
  }, []);

  const invalidate = useCallback(async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['adminCategories'] }),
      queryClient.invalidateQueries({ queryKey: ['categoryTree'] }),
    ]);
  }, [queryClient]);

  const createMut = useMutation({
    mutationFn: (body: { name: string; parentId?: number | null }) => createAdminCategory(body),
    onSuccess: async () => {
      showToast('카테고리가 추가되었습니다.');
      await invalidate();
      setFormState(null);
    },
    onError: (e: Error) => {
      showToast(e.message || '추가에 실패했습니다.', 'error');
    },
  });

  const updateMut = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) => updateAdminCategory(id, { name }),
    onSuccess: async () => {
      showToast('카테고리가 수정되었습니다.');
      await invalidate();
      setFormState(null);
    },
    onError: (e: Error) => {
      showToast(e.message || '수정에 실패했습니다.', 'error');
    },
  });

  const deleteMut = useMutation({
    mutationFn: (id: number) => deleteAdminCategory(id),
    onSuccess: async () => {
      showToast('카테고리가 삭제되었습니다.');
      await invalidate();
      setDeleteTarget(null);
    },
    onError: (e: Error) => {
      showToast(e.message || '삭제에 실패했습니다.', 'error');
    },
  });

  const handleFormSubmit = (name: string) => {
    if (!formState) return;
    if (formState.mode === 'edit') {
      updateMut.mutate({ id: formState.category.id, name });
      return;
    }
    if (formState.mode === 'create-child') {
      createMut.mutate({ name, parentId: formState.parent.id });
      return;
    }
    createMut.mutate({ name, parentId: null });
  };

  if (user?.role !== 'SUPER_ADMIN') {
    return null;
  }

  const formOpen = formState !== null;
  const formMode = formState?.mode ?? 'create-parent';
  const editCategory = formState?.mode === 'edit' ? formState.category : null;
  const parentCategory = formState?.mode === 'create-child' ? formState.parent : null;
  const isFormSubmitting = createMut.isPending || updateMut.isPending;

  const rowHandlers = {
    onEdit: (row: AdminCategory) => {
      setFormState({ mode: 'edit', category: row });
    },
    onDelete: setDeleteTarget,
    onAddChild: (row: AdminCategory) => {
      setFormState({ mode: 'create-child', parent: row });
    },
  };

  return (
    <>
      <Toast text={toastText} variant={toastVariant} isVisible={toastOpen} />
      <CategoryFormModal
        open={formOpen}
        mode={formMode}
        category={editCategory}
        parentCategory={parentCategory}
        onClose={() => {
          setFormState(null);
        }}
        onSubmit={handleFormSubmit}
        isSubmitting={isFormSubmitting}
      />
      <DeleteCategoryModal
        open={deleteTarget !== null}
        category={deleteTarget}
        blockReason={deleteTarget ? deleteBlockReason(deleteTarget, sorted) : null}
        onClose={() => {
          setDeleteTarget(null);
        }}
        isSubmitting={deleteMut.isPending}
        onConfirm={() => {
          if (deleteTarget) deleteMut.mutate(deleteTarget.id);
        }}
      />

      <div className={clsx(pageStyles.managePage, cat.categoriesManagePage)}>
        <div className={pageStyles.pageHead}>
          <h1 className={pageStyles.pageTitle}>카테고리 관리</h1>
          <div className={pageStyles.toolbarCluster}>
            <div className={clsx(pageStyles.searchWrap, pageStyles.searchWrapFlex)}>
              <span className={pageStyles.searchIcon} aria-hidden>
                🔍
              </span>
              <select
                className={cat.filterSelect}
                value={parentFilterId === 'all' ? 'all' : String(parentFilterId)}
                onChange={(e) => {
                  const v = e.target.value;
                  setParentFilterId(v === 'all' ? 'all' : Number.parseInt(v, 10));
                }}
                aria-label="대분류 필터"
              >
                <option value="all">전체 대분류</option>
                {parentOptions.map((p) => (
                  <option key={p.id} value={String(p.id)}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <AppButton
              nativeType="button"
              variant="primary"
              compact
              label="대분류 추가"
              onClick={() => {
                setFormState({ mode: 'create-parent' });
              }}
            />
          </div>
        </div>

        {isLoading ? (
          <p className={clsx(pageStyles.mutedBody, pageStyles.loadingTop)}>불러오는 중…</p>
        ) : sorted.length === 0 ? (
          <div className={pageStyles.emptyWrap}>
            <div className={pageStyles.emptyArt} aria-hidden>
              🏷️
            </div>
            <h2 className={pageStyles.emptyTitle}>등록된 카테고리가 없어요</h2>
            <p className={pageStyles.emptySub}>
              대분류와 소분류를 추가해
              <br />
              상품을 체계적으로 관리하세요
            </p>
            <AppButton
              nativeType="button"
              variant="primary"
              label="대분류 추가"
              onClick={() => {
                setFormState({ mode: 'create-parent' });
              }}
            />
          </div>
        ) : filtered.length === 0 ? (
          <div className={pageStyles.emptyWrap}>
            <h2 className={pageStyles.emptyTitle}>선택한 대분류에 카테고리가 없어요</h2>
            <p className={pageStyles.emptySub}>다른 대분류를 선택하거나 전체 대분류로 보세요.</p>
            <AppButton
              nativeType="button"
              variant="primary"
              label="전체 보기"
              onClick={() => {
                setParentFilterId('all');
              }}
            />
          </div>
        ) : (
          <div className={clsx(pageStyles.contentGrow, cat.categoriesContentGrow)}>
            <div className={clsx(cat.tableHeader, cat.categoriesTableHeaderBar)} role="row">
              <div role="columnheader">구분</div>
              <div role="columnheader">카테고리명</div>
              <div role="columnheader">상품 수</div>
              <div role="columnheader">하위</div>
              <div role="columnheader" className={cat.tableHeaderNote}>
                비고
              </div>
            </div>

            <div className={cat.categoriesTableBody}>
              {filtered.map((c) => (
                <CategoryRow key={c.id} category={c} {...rowHandlers} />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function ManageCategories() {
  return (
    <Suspense fallback={<p className={pageStyles.mutedBody}>불러오는 중…</p>}>
      <ManageCategoriesInner />
    </Suspense>
  );
}
