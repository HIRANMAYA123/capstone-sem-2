import React from 'react';
import { Link } from 'react-router-dom';
import AddTransactionForm from '../components/AddTransactionForm.jsx';

// Back chevron icon
const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
  </svg>
);

/**
 * AddTransaction page — a clean form page for adding new transactions.
 * Contains a back link to the dashboard and renders the AddTransactionForm component.
 */
function AddTransaction() {
  return (
    <div className="max-w-lg mx-auto animate-fade-in-up">
      {/* Back navigation */}
      <Link
        to="/"
        id="back-to-dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium mb-6 transition-colors duration-200"
      >
        <BackIcon /> Back to Dashboard
      </Link>

      {/* Page heading (h1 for SEO) */}
      <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-2">
        Add Transaction
      </h1>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-8">
        Record a new income or expense entry.
      </p>

      {/* Form card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-slate-200 dark:border-gray-800 p-6 shadow-sm">
        <AddTransactionForm />
      </div>
    </div>
  );
}

export default AddTransaction;
