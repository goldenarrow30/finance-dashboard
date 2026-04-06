import React, { useState } from 'react';
import { TrendingUp, CreditCard, Download, Plus, Trash2, Search, Filter } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const Transactions = () => {
  const { transactions, role, deleteTransaction, addTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Modal State
  const [newTxn, setNewTxn] = useState({ name: '', amount: '', category: 'Shopping', type: 'expense' });

  // Filter & Search Logic
  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) || t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "ID,Name,Category,Amount,Type\n"
      + filteredTransactions.map(t => `${t.id},${t.name},${t.category},${t.amount},${t.type}`).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTxn.name || !newTxn.amount) return;
    
    addTransaction({
      name: newTxn.name,
      amount: newTxn.type === 'expense' ? -Math.abs(parseFloat(newTxn.amount)) : Math.abs(parseFloat(newTxn.amount)),
      category: newTxn.category,
      type: newTxn.type,
      date: new Date().toISOString(),
      status: 'Completed'
    });
    
    setIsModalOpen(false);
    setNewTxn({ name: '', amount: '', category: 'Shopping', type: 'expense' });
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '2rem', animationDelay: '0.2s', minHeight: '500px' }}>
      
      {/* Header and Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>Transactions List</h2>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>Review all your financial history</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {/* Search */}
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px 8px 32px', color: 'var(--text-main)', outline: 'none' }} 
            />
          </div>

          {/* Filter */}
          <div style={{ position: 'relative' }}>
             <Filter size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
             <select 
               value={filterType}
               onChange={(e) => setFilterType(e.target.value)}
               style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px 8px 32px', color: 'var(--text-main)', outline: 'none', appearance: 'none', minWidth: '120px' }}>
               <option value="all">All Types</option>
               <option value="expense">Expense</option>
               <option value="income">Income</option>
             </select>
          </div>

          <button onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '8px', padding: '8px 16px', color: 'var(--text-main)', cursor: 'pointer', transition: 'background 0.2s' }}>
            <Download size={16} /> Export
          </button>

          {role === 'admin' && (
            <button onClick={() => setIsModalOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--accent-primary)', border: 'none', borderRadius: '8px', padding: '8px 16px', color: 'var(--text-main)', cursor: 'pointer', transition: 'background 0.2s', fontWeight: 500 }}>
              <Plus size={16} /> New Record
            </button>
          )}
        </div>
      </div>

      {/* Transactions List */}
      {filteredTransactions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-muted)' }}>
          <div style={{ marginBottom: '1rem' }}><CreditCard size={48} opacity={0.2} /></div>
          <h3>No transactions found.</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filteredTransactions.map(tx => (
            <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.03)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: tx.type === 'income' ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {tx.type === 'income' ? <TrendingUp size={18} className="text-success" /> : <CreditCard size={18} className="text-danger" />}
                </div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{tx.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', gap: '12px', marginTop: '4px' }}>
                    <span>{new Date(tx.date).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{tx.category}</span>
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: 600, fontSize: '1.05rem', color: tx.type === 'income' ? 'var(--accent-success)' : 'var(--text-main)' }}>
                    {tx.type === 'income' ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.status}</div>
                </div>
                {role === 'admin' && (
                  <button onClick={() => deleteTransaction(tx.id)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '8px', borderRadius: '4px' }} title="Delete Transaction">
                    <Trash2 size={18} className="text-danger" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Transaction Modal */}
      {isModalOpen && role === 'admin' && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--text-main)' }}>Add New Transaction</h2>
            <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Name</label>
                <input required type="text" value={newTxn.name} onChange={e => setNewTxn({...newTxn, name: e.target.value})} style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }} placeholder="e.g., Grocery" />
              </div>
              
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Amount</label>
                  <input required type="number" step="0.01" min="0" value={newTxn.amount} onChange={e => setNewTxn({...newTxn, amount: e.target.value})} style={{ width: '100%', padding: '10px', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }} placeholder="0.00" />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Type</label>
                  <select value={newTxn.type} onChange={e => setNewTxn({...newTxn, type: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Category</label>
                <select value={newTxn.category} onChange={e => setNewTxn({...newTxn, category: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }}>
                  <option value="Housing">Housing</option>
                  <option value="Food">Food</option>
                  <option value="Transport">Transport</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Income">Income</option>
                </select>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ padding: '10px 16px', background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ padding: '10px 16px', background: 'var(--accent-primary)', border: 'none', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer', fontWeight: 500 }}>Save Record</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
