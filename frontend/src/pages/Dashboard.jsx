import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getAccounts, getTransactions, getLoans } from '../services/api';

function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loans, setLoans] = useState([]);
  const email = localStorage.getItem('email') || '';
  const firstName = email.split('@')[0];

  useEffect(() => {
    getAccounts().then(r => setAccounts(r.data)).catch(() => {});
    getTransactions().then(r => setTransactions(r.data)).catch(() => {});
    getLoans().then(r => setLoans(r.data)).catch(() => {});
  }, []);

  const totalBalance = accounts.reduce((s, a) => s + (a.balance || 0), 0);

  const quickActions = [
    { to: '/payments', icon: '↔️', label: 'Transfer', bg: '#fff0f7' },
    { to: '/accounts', icon: '💳', label: 'Accounts', bg: '#eff6ff' },
    { to: '/payments', icon: '📄', label: 'Pay Bills', bg: '#f0fdf4' },
    { to: '/loans', icon: '🏦', label: 'Apply Loan', bg: '#faf5ff' },
    { to: '/accounts', icon: '📋', label: 'Statement', bg: '#fff7ed' },
    { to: '/profile', icon: '👤', label: 'Profile', bg: '#f0fdfa' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">

          {/* Welcome */}
          <div className="welcome-banner">
            <div>
              <p style={{ fontSize: '13px', opacity: 0.8 }}>Good day,</p>
              <h2 style={{ textTransform: 'capitalize' }}>{firstName}</h2>
              <p style={{ fontSize: '12px', opacity: 0.7, marginTop: '4px' }}>
                Last login: {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
              </p>
            </div>
            <div className="total">
              <p>Total Portfolio Value</p>
              <h3>₹{totalBalance.toLocaleString('en-IN')}</h3>
            </div>
          </div>

          {/* Stats */}
          <div className="stat-cards">
            {[
              { label: 'Total Balance', value: `₹${totalBalance.toLocaleString('en-IN')}`, icon: '💰' },
              { label: 'Accounts', value: accounts.length, icon: '💳' },
              { label: 'Transactions', value: transactions.length, icon: '📋' },
              { label: 'Loans', value: loans.length, icon: '🏦' },
            ].map((s, i) => (
              <div key={i} className="stat-card">
                <div>
                  <div className="label">{s.label}</div>
                  <div className="value">{s.value}</div>
                </div>
                <div className="stat-icon">{s.icon}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="quick-section">
            <div className="section-header">
              <div className="bar"></div>
              <h3>Quick Actions</h3>
            </div>
            <div className="quick-grid">
              {quickActions.map((a, i) => (
                <Link key={i} to={a.to} className="quick-btn">
                  <div className="q-icon" style={{ background: a.bg }}>{a.icon}</div>
                  <span>{a.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
            {/* Accounts */}
            <div className="data-table-box">
              <div className="table-header">
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <div className="bar"></div>
                  <h3>My Accounts</h3>
                </div>
                <Link to="/accounts" style={{ fontSize: '12px', color: '#8b004f', fontWeight: 600, textDecoration: 'none' }}>View All</Link>
              </div>
              <div style={{ padding: '16px' }}>
                {accounts.length === 0 ? (
                  <div className="empty-state">
                    <div className="e-icon">💳</div>
                    <p>No accounts found</p>
                    <Link to="/accounts"><button className="action-btn" style={{ fontSize: '12px', padding: '8px 16px' }}>Open Account</button></Link>
                  </div>
                ) : accounts.map((a) => (
                  <div key={a.id} className="account-card-new" style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
                      <div>
                        <p style={{ fontSize: '10px', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px' }}>{a.accountType}</p>
                        <p style={{ fontFamily: 'monospace', fontSize: '12px', marginTop: '4px', opacity: 0.8 }}>{a.accountNumber}</p>
                      </div>
                      <span style={{ background: 'rgba(255,255,255,0.2)', padding: '3px 10px', borderRadius: '20px', fontSize: '11px' }}>{a.status}</span>
                    </div>
                    <div style={{ position: 'relative', zIndex: 1 }}>
                      <p style={{ fontSize: '11px', opacity: 0.7 }}>Available Balance</p>
                      <p style={{ fontSize: '22px', fontWeight: 700 }}>₹{a.balance?.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Transactions */}
            <div className="data-table-box">
              <div className="table-header">
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <div className="bar"></div>
                  <h3>Recent Transactions</h3>
                </div>
                <Link to="/payments" style={{ fontSize: '12px', color: '#8b004f', fontWeight: 600, textDecoration: 'none' }}>View All</Link>
              </div>
              {transactions.length === 0 ? (
                <div className="empty-state">
                  <div className="e-icon">📭</div>
                  <p>No transactions yet</p>
                </div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>Description</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.slice(0, 6).map(t => (
                      <tr key={t.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: '11px', color: '#2563eb' }}>{t.transactionId}</td>
                        <td>{t.description || t.type}</td>
                        <td style={{ fontWeight: 700, color: '#dc2626' }}>₹{t.amount?.toLocaleString('en-IN')}</td>
                        <td><span className="badge badge-success">{t.status}</span></td>
                        <td style={{ color: '#888', fontSize: '12px' }}>{t.createdAt?.split('T')[0]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Dashboard;