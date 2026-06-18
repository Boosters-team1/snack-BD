import { getBudgets } from '@/lib/api/budgets.api';
import type { BudgetSummary } from '@/types/orderHistory.types';

export const getBudgetSummary = async (): Promise<BudgetSummary> => {
  const data = await getBudgets();
  return {
    currentMonthBudget: data.currentMonthBudget ?? 0,
    currentMonthExpense: data.currentMonthExpense ?? 0,
    previousMonthBudget: data.previousMonthBudget ?? 0,
    previousMonthExpense: data.previousMonthExpense ?? 0,
    currentYearTotalExpense: data.currentYearTotalExpense ?? 0,
    previousYearTotalExpense: data.previousYearTotalExpense ?? 0,
  };
};
