import React from 'react';
import { LayoutDashboard, ArrowRightLeft, Wallet, Settings, CreditCard, X } from 'lucide-react';

export const Sidebar = ({ activeTab, setActiveTab, isSidebarOpen, setIsSidebarOpen }) => {
  return (
    <nav className={`sidebar ${isSidebarOpen ? '' : 'sidebar-closed'}`}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <img src="/logo.png" alt="CashNova Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <h2 style={{ margin: 0, color: 'var(--text-main)', fontWeight: 600, whiteSpace: 'nowrap' }}>CashNova</h2>
        </div>
        <X className="mobile-close" size={24} color="var(--text-muted)" onClick={() => setIsSidebarOpen(false)} style={{ cursor: 'pointer', flexShrink: 0 }} />
      </div>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <button 
          onClick={() => setActiveTab('dashboard')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: activeTab === 'dashboard' ? 'var(--text-main)' : 'var(--text-muted)', background: activeTab === 'dashboard' ? 'rgba(255,255,255,0.1)' : 'transparent', border: 'none', borderRadius: '12px', fontWeight: 500, cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.2s' }}>
          <LayoutDashboard size={20} /> Dashboard
        </button>
        <button 
          onClick={() => setActiveTab('transactions')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: activeTab === 'transactions' ? 'var(--text-main)' : 'var(--text-muted)', background: activeTab === 'transactions' ? 'rgba(255,255,255,0.1)' : 'transparent', border: 'none', borderRadius: '12px', fontWeight: 500, cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.2s' }}>
          <ArrowRightLeft size={20} /> Transactions
        </button>
        <button 
          onClick={() => setActiveTab('cards')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: activeTab === 'cards' ? 'var(--text-main)' : 'var(--text-muted)', background: activeTab === 'cards' ? 'var(--bg-hover-subtle)' : 'transparent', border: 'none', borderRadius: '12px', fontWeight: 500, cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.2s' }}>
          <CreditCard size={20} /> Cards
        </button>
        <button 
          onClick={() => setActiveTab('settings')}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', color: activeTab === 'settings' ? 'var(--text-main)' : 'var(--text-muted)', background: activeTab === 'settings' ? 'var(--bg-hover-subtle)' : 'transparent', border: 'none', borderRadius: '12px', fontWeight: 500, cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.2s' }}>
          <Settings size={20} /> Settings
        </button>
      </div>
    </nav>
  );
};
