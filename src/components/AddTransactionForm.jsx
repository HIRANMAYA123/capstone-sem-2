import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../context/TransactionContext.jsx';
import { validateTransaction } from '../utils/helpers.js';

// Helper: input field wrapper
function InputField({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
      </label>
      {children}
      {/* Error message for this field */}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );
}

// Shared input class
const inputClass =
  'w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-gray-700 bg-slate-50 dark:bg-gray-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-600 focus:border-transparent transition-all duration-200 text-sm';

/**
 * AddTransactionForm — controlled form for adding a new income or expense.
 * Validates all fields before submission and shows inline error messages.
 * On success, navigates back to the Home page.
 */
function AddTransactionForm() {
  const { addTransaction } = useTransactions();
  const navigate = useNavigate();

  // Form field state
  const [fields, setFields] = useState({
    title: '',
    amount: '',
    type: 'expense',
    date: new Date().toISOString().split('T')[0], // default to today
  });

  // Validation error state (per-field)
  const [errors, setErrors] = useState({});
  // Success flash state
  const [submitted, setSubmitted] = useState(false);

  // Generic change handler for all fields
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: value }));
    // Clear the error for this field when user edits it
    setErrors(prev => ({ ...prev, [name]: undefined }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();

    // Validate all fields
    const { isValid, errors: validationErrors } = validateTransaction(fields);

    if (!isValid) {
      setErrors(validationErrors);
      return;
    }

    // Add the transaction to global state
    addTransaction(fields);

    // Show brief success flash, then redirect to home
    setSubmitted(true);
    setTimeout(() => navigate('/'), 800);
  }, [fields, addTransaction, navigate]);

  if (submitted) {
    return (
      <div id="success-message" className="flex flex-col items-center justify-center py-20 animate-fade-in-up">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 text-3xl mb-4">
          ✓
        </div>
        <p className="text-xl font-bold text-slate-800 dark:text-white">Transaction added!</p>
        <p className="text-sm text-slate-400 mt-1">Redirecting to dashboard…</p>
      </div>
    );
  }

  return (
    <form
      id="add-transaction-form"
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5"
    >
      {/* Title */}
      <InputField id="title" label="Transaction Title" error={errors.title}>
        <input
          id="title"
          name="title"
          type="text"
          value={fields.title}
          onChange={handleChange}
          placeholder="e.g. Grocery shopping"
          maxLength={60}
          className={`${inputClass} ${errors.title ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
      </InputField>

      {/* Amount */}
      <InputField id="amount" label="Amount (₹)" error={errors.amount}>
        <input
          id="amount"
          name="amount"
          type="number"
          value={fields.amount}
          onChange={handleChange}
          placeholder="e.g. 500"
          min="0.01"
          step="0.01"
          className={`${inputClass} ${errors.amount ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
      </InputField>

      {/* Type selector */}
      <InputField id="type" label="Type" error={errors.type}>
        <div id="type-selector" className="grid grid-cols-2 gap-3">
          {[
            { value: 'expense', label: '↓ Expense', activeClass: 'border-red-500 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400' },
            { value: 'income', label: '↑ Income', activeClass: 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' },
          ].map(({ value, label, activeClass }) => (
            <button
              key={value}
              id={`type-${value}`}
              type="button"
              onClick={() => {
                setFields(prev => ({ ...prev, type: value }));
                setErrors(prev => ({ ...prev, type: undefined }));
              }}
              className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all duration-200 ${
                fields.type === value
                  ? activeClass
                  : 'border-slate-200 dark:border-gray-700 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-gray-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </InputField>

      {/* Date */}
      <InputField id="date" label="Date" error={errors.date}>
        <input
          id="date"
          name="date"
          type="date"
          value={fields.date}
          onChange={handleChange}
          max={new Date().toISOString().split('T')[0]}
          className={`${inputClass} ${errors.date ? 'border-red-400 focus:ring-red-400' : ''}`}
        />
      </InputField>

      {/* Submit button */}
      <button
        id="submit-transaction"
        type="submit"
        className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-sm hover:from-indigo-700 hover:to-purple-700 active:scale-[0.98] transition-all duration-200 shadow-lg shadow-indigo-500/30 mt-2"
      >
        Add Transaction
      </button>
    </form>
  );
}

export default AddTransactionForm;
