import React, { createContext, useContext, useState, useEffect } from 'react';

const FinanceContext = createContext();

const initialTransactions = [
  { id: 1, name: 'Apple Store', category: 'Shopping', amount: -999.00, date: new Date().toISOString(), status: 'Completed', type: 'expense' },
  { id: 2, name: 'Upwork', category: 'Income', amount: 2400.00, date: new Date(Date.now() - 86400000).toISOString(), status: 'Completed', type: 'income' },
  { id: 3, name: 'Uber Eater', category: 'Food', amount: -45.50, date: new Date(Date.now() - 86400000 * 2).toISOString(), status: 'Pending', type: 'expense' },
  { id: 4, name: 'Netflix', category: 'Entertainment', amount: -15.99, date: new Date(Date.now() - 86400000 * 5).toISOString(), status: 'Completed', type: 'expense' },
];

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('novaFi_transactions');
    if (saved) return JSON.parse(saved);
    return initialTransactions;
  });

  const [role, setRole] = useState(() => {
    const saved = localStorage.getItem('novaFi_role');
    return saved || 'admin';
  });

  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('novaFi_theme');
    return saved || 'default';
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('novaFi_profile');
    return saved ? JSON.parse(saved) : { name: 'Nova User', email: 'hello@cashnova.io' };
  });

  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem('novaFi_cards');
    return saved ? JSON.parse(saved) : [{
      id: 1, last4: '4242', name: 'Nova User', expiry: '12/28'
    }];
  });

  useEffect(() => {
    localStorage.setItem('novaFi_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('novaFi_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('novaFi_theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('novaFi_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('novaFi_cards', JSON.stringify(cards));
  }, [cards]);

  const addTransaction = (txn) => {
    setTransactions(prev => [{ ...txn, id: Date.now() }, ...prev]);
  };

  const addCard = (card) => {
    setCards(prev => [...prev, { ...card, id: Date.now() }]);
  };

  const deleteCard = (id) => {
    setCards(prev => prev.filter(c => c.id !== id));
  };

  const deleteTransaction = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const dashboardStats = () => {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const balance = totalIncome - totalExpense;
    
    // Calculate simple category distribution
    const categories = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
        return acc;
      }, {});
    
    const categoryData = Object.entries(categories).map(([name, value]) => ({ name, value }));

    // Find highest spending category
    let highestCategory = { name: 'N/A', value: 0 };
    if (categoryData.length > 0) {
      highestCategory = categoryData.reduce((prev, current) => (prev.value > current.value) ? prev : current);
    }
      
    // Create an Insights summary message
    let insightMessage = "Keep tracking your expenses to see insights!";
    if (totalExpense > 0) {
        insightMessage = `Your biggest expense this period was ${highestCategory.name} ($${highestCategory.value.toFixed(2)}).`;
    }

    return { totalIncome, totalExpense, balance, savings: totalIncome * 0.2, categoryData, insightMessage };
  };

  return (
    <FinanceContext.Provider value={{ transactions, role, setRole, theme, setTheme, userProfile, setUserProfile, cards, addCard, deleteCard, addTransaction, deleteTransaction, dashboardStats }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => useContext(FinanceContext);
