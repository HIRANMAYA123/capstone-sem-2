import { useMemo } from 'react';
import { useTransactions } from '../context/TransactionContext.jsx';

/**
 * useFilteredTransactions — custom hook that returns transactions
 * filtered by a search query and/or type (income/expense/all).
 *
 * Uses useMemo to avoid recomputing on unrelated renders.
 *
 * @param {string} query     - search string matched against title
 * @param {string} filter    - 'all' | 'income' | 'expense'
 * @returns {Array}          - filtered transactions array
 */
export function useFilteredTransactions(query = '', filter = 'all') {
  const { transactions } = useTransactions();

  const filtered = useMemo(() => {
    return transactions.filter(t => {
      // Match by title (case-insensitive)
      const matchesQuery = t.title.toLowerCase().includes(query.toLowerCase());
      // Match by type filter
      const matchesFilter = filter === 'all' || t.type === filter;
      return matchesQuery && matchesFilter;
    });
  }, [transactions, query, filter]);

  return filtered;
}
