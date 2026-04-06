import React, { useState } from 'react';
import { CreditCard, Plus, X, Trash2 } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

export const Cards = () => {
  const { cards, addCard, deleteCard, role } = useFinance();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCard, setNewCard] = useState({ name: '', number: '', expiry: '' });

  const handleSave = (e) => {
    e.preventDefault();
    if(newCard.number.length >= 4) {
      addCard({
        name: newCard.name,
        last4: newCard.number.slice(-4),
        expiry: newCard.expiry
      });
      setIsModalOpen(false);
      setNewCard({ name: '', number: '', expiry: '' });
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ color: 'var(--text-main)', margin: 0 }}>My Cards</h2>
      </div>
      
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        {cards.map((card, i) => (
          <div key={card.id || i} style={{ width: '350px', height: '220px', borderRadius: '20px', background: i % 2 === 0 ? 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)' : 'var(--bg-card)', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--glass-shadow)', position: 'relative', overflow: 'hidden', border: i % 2 !== 0 ? '1px solid var(--border-color)' : 'none' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 2 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: i % 2 === 0 ? 'white' : 'var(--text-main)', fontWeight: 600, fontSize: '1.2rem', letterSpacing: '2px' }}>CASHNOVA</span>
                {role === 'admin' && (
                  <Trash2 size={16} onClick={() => deleteCard(card.id)} style={{ color: i % 2 === 0 ? 'rgba(255,255,255,0.7)' : 'var(--text-muted)', cursor: 'pointer' }} />
                )}
              </div>
              <CreditCard color={i % 2 === 0 ? 'white' : 'var(--text-main)'} size={28} />
            </div>
            <div style={{ position: 'relative', zIndex: 2 }}>
              <div style={{ color: i % 2 === 0 ? 'white' : 'var(--text-main)', fontSize: '1.4rem', letterSpacing: '4px', marginBottom: '1rem', fontFamily: 'monospace' }}>
                **** **** **** {card.last4}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: i % 2 === 0 ? 'rgba(255,255,255,0.8)' : 'var(--text-muted)', fontSize: '0.9rem' }}>
                <span style={{ textTransform: 'uppercase' }}>{card.name}</span>
                <span>{card.expiry}</span>
              </div>
            </div>
            {i % 2 === 0 && (
              <>
                <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
                <div style={{ position: 'absolute', bottom: '-80px', left: '-20px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}></div>
              </>
            )}
          </div>
        ))}

        {role === 'admin' && (
          <div className="glass-panel" onClick={() => setIsModalOpen(true)} style={{ width: '350px', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', cursor: 'pointer', borderStyle: 'dashed' }}>
            <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--bg-hover-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Plus size={24} color="var(--text-main)" />
            </div>
            <span style={{ color: 'var(--text-main)', fontWeight: 500 }}>Add New Card</span>
          </div>
        )}
        {role !== 'admin' && (
          <div className="glass-panel" style={{ width: '350px', height: '220px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', cursor: 'not-allowed', borderStyle: 'dashed', opacity: 0.5 }}>
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>Admin Only: Cannot add cards.</span>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="glass-panel" style={{ width: '400px', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ margin: 0, color: 'var(--text-main)' }}>Add Payment Method</h2>
              <X size={24} color="var(--text-muted)" style={{ cursor: 'pointer' }} onClick={() => setIsModalOpen(false)} />
            </div>
            
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Name on Card</label>
                <input required type="text" value={newCard.name} onChange={e => setNewCard({...newCard, name: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--bg-hover-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none' }} placeholder="e.g., Nova User" />
              </div>
              <div>
                <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Card Number</label>
                <input required type="text" minLength={16} maxLength={16} value={newCard.number} onChange={e => setNewCard({...newCard, number: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--bg-hover-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none', letterSpacing: '2px' }} placeholder="1234567890123456" />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>Expiry (MM/YY)</label>
                  <input required type="text" value={newCard.expiry} onChange={e => setNewCard({...newCard, expiry: e.target.value})} style={{ width: '100%', padding: '10px', background: 'var(--bg-hover-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none' }} placeholder="12/26" />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', display: 'block' }}>CVV</label>
                  <input required type="password" maxLength={4} style={{ width: '100%', padding: '10px', background: 'var(--bg-hover-subtle)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', outline: 'none' }} placeholder="123" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setIsModalOpen(false)} style={{ flex: 1, padding: '10px 16px', background: 'transparent', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', cursor: 'pointer', transition: 'background 0.2s' }}>Cancel</button>
                <button type="submit" style={{ flex: 1, padding: '10px 16px', background: 'var(--accent-primary)', border: 'none', borderRadius: '8px', color: 'white', cursor: 'pointer', fontWeight: 500, transition: 'background 0.2s' }}>Add Card</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
