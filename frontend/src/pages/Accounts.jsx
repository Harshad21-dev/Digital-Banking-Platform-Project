import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getAccounts, createAccount } from '../services/api';

function Accounts() {
  const [accounts, setAccounts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [accountType, setAccountType] = useState('SAVINGS');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  useEffect(() => { fetchAccounts(); }, []);
  const fetchAccounts = () => getAccounts().then(r => setAccounts(r.data)).catch(() => {});

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createAccount({ accountType });
      setSuccess('Account opened successfully!');
      setShowForm(false);
      fetchAccounts();
      setTimeout(() => setSuccess(''), 3000);
    } catch { alert('Failed to create account'); }
    finally { setLoading(false); }
  };

  const totalBalance = accounts.reduce((s, a) => s + (a.balance || 0), 0);
  const gradients = ['linear-gradient(135deg,#8b004f,#c2006e)', 'linear-gradient(135deg,#1e40af,#3b82f6)', 'linear-gradient(135deg,#065f46,#10b981)'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">
          <div className="page-banner">
            <h1>My Accounts</h1>
            <p>Manage all your bank accounts</p>
          </div>

          {success && <div className="alert alert-success" style={{ marginTop: '16px' }}>✅ {success}</div>}

          {/* Stats */}
          <div className="stat-cards" style={{ marginTop: '24px', gridTemplateColumns: 'repeat(3,1fr)' }}>
            <div className="stat-card">
              <div><div className="label">Total Balance</div><div className="value">₹{totalBalance.toLocaleString('en-IN')}</div></div>
              <div className="stat-icon">💰</div>
            </div>
            <div className="stat-card">
              <div><div className="label">Total Accounts</div><div className="value">{accounts.length}</div></div>
              <div className="stat-icon">💳</div>
            </div>
            <div className="stat-card">
              <div><div className="label">Active</div><div className="value">{accounts.filter(a => a.status === 'ACTIVE').length}</div></div>
              <div className="stat-icon">✅</div>
            </div>
          </div>

          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '24px 0 16px' }}>
            <div className="section-header" style={{ marginBottom: 0 }}>
              <div className="bar"></div>
              <h3>Account List</h3>
            </div>
            <button className="action-btn" onClick={() => setShowForm(!showForm)}>+ Open New Account</button>
          </div>

          {/* Form */}
          {showForm && (
            <div className="form-card">
              <div className="form-card-header">
                <h3>Open New Account</h3>
                <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: '#888' }}>✕</button>
              </div>
              <div className="form-card-body">
                <form onSubmit={handleCreate} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
                  <div className="form-group" style={{ flex: 1, marginBottom: 0 }}>
                    <label>Account Type</label>
                    <select value={accountType} onChange={e => setAccountType(e.target.value)}>
                      <option value="SAVINGS">Savings Account</option>
                      <option value="CURRENT">Current Account</option>
                      <option value="FIXED_DEPOSIT">Fixed Deposit</option>
                      <option value="RECURRING_DEPOSIT">Recurring Deposit</option>
                    </select>
                  </div>
                  <button type="submit" className="action-btn" disabled={loading}>{loading ? 'Opening...' : 'Open Account'}</button>
                  <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button>
                </form>
              </div>
            </div>
          )}

          {/* Accounts */}
          {accounts.length === 0 ? (
            <div className="data-table-box">
              <div className="empty-state">
                <div className="e-icon">💳</div>
                <p>No accounts found. Open your first account to get started.</p>
                <button className="action-btn" onClick={() => setShowForm(true)}>Open Account</button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '20px' }}>
              {accounts.map((a, i) => (
                <div key={a.id} style={{ background: gradients[i % gradients.length], borderRadius: '16px', padding: '24px', color: 'white', position: 'relative', overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
                  <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }}></div>
                  <div style={{ marginBottom: '20px', position: 'relative', zIndex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <p style={{ fontSize: '10px', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px' }}>{a.accountType} Account</p>
                        <div style={{ background: 'rgba(255,255,255,0.15)', width: '36px', height: '36px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '12px', marginTop: '8px' }}>DB</div>
                      </div>
                      <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>{a.status}</span>
                    </div>
                  </div>
                  <p style={{ fontFamily: 'monospace', fontSize: '13px', opacity: 0.75, marginBottom: '16px', position: 'relative', zIndex: 1, letterSpacing: '2px' }}>
                    {a.accountNumber?.replace(/(.{4})/g, '$1 ').trim()}
                  </p>
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <p style={{ fontSize: '11px', opacity: 0.7 }}>Available Balance</p>
                    <p style={{ fontSize: '26px', fontWeight: 700, marginTop: '2px' }}>₹{a.balance?.toLocaleString('en-IN')}</p>
                  </div>
                  <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.2)', fontSize: '11px', opacity: 0.6, position: 'relative', zIndex: 1 }}>
                    Since {a.createdAt?.split('T')[0]}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Accounts;