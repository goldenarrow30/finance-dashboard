import React from 'react';
import { TrendingUp, TrendingDown, Wallet, DollarSign, ArrowUpRight, ArrowDownRight, Lightbulb } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useFinance } from '../context/FinanceContext';

const COLORS = ['#6366f1', '#a855f7', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'];

export const Dashboard = () => {
  const { transactions, dashboardStats } = useFinance();
  const { totalIncome, totalExpense, balance, savings, categoryData, insightMessage } = dashboardStats();

  // Basic mock revenue data for time-based chart
  // In a real app, this would be computed by grouping transactions by month.
  const revenueData = [
    { name: 'Jan', income: 4000, expense: 2400 },
    { name: 'Feb', income: 3000, expense: 1398 },
    { name: 'Mar', income: 2000, expense: 3800 },
    { name: 'Apr', income: 2780, expense: 3908 },
    { name: 'May', income: 1890, expense: 1800 },
    { name: 'Jun', income: 2390, expense: 1900 },
    { name: 'Jul', income: totalIncome, expense: totalExpense },
  ];

  return (
    <>
      <div className="dashboard-grid animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="glass-panel stat-card">
          <div className="stat-header">
            <span>Total Balance</span>
            <DollarSign size={18} className="text-success" />
          </div>
          <div className="stat-value">${balance.toFixed(2)}</div>
          <div className="stat-change positive"><ArrowUpRight size={14} /> Tracking</div>
        </div>
        
        <div className="glass-panel stat-card">
          <div className="stat-header">
            <span>Total Income</span>
            <TrendingUp size={18} className="text-success" />
          </div>
          <div className="stat-value">${totalIncome.toFixed(2)}</div>
          <div className="stat-change positive"><ArrowUpRight size={14} /> +Income</div>
        </div>

        <div className="glass-panel stat-card">
          <div className="stat-header">
            <span>Total Expenses</span>
            <TrendingDown size={18} className="text-danger" />
          </div>
          <div className="stat-value">${totalExpense.toFixed(2)}</div>
          <div className="stat-change negative"><ArrowDownRight size={14} /> -Expense</div>
        </div>

        <div className="glass-panel stat-card" style={{ position: 'relative', overflow: 'hidden' }}>
          <div className="stat-header">
            <span>Total Savings</span>
            <Wallet size={18} style={{ color: 'var(--accent-primary)' }} />
          </div>
          <div className="stat-value">${savings.toFixed(2)}</div>
          <div className="stat-change positive"><ArrowUpRight size={14} /> Estimated 20%</div>
        </div>
      </div>

      {/* Insights Section */}
      <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'linear-gradient(90deg, rgba(99,102,241,0.1) 0%, rgba(168,85,247,0.1) 100%)', animationDelay: '0.25s' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Lightbulb size={20} color="var(--accent-warning)" />
        </div>
        <div>
          <h3 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>AI Financial Insight</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{insightMessage}</p>
        </div>
      </div>

      <div className="charts-grid animate-fade-in" style={{ animationDelay: '0.3s' }}>
        {/* Main Chart */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <h2>Income vs Expenses (Trend)</h2>
          <div style={{ flex: 1, minHeight: '300px', marginTop: '1rem' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--text-muted)" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(val) => `$${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '12px', color: 'var(--text-main)' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
                <Area type="monotone" dataKey="income" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                <Area type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Doughnut Chart */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 style={{ alignSelf: 'flex-start' }}>Spend by Category</h2>
          <div style={{ width: '100%', flex: 1, minHeight: '200px' }}>
            {categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '12px', color: 'var(--text-main)' }}
                    itemStyle={{ color: 'var(--text-main)' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
               <div style={{ height: '250px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>No expense data</div>
            )}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%' }}>
            {categoryData.map((item, index) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: COLORS[index % COLORS.length] }}></div>
                <span style={{ color: 'var(--text-muted)' }}>{item.name}</span>
                <span style={{ marginLeft: 'auto', fontWeight: 600 }}>${item.value.toFixed(0)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
