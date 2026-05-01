import React from 'react';
import { formatCurrency, formatDate } from '../utils/helpers.js';
import { useTransactions } from '../context/TransactionContext.jsx';

// Trash / delete icon
const TrashIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);

/**
 * TransactionItem — displays a single transaction row.
 * Wrapped in React.memo to prevent re-renders when other transactions change.
 *
 * @param {{ transaction: object }} props
 */
function TransactionItem({ transaction }) {
  const { deleteTransaction } = useTransactions();
  const isIncome = transaction.type === 'income';

  return (
    <div
      id={`transaction-${transaction.id}`}
      className="group flex items-center gap-4 px-4 py-3.5 rounded-xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-md transition-all duration-200 animate-fade-in-up"
    >
      {/* Type indicator dot */}
      <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg font-bold ${
        isIncome
          ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400'
          : 'bg-red-100 dark:bg-red-900/40 text-red-500 dark:text-red-400'
      }`}>
        {isIncome ? '↑' : '↓'}
      </div>

      {/* Title + Date */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-slate-800 dark:text-white truncate">{transaction.title}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{formatDate(transaction.date)}</p>
      </div>

      {/* Amount */}
      <p className={`font-bold text-base tabular-nums ${
        isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'
      }`}>
        {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
      </p>

      {/* Delete button — visible on hover */}
      <button
        id={`delete-${transaction.id}`}
        onClick={() => deleteTransaction(transaction.id)}
        aria-label={`Delete ${transaction.title}`}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 opacity-0 group-hover:opacity-100 transition-all duration-200 flex-shrink-0"
      >
        <TrashIcon />
      </button>
    </div>
  );
}

export default React.memo(TransactionItem);
