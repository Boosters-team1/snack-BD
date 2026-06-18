'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import clsx from 'clsx';
import { useAuth } from '@/providers/AuthProvider';
import AppButton from '@/components/ui/AppButton';
import Toast from '@/components/ui/Toast';
import {
  createAdminFaqItem,
  deleteAdminFaqItem,
  fetchAdminFaqItems,
  updateAdminFaqItem,
  type AdminFaqItem,
} from '@/lib/api/faqAdmin.api';
import * as pageStyles from '../_shared/managePage.css';
import DeleteFaqModal from './_components/DeleteFaqModal';
import FaqFormModal from './_components/FaqFormModal';
import * as faqStyles from './manageFaq.css';
import * as btn from '../_shared/manageButtons.css';

function ManageFaqInner() {
  const router = useRouter();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [toastOpen, setToastOpen] = useState(false);
  const [toastText, setToastText] = useState('');
  const [toastVariant, setToastVariant] = useState<'error' | 'success'>('success');
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [editTarget, setEditTarget] = useState<AdminFaqItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminFaqItem | null>(null);

  const canManage = user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN';

  useEffect(() => {
    if (user && !canManage) {
      router.replace('/products');
    }
  }, [user, canManage, router]);

  const { data: items = [], isLoading } = useQuery({
    queryKey: ['adminFaq'],
    queryFn: fetchAdminFaqItems,
    enabled: canManage,
  });

  const showToast = useCallback((text: string, variant: 'error' | 'success' = 'success') => {
    setToastText(text);
    setToastVariant(variant);
    setToastOpen(true);
    globalThis.setTimeout(() => {
      setToastOpen(false);
    }, 2800);
  }, []);

  const invalidate = useCallback(async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['adminFaq'] }),
      queryClient.invalidateQueries({ queryKey: ['faq'] }),
    ]);
  }, [queryClient]);

  const openCreate = () => {
    setFormMode('create');
    setEditTarget(null);
    setFormOpen(true);
  };

  const openEdit = (item: AdminFaqItem) => {
    setFormMode('edit');
    setEditTarget(item);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditTarget(null);
  };

  const createMut = useMutation({
    mutationFn: createAdminFaqItem,
    onSuccess: async () => {
      await invalidate();
      closeForm();
      showToast('FAQ가 등록되었습니다.');
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '등록에 실패했습니다.', 'error');
    },
  });

  const updateMut = useMutation({
    mutationFn: ({ id, body }: { id: number; body: { question: string; answer: string } }) =>
      updateAdminFaqItem(id, body),
    onSuccess: async () => {
      await invalidate();
      closeForm();
      showToast('FAQ가 수정되었습니다.');
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '수정에 실패했습니다.', 'error');
    },
  });

  const deleteMut = useMutation({
    mutationFn: deleteAdminFaqItem,
    onSuccess: async () => {
      await invalidate();
      setDeleteTarget(null);
      showToast('FAQ가 삭제되었습니다.');
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : '삭제에 실패했습니다.', 'error');
    },
  });

  const handleFormSubmit = (payload: { question: string; answer: string }) => {
    if (formMode === 'edit' && editTarget) {
      updateMut.mutate({ id: editTarget.id, body: payload });
      return;
    }
    createMut.mutate(payload);
  };

  const formSubmitting = createMut.isPending || updateMut.isPending;

  if (!user || !canManage) {
    return null;
  }

  return (
    <>
      <Toast text={toastText} variant={toastVariant} isVisible={toastOpen} />
      <FaqFormModal
        open={formOpen}
        mode={formMode}
        item={editTarget}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
        isSubmitting={formSubmitting}
      />
      <DeleteFaqModal
        open={deleteTarget !== null}
        item={deleteTarget}
        onClose={() => {
          setDeleteTarget(null);
        }}
        onConfirm={() => {
          if (deleteTarget) deleteMut.mutate(deleteTarget.id);
        }}
        isSubmitting={deleteMut.isPending}
      />

      <div className={clsx(pageStyles.managePage, faqStyles.faqManagePage)}>
        <div className={pageStyles.pageHead}>
          <h1 className={pageStyles.pageTitle}>FAQ 관리</h1>
          <div className={pageStyles.toolbarCluster}>
            <AppButton
              nativeType="button"
              variant="primary"
              compact
              label="FAQ 등록"
              onClick={openCreate}
            />
          </div>
        </div>

        {isLoading ? (
          <p className={clsx(pageStyles.mutedBody, pageStyles.loadingTop)}>불러오는 중…</p>
        ) : items.length === 0 ? (
          <div className={pageStyles.emptyWrap}>
            <div className={pageStyles.emptyArt} aria-hidden>
              ❓
            </div>
            <h2 className={pageStyles.emptyTitle}>등록된 FAQ가 없어요</h2>
            <p className={pageStyles.emptySub}>
              자주 묻는 질문과 답변을 등록해
              <br />
              팀원들이 FAQ에서 바로 확인할 수 있게 해 주세요
            </p>
            <AppButton nativeType="button" variant="primary" label="FAQ 등록" onClick={openCreate} />
          </div>
        ) : (
          <div className={clsx(pageStyles.contentGrow, faqStyles.faqContentGrow)}>
            <div className={faqStyles.faqTableHeader} role="row">
              <div role="columnheader">순서</div>
              <div role="columnheader">질문</div>
              <div role="columnheader">답변</div>
              <div role="columnheader">관리</div>
            </div>
            <div className={faqStyles.faqListArea}>
              <ul className={faqStyles.faqRowList}>
                {items.map((item) => (
                  <li key={item.id} className={faqStyles.faqRowItem}>
                    <div
                      className={faqStyles.faqRowInner}
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        openEdit(item);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openEdit(item);
                        }
                      }}
                    >
                      <span className={faqStyles.faqRowSort}>{item.sortOrder}</span>
                      <p className={faqStyles.faqRowQuestion}>{item.question}</p>
                      <p className={faqStyles.faqRowAnswer}>{item.answer}</p>
                      <div
                        className={faqStyles.faqRowDelete}
                        role="presentation"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        onKeyDown={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        <button
                          type="button"
                          className={btn.btnGray}
                          onClick={() => {
                            setDeleteTarget(item);
                          }}
                        >
                          삭제
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function ManageFaq() {
  return (
    <Suspense fallback={<p className={pageStyles.mutedBody}>불러오는 중…</p>}>
      <ManageFaqInner />
    </Suspense>
  );
}
