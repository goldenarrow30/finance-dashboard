import React, { useState, useEffect, useRef } from 'react';
import { Search, Bell, User, Palette, Settings, LogOut, Shield, Eye, Menu } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const Header = ({ setActiveTab, isSidebarOpen, setIsSidebarOpen }) => {
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isRoleOpen, setIsRoleOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const roleRef = useRef(null);
  const themeRef = useRef(null);
  const profileRef = useRef(null);
  const { role, setRole, theme, setTheme, userProfile } = useFinance();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (themeRef.current && !themeRef.current.contains(event.target)) {
        setIsThemeOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (roleRef.current && !roleRef.current.contains(event.target)) {
        setIsRoleOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const themes = [
    { id: 'default', color: '#6366f1' },
    { id: 'emerald', color: '#10b981' },
    { id: 'sunset', color: '#ef4444' },
    { id: 'ocean', color: '#06b6d4' },
    { id: 'light', color: '#cbd5e1' }
  ];

  return (
    <header className="header animate-fade-in" style={{ animationDelay: '0.1s', position: 'relative', zIndex: 100 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          style={{ background: 'var(--bg-hover-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Menu size={24} />
        </button>
        <div>
          <h1>Dashboard Overview</h1>
          <p className="text-muted">Welcome back, User. You are viewing as an {role === 'admin' ? 'Administrator' : 'Read-Only Viewer'}.</p>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        
        {/* Theme Switcher Dropdown */}
        <div ref={themeRef} style={{ position: 'relative', zIndex: 50 }}>
          <button 
            onClick={() => setIsThemeOpen(!isThemeOpen)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 12px', color: 'var(--text-main)', cursor: 'pointer', transition: 'background 0.2s' }}
          >
            <Palette size={18} style={{ color: themes.find(t => t.id === theme)?.color || 'white' }} />
            <span style={{ textTransform: 'capitalize' }}>{theme}</span>
          </button>
          
          {isThemeOpen && (
            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 10, minWidth: '150px', boxShadow: 'var(--glass-shadow)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
              {themes.map(t => (
                <button
                  key={t.id}
                  onClick={() => { setTheme(t.id); setIsThemeOpen(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 12px', background: theme === t.id ? 'var(--bg-hover-subtle)' : 'transparent', border: 'none', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer', textAlign: 'left', textTransform: 'capitalize', transition: 'background 0.2s' }}
                >
                  <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: t.color }}></div>
                  {t.id}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Role Toggle */}
        <div ref={roleRef} style={{ position: 'relative', zIndex: 50 }}>
          <button 
            onClick={() => setIsRoleOpen(!isRoleOpen)}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: 'var(--bg-card)', color: 'var(--text-main)', border: '1px solid var(--border-color)', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s', textTransform: 'capitalize'
            }}
          >
            {role === 'admin' ? <Shield size={16} className="text-success" /> : <Eye size={16} className="text-muted" />}
            Role: {role}
          </button>
          
          {isRoleOpen && (
            <div className="animate-fade-in" style={{ position: 'absolute', top: '100%', right: 0, marginTop: '8px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 10, minWidth: '130px', boxShadow: 'var(--glass-shadow)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
              <button
                onClick={() => { setRole('viewer'); setIsRoleOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: role === 'viewer' ? 'var(--bg-hover-subtle)' : 'transparent', border: 'none', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' }}
              >
                <Eye size={16} style={{ color: role === 'viewer' ? 'var(--accent-primary)' : 'var(--text-muted)' }} /> Viewer
              </button>
              <button
                onClick={() => { setRole('admin'); setIsRoleOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 12px', background: role === 'admin' ? 'var(--bg-hover-subtle)' : 'transparent', border: 'none', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' }}
              >
                <Shield size={16} style={{ color: role === 'admin' ? 'var(--accent-success)' : 'var(--text-muted)' }} /> Admin
              </button>
            </div>
          )}
        </div>

        <div style={{ position: 'relative' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            placeholder="Search..." 
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '10px 16px 10px 40px', color: 'var(--text-main)', outline: 'none', width: '250px' }} 
          />
        </div>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-card)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Bell size={20} className="text-muted" />
        </div>
        <div ref={profileRef} style={{ position: 'relative' }}>
          <div onClick={() => setIsProfileOpen(!isProfileOpen)} style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
            <img 
              src="/user_avatar.png" 
              alt="User Profile" 
              style={{ 
                width: '40px', 
                height: '40px', 
                borderRadius: '50%', 
                objectFit: 'cover', 
                border: '2px solid var(--border-color)',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)' 
              }} 
            />
          </div>
          
          {isProfileOpen && (
            <div style={{ position: 'absolute', top: '100%', right: 0, marginTop: '12px', background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '12px', width: '220px', display: 'flex', flexDirection: 'column', zIndex: 10, boxShadow: 'var(--glass-shadow)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', overflow: 'hidden' }}>
              <div style={{ padding: '16px', borderBottom: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <span style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '1.05rem' }}>{userProfile?.name || 'Nova User'}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{userProfile?.email || 'hello@cashnova.io'}</span>
                <div style={{ marginTop: '8px', padding: '4px 8px', background: 'var(--bg-hover-subtle)', borderRadius: '6px', fontSize: '0.8rem', color: 'var(--accent-primary)', alignSelf: 'flex-start', textTransform: 'capitalize', fontWeight: 500 }}>
                  Role: {role}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', padding: '8px' }}>
                <button 
                  onClick={() => { if(setActiveTab) setActiveTab('settings'); setIsProfileOpen(false); }}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', background: 'transparent', border: 'none', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' }}
                >
                  <Settings size={16} /> Account Settings
                </button>
                <button style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', background: 'transparent', border: 'none', borderRadius: '8px', color: 'var(--accent-danger)', cursor: 'pointer', textAlign: 'left', transition: 'background 0.2s' }}>
                  <LogOut size={16} /> Log Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
