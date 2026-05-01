import React, { useState, useCallback } from 'react';
import TransactionItem from './TransactionItem.jsx';
import { useFilteredTransactions } from '../hooks/useFilteredTransactions.js';

// Search icon
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 105 11a6 6 0 0012 0z" />
  </svg>
);

// Empty state illustration
const EmptyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-slate-300 dark:text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

// Filter pill buttons for type selection
const FILTERS = [
  { label: 'All', value: 'all' },
  { label: 'Income', value: 'income' },
  { label: 'Expenses', value: 'expense' },
];

/**
 * TransactionList — displays search input, filter pills, and the list of transactions.
 * Search and filter state are kept local since they are UI-only concerns.
 */
function TransactionList() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');

  // Get memoized filtered transactions from custom hook
  const filtered = useFilteredTransactions(query, filter);

  // Stable handler for search input changes
  const handleSearch = useCallback((e) => setQuery(e.target.value), []);

  return (
    <div className="animate-fade-in-up">
      {/* Section Title */}
      <h2 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
        Transaction History
      </h2>

      {/* Search + Filter controls */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        {/* Search input */}
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-3 flex items-center">
            <SearchIcon />
          </span>
          <input
            id="search-transactions"
            type="text"
            value={query}
            onChange={handleSearch}
            placeholder="Search transactions..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-600 text-sm transition-all duration-200"
          />
        </div>

        {/* Filter pills */}
        <div id="filter-buttons" className="flex gap-2">
          {FILTERS.map(({ label, value }) => (
            <button
              key={value}
              id={`filter-${value}`}
              onClick={() => setFilter(value)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                filter === value
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30'
                  : 'bg-white dark:bg-gray-900 border border-slate-200 dark:border-gray-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-700'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Transaction list or empty state */}
      {filtered.length === 0 ? (
        <div id="empty-state" className="flex flex-col items-center justify-center py-16 text-center">
          <EmptyIcon />
          <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium">
            {query || filter !== 'all' ? 'No transactions match your search.' : 'No transactions yet.'}
          </p>
          <p className="text-sm text-slate-400 dark:text-slate-600 mt-1">
            {query || filter !== 'all' ? 'Try a different search or filter.' : 'Add your first transaction above!'}
          </p>
        </div>
      ) : (
        <div id="transaction-list" className="flex flex-col gap-2.5 stagger-children">
          {filtered.map(transaction => (
            <TransactionItem key={transaction.id} transaction={transaction} />
          ))}
        </div>
      )}

      {/* Count badge */}
      {filtered.length > 0 && (
        <p className="text-xs text-slate-400 dark:text-slate-600 mt-4 text-center">
          Showing {filtered.length} transaction{filtered.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}

export default React.memo(TransactionList);
