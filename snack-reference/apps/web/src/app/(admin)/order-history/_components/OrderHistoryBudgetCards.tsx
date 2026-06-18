import clsx from 'clsx';
import { budgetComparePhrase } from '@/lib/utils/budgetComparePhrase';
import { formatWon } from '@/lib/utils/formatWon';
import type { BudgetSummary } from '@/types/orderHistory.types';
import * as pageStyles from '../styles/orderHistoryPage.css';

interface Props {
  budget: BudgetSummary;
}

export default function OrderHistoryBudgetCards({ budget }: Props) {
  const remainingBudget = budget.currentMonthBudget - budget.currentMonthExpense;
  const previousRemaining = budget.previousMonthBudget - budget.previousMonthExpense;

  return (
    <section className={pageStyles.budgetGrid} aria-label="예산 요약">
      <article className={pageStyles.budgetCard}>
        <h2 className={pageStyles.budgetCardTitle}>이번 달 지출액</h2>
        <p className={pageStyles.budgetCardSub}>지난 달: {formatWon(budget.previousMonthExpense)}</p>
        <p className={pageStyles.budgetCardValue}>{formatWon(budget.currentMonthExpense)}</p>
      </article>
      <article className={pageStyles.budgetCard}>
        <h2 className={pageStyles.budgetCardTitle}>이번 달 남은 예산</h2>
        <p className={pageStyles.budgetCardSub}>
          {budgetComparePhrase(remainingBudget, previousRemaining, '달', '더 많아요', '더 적어요')}
        </p>
        <p className={pageStyles.budgetCardValue}>{formatWon(Math.max(0, remainingBudget))}</p>
      </article>
      <article className={clsx(pageStyles.budgetCard, pageStyles.budgetCardYear)}>
        <h2 className={pageStyles.budgetCardTitle}>올해 총 지출액</h2>
        <p className={pageStyles.budgetCardSub}>
          {budgetComparePhrase(
            budget.currentYearTotalExpense,
            budget.previousYearTotalExpense,
            '해',
            '더 지출했어요',
            '덜 지출했어요',
          )}
        </p>
        <p className={pageStyles.budgetCardValue}>{formatWon(budget.currentYearTotalExpense)}</p>
      </article>
    </section>
  );
}
