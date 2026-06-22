export interface BudgetResponse {
  currentMonthBudget?: number;
  currentMonthExpense?: number;
  monthlyBudget?: number;
  previousMonthBudget?: number;
  previousMonthExpense?: number;
  currentYearTotalExpense?: number;
  previousYearTotalExpense?: number;
}

export interface BudgetFormValues {
  currentMonthBudget: string;
  monthlyBudget: string;
}
