import { cookieFetch } from '@/lib/api/fetchClient.api';
import { getUserApi } from '@/lib/api/user.api';
import type { BudgetResponse } from '@/types/budget.types';

async function companyIdFromUser(): Promise<number> {
  const user = await getUserApi();
  const companyId = user.company?.id;
  if (!companyId) {
    throw new Error('회사 정보를 찾을 수 없습니다.');
  }
  return companyId;
}

export const getBudgets = async (): Promise<BudgetResponse> => {
  const companyId = await companyIdFromUser();
  return cookieFetch<BudgetResponse>(`/admin/${String(companyId)}/budgets`);
};

export const patchBudgets = async (data: {
  currentMonthBudget: number;
  monthlyBudget: number;
}): Promise<BudgetResponse> => {
  const companyId = await companyIdFromUser();
  return cookieFetch<BudgetResponse>(`/super-admin/${String(companyId)}/budgets`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
};
