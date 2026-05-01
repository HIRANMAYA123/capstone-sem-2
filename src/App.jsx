import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './pages/Home.jsx';
import AddTransaction from './pages/AddTransaction.jsx';
import { useTheme } from './context/ThemeContext.jsx';

// App sets up routing and applies dark mode class to the root element
function App() {
  const { isDark } = useTheme();

  return (
    // The `dark` class on the root div enables Tailwind's dark variant throughout
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-gray-950 transition-colors duration-300">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <Routes>
            {/* Page 1: Dashboard / Home */}
            <Route path="/" element={<Home />} />
            {/* Page 2: Add Transaction form */}
            <Route path="/add" element={<AddTransaction />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
