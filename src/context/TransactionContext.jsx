import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { generateId } from '../utils/helpers.js';

// Create the TransactionContext
const TransactionContext = createContext();

/**
 * TransactionProvider — manages all transaction CRUD operations.
 * Persists transactions array in localStorage under 'expense-transactions'.
 */
export function TransactionProvider({ children }) {
  // Load transactions from localStorage on first render
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem('expense-transactions');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Sync transactions to localStorage on every change
  useEffect(() => {
    localStorage.setItem('expense-transactions', JSON.stringify(transactions));
  }, [transactions]);

  /**
   * Add a new transaction.
   * @param {{ title: string, amount: number, type: 'income'|'expense', date: string }} data
   */
  const addTransaction = useCallback((data) => {
    const newTransaction = {
      id: generateId(),         // unique id
      title: data.title.trim(),
      amount: parseFloat(data.amount),
      type: data.type,          // 'income' or 'expense'
      date: data.date,
    };
    // Prepend newest transaction to the top of the list
    setTransactions(prev => [newTransaction, ...prev]);
  }, []);

  /**
   * Delete a transaction by its id.
   * @param {string} id
   */
  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <TransactionContext.Provider value={{ transactions, addTransaction, deleteTransaction }}>
      {children}
    </TransactionContext.Provider>
  );
}

// Custom hook for consuming transaction context
export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error('useTransactions must be used within a TransactionProvider');
  return ctx;
}
