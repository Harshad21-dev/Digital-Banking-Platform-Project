import { useEffect, useState } from 'react';
import AdminNavbar from './AdminNavbar';
import { adminGetAllTransactions } from "../services/api";

function AdminTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    adminGetAllTransactions().then(r => setTransactions(r.data)).catch(() => {});
  }, []);

  const filtered = transactions.filter(t =>
    search === '' ||
    t.transactionId?.toLowerCase().includes(search.toLowerCase()) ||
    t.email?.toLowerCase().includes(search.toLowerCase())
  );

  const totalAmount = transactions.reduce((s, t) => s + (t.amount || 0), 0);

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f9', display: 'flex', flexDirection: 'column' }}>
      <AdminNavbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px', width: '100%' }}>
        <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#2d2d4e)', color: 'white', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 700 }}>Transaction Monitoring</h1>
          <p style={{ fontSize: '13px', opacity: 0.75, marginTop: '4px' }}>Monitor all transactions across the platform</p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Total Transactions', value: transactions.length, color: '#1a1a2e' },
            { label: 'Successful', value: transactions.filter(t => t.status === 'SUCCESS').length, color: '#16a34a' },
            { label: 'Total Volume', value: `₹${totalAmount.toLocaleString('en-IN')}`, color: '#8b004f' },
          ].map((s, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', borderTop: `3px solid ${s.color}` }}>
              <p style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', fontWeight: 600 }}>{s.label}</p>
              <p style={{ fontSize: '24px', fontWeight: 700, color: s.color, marginTop: '4px' }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 24px', background: '#f8f9fa', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '4px', height: '20px', background: '#1a1a2e', borderRadius: '2px' }}></div>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a2e' }}>All Transactions</h3>
            </div>
            <input type="text" placeholder="Search by ID or email..." value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ padding: '8px 14px', border: '1.5px solid #ddd', borderRadius: '8px', fontSize: '13px', outline: 'none', width: '260px' }} />
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
              <p style={{ fontSize: '40px', marginBottom: '12px' }}>📭</p>
              <p>No transactions found</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead style={{ background: '#f8f9fa' }}>
                  <tr>
                    {['Txn ID', 'Customer', 'From', 'To', 'Amount', 'Type', 'Status', 'Date'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase', borderBottom: '1px solid #eee' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(t => (
                    <tr key={t.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                      <td style={{ padding: '12px 16px', fontSize: '11px', fontFamily: 'monospace', color: '#2563eb' }}>{t.transactionId}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: '#555' }}>{t.email}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: '#555' }}>{t.fromAccount}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: '#555' }}>{t.toAccount}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: 700, color: '#dc2626' }}>₹{t.amount?.toLocaleString('en-IN')}</td>
                      <td style={{ padding: '12px 16px' }}><span className="badge badge-info">{t.type}</span></td>
                      <td style={{ padding: '12px 16px' }}><span className="badge badge-success">{t.status}</span></td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: '#888' }}>{t.createdAt?.split('T')[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div style={{ padding: '12px 24px', background: '#f8f9fa', borderTop: '1px solid #eee', fontSize: '12px', color: '#888' }}>
            Showing {filtered.length} of {transactions.length} transactions
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminTransactions;