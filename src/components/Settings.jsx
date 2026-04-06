import React, { useState, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { User, Bell, CheckCircle } from 'lucide-react';

export const Settings = () => {
  const { role, userProfile, setUserProfile } = useFinance();
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if(userProfile) {
      setFormData(userProfile);
    }
  }, [userProfile]);

  const handleSave = () => {
    setUserProfile(formData);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '800px' }}>
      <h2 style={{ color: 'var(--text-main)', marginBottom: '1rem' }}>Account Settings</h2>
      
      <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h3 style={{ color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <User size={18} /> Profile Information
        </h3>
        {role !== 'admin' && (
          <div style={{ padding: '12px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-danger)', borderRadius: '8px', fontSize: '0.9rem' }}>
            You are viewing in Read-Only mode. Switch to Admin role in the top header to edit profile information.
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Full Name</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              readOnly={role !== 'admin'} 
              style={{ width: '100%', padding: '12px', background: 'var(--bg-hover-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', opacity: role !== 'admin' ? 0.7 : 1 }} 
            />
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Email Address</label>
            <input 
              type="email" 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              readOnly={role !== 'admin'} 
              style={{ width: '100%', padding: '12px', background: 'var(--bg-hover-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', opacity: role !== 'admin' ? 0.7 : 1 }} 
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1rem' }}>
          <button 
            onClick={handleSave}
            disabled={role !== 'admin'}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '10px 20px', 
              background: isSaved ? 'var(--accent-success)' : 'var(--accent-primary)', 
              border: 'none', 
              borderRadius: '8px', 
              color: 'white', 
              cursor: role === 'admin' ? 'pointer' : 'not-allowed', 
              fontWeight: 500, 
              opacity: role === 'admin' ? 1 : 0.5,
              transition: 'all 0.3s'
            }}>
            {isSaved ? <><CheckCircle size={18} /> Updates Saved!</> : 'Save Updates'}
          </button>
        </div>

        <h3 style={{ color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Bell size={18} /> Notifications
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>Email Alerts</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Receive daily summaries</div>
          </div>
          <button style={{ padding: '6px 16px', background: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '20px', cursor: 'pointer' }}>Enabled</button>
        </div>
      </div>
    </div>
  );
};
