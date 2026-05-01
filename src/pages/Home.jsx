import React from 'react';
import Balance from '../components/Balance.jsx';
import TransactionList from '../components/TransactionList.jsx';

/**
 * Home page — the main dashboard.
 * Shows the Balance summary at the top and the full transaction list below.
 */
function Home() {
  return (
    <div>
      {/* Page Title (SEO h1) */}
      <h1 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-6">
        Dashboard
      </h1>

      {/* Financial summary cards */}
      <Balance />

      {/* Searchable transaction history */}
      <TransactionList />
    </div>
  );
}

export default Home;
