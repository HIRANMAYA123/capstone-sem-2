import React from 'react';
import { useSummary } from '../hooks/useSummary.js';
import { formatCurrency } from '../utils/helpers.js';

// Arrow up icon for income
const IncomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17l5-5 5 5M7 11l5-5 5 5" />
  </svg>
);

// Arrow down icon for expense
const ExpenseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 7l-5 5-5-5M17 13l-5 5-5-5" />
  </svg>
);

/**
 * Balance component — displays total balance at the top,
 * and a row with total income and total expense below it.
 * Uses useSummary hook (memoized) to get computed values.
 */
function Balance() {
  const { balance, totalIncome, totalExpense } = useSummary();

  const isPositive = balance >= 0;

  return (
    <div className="mb-8 animate-fade-in-up">
      {/* Main Balance Card */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 p-6 text-white shadow-2xl shadow-indigo-500/25 mb-4">
        {/* Decorative circles */}
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5" />

        <p className="text-sm font-medium text-indigo-200 uppercase tracking-widest mb-1">
          Total Balance
        </p>
        <p
          id="total-balance"
          className={`text-4xl font-extrabold tracking-tight ${isPositive ? 'text-white' : 'text-red-300'}`}
        >
          {isPositive ? '' : '-'}{formatCurrency(balance)}
        </p>
        <p className="text-indigo-200 text-xs mt-2">
          {isPositive ? '✓ You\'re in the green!' : '⚠ Expenses exceed income'}
        </p>
      </div>

      {/* Income & Expense Cards */}
      <div className="grid grid-cols-2 gap-4">
        {/* Income */}
        <div
          id="total-income"
          className="rounded-2xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <IncomeIcon />
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Income
            </span>
          </div>
          <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(totalIncome)}
          </p>
        </div>

        {/* Expense */}
        <div
          id="total-expense"
          className="rounded-2xl bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-800 p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/40 flex items-center justify-center text-red-500 dark:text-red-400">
              <ExpenseIcon />
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Expenses
            </span>
          </div>
          <p className="text-2xl font-bold text-red-500 dark:text-red-400">
            {formatCurrency(totalExpense)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default React.memo(Balance);
