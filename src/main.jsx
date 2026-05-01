import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { TransactionProvider } from './context/TransactionContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import './index.css';

// Mount the React app into #root
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* ThemeProvider wraps everything to provide dark/light mode */}
    <ThemeProvider>
      {/* TransactionProvider provides global transaction state */}
      <TransactionProvider>
        {/* BrowserRouter enables client-side routing */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </TransactionProvider>
    </ThemeProvider>
  </React.StrictMode>
);
