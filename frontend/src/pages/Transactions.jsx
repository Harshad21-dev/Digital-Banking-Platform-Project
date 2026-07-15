import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getTransactions } from '../services/api';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getTransactions()
      .then(r => { setTransactions(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const filtered = transactions
    .filter(t => filter === 'ALL' || t.type === filter)
    .filter(t => search === '' ||
      t.transactionId?.toLowerCase().includes(search.toLowerCase()) ||
      t.description?.toLowerCase().includes(search.toLowerCase()) ||
      t.fromAccount?.toLowerCase().includes(search.toLowerCase()) ||
      t.toAccount?.toLowerCase().includes(search.toLowerCase())
    );

  const totalDebit = transactions.reduce((s, t) => s + (t.amount || 0), 0);
  const successful = transactions.filter(t => t.status === 'SUCCESS').length;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">
          <div className="page-banner">
            <h1>Transaction History</h1>
            <p>View and track all your transactions</p>
          </div>

          {/* Stats */}
          <div className="stat-cards" style={{ marginTop: '24px' }}>
            {[
              { label: 'Total Transactions', value: transactions.length, icon: '📋', color: '#8b004f' },
              { label: 'Total Debited', value: `₹${totalDebit.toLocaleString('en-IN')}`, icon: '💸', color: '#dc2626' },
              { label: 'Successful', value: successful, icon: '✅', color: '#16a34a' },
              { label: 'This Month', value: transactions.filter(t => t.createdAt?.startsWith(new Date().toISOString().slice(0, 7))).length, icon: '📅', color: '#2563eb' },
            ].map((s, i) => (
              <div key={i} className="stat-card" style={{ borderTopColor: s.color }}>
                <div>
                  <div className="label">{s.label}</div>
                  <div className="value" style={{ fontSize: '20px' }}>{s.value}</div>
                </div>
                <div className="stat-icon">{s.icon}</div>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div style={{ background: 'white', borderRadius: '12px', padding: '16px 20px', marginTop: '24px', marginBottom: '0', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['ALL', 'TRANSFER', 'CREDIT', 'DEBIT'].map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  style={{ padding: '8px 16px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '12px', fontWeight: 600, background: filter === f ? '#8b004f' : '#f0f0f0', color: filter === f ? 'white' : '#555', transition: 'all 0.2s' }}>
                  {f}
                </button>
              ))}
            </div>
            <input type="text" placeholder="Search by ID, account or description..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={{ marginLeft: 'auto', padding: '9px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '13px', outline: 'none', width: '300px' }} />
          </div>

          {/* Table */}
          <div className="data-table-box" style={{ marginTop: '16px' }}>
            {loading ? (
              <div style={{ textAlign: 'center', padding: '60px' }}>
                <div className="spinner"></div>
                <p style={{ color: '#888', fontSize: '14px' }}>Loading transactions...</p>
              </div>
            ) : filtered.length === 0 ? (
              <div className="empty-state">
                <div className="e-icon">📭</div>
                <p>No transactions found</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Transaction ID</th>
                      <th>From Account</th>
                      <th>To Account</th>
                      <th>Description</th>
                      <th style={{ textAlign: 'right' }}>Amount</th>
                      <th>Type</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map(t => (
                      <tr key={t.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: '11px', color: '#2563eb' }}>{t.transactionId}</td>
                        <td style={{ fontSize: '12px' }}>{t.fromAccount}</td>
                        <td style={{ fontSize: '12px' }}>{t.toAccount}</td>
                        <td>{t.description || '—'}</td>
                        <td style={{ textAlign: 'right', fontWeight: 700, color: '#dc2626' }}>₹{t.amount?.toLocaleString('en-IN')}</td>
                        <td><span className="badge badge-info">{t.type}</span></td>
                        <td><span className={`badge ${t.status === 'SUCCESS' ? 'badge-success' : 'badge-danger'}`}>{t.status}</span></td>
                        <td style={{ color: '#888', fontSize: '12px' }}>{t.createdAt?.split('T')[0]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div style={{ padding: '12px 20px', background: '#f8f9fa', borderTop: '1px solid #eee', fontSize: '12px', color: '#888' }}>
                  Showing {filtered.length} of {transactions.length} transactions
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Transactions;