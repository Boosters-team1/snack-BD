'use client';

import { useCallback, useState } from 'react';
import type { SubmitEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import Toast from '@/components/ui/Toast';
import { getBudgets, patchBudgets } from '@/lib/api/budgets.api';
import { formatPrice } from '@/lib/utils/formatPrice';
import type { BudgetFormValues, BudgetResponse } from '@/types/budget.types';
import * as pageStyles from '../_shared/managePage.css';
import * as styles from './manageBudgets.css';

const MAX_DIGITS = 8;

function digitsOnly(value: string): string {
  return value.replaceAll(/\D/g, '').slice(0, MAX_DIGITS);
}

function displayValue(raw: string): string {
  if (!raw) return '';
  const num = Number(raw);
  if (Number.isNaN(num)) return '';
  return formatPrice(num);
}

function budgetValuesFromData(data: BudgetResponse): BudgetFormValues {
  const unset = isBudgetUnset(data);
  return {
    currentMonthBudget:
      unset || data.currentMonthBudget === undefined
        ? ''
        : String(data.currentMonthBudget),
    monthlyBudget:
      unset || data.monthlyBudget === undefined ? '' : String(data.monthlyBudget),
  };
}

function isBudgetUnset(data: BudgetResponse): boolean {
  return (data.currentMonthBudget ?? 0) === 0 && (data.monthlyBudget ?? 0) === 0;
}

interface BudgetFormProps {
  initialValues: BudgetFormValues;
  onShowToast: (message: string, variant: 'success' | 'error') => void;
}

function BudgetForm({ initialValues, onShowToast }: BudgetFormProps) {
  const queryClient = useQueryClient();
  const [values, setValues] = useState<BudgetFormValues>(initialValues);

  const { mutate, isPending } = useMutation({
    mutationFn: () =>
      patchBudgets({
        currentMonthBudget: Number(values.currentMonthBudget) || 0,
        monthlyBudget: Number(values.monthlyBudget) || 0,
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['budgets'] });
      void queryClient.invalidateQueries({ queryKey: ['orderDetail'] });
      onShowToast('예산이 성공적으로 수정되었습니다.', 'success');
    },
    onError: (err: Error) => {
      onShowToast(err.message || '예산 수정에 실패했습니다.', 'error');
    },
  });

  const handleChange = (field: keyof BudgetFormValues, next: string) => {
    setValues((prev) => ({ ...prev, [field]: digitsOnly(next) }));
  };

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    mutate();
  };

  return (
    <div className={styles.formWrap}>
      <div className={styles.formCol}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="currentMonthBudget">
              이번 달 예산
            </label>
            <input
              id="currentMonthBudget"
              className={styles.input}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="예산을 입력해주세요"
              value={displayValue(values.currentMonthBudget)}
              disabled={isPending}
              onChange={(e) => {
                handleChange('currentMonthBudget', e.target.value);
              }}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="monthlyBudget">
              매달 시작 예산
            </label>
            <input
              id="monthlyBudget"
              className={styles.input}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="예산을 입력해주세요"
              value={displayValue(values.monthlyBudget)}
              disabled={isPending}
              onChange={(e) => {
                handleChange('monthlyBudget', e.target.value);
              }}
            />
          </div>

          <button type="submit" className={styles.submitBtn} disabled={isPending}>
            {isPending ? '저장 중...' : '수정하기'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ManageBudgets() {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVariant, setToastVariant] = useState<'success' | 'error'>('success');

  const showToast = useCallback((message: string, variant: 'success' | 'error') => {
    setToastMessage(message);
    setToastVariant(variant);
    setToastVisible(true);
    globalThis.setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  }, []);

  const { data, isLoading, isError, error } = useQuery<BudgetResponse>({
    queryKey: ['budgets'],
    queryFn: getBudgets,
  });

  if (isLoading) {
    return (
      <div className={pageStyles.managePage} role="main">
        <p className={styles.loadingText}>예산 정보를 불러오는 중...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className={pageStyles.managePage} role="main">
        <p className={styles.errorText} role="alert">
          {error instanceof Error ? error.message : '예산 정보를 불러오지 못했습니다.'}
        </p>
      </div>
    );
  }

  const budgetData = data ?? { currentMonthBudget: 0, monthlyBudget: 0 };
  const formKey = `${String(budgetData.currentMonthBudget)}-${String(budgetData.monthlyBudget)}`;
  const showUnsetHint = isBudgetUnset(budgetData);

  return (
    <div className={pageStyles.managePage} role="main" aria-labelledby="budget-page-title">
      <Toast text={toastMessage} variant={toastVariant} isVisible={toastVisible} />

      <div className={pageStyles.pageHead}>
        <h1 id="budget-page-title" className={pageStyles.pageTitle}>
          예산 관리
        </h1>
      </div>

      {showUnsetHint ? (
        <p className={styles.hintText}>
          아직 이번 달 예산이 설정되지 않았습니다. 아래에서 예산을 입력한 뒤 저장해 주세요.
        </p>
      ) : null}

      <BudgetForm
        key={formKey}
        initialValues={budgetValuesFromData(budgetData)}
        onShowToast={showToast}
      />
    </div>
  );
}
