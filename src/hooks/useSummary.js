import { useMemo } from 'react';
import { useTransactions } from '../context/TransactionContext.jsx';

/**
 * useSummary — computes the financial summary from all transactions.
 * Uses useMemo to only recalculate when transactions actually change.
 *
 * @returns {{ balance: number, totalIncome: number, totalExpense: number }}
 */
export function useSummary() {
  const { transactions } = useTransactions();

  const summary = useMemo(() => {
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
    };
  }, [transactions]);

  return summary;
}
