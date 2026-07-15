import { useEffect, useState } from 'react';
import AdminNavbar from './AdminNavbar';
import { adminGetAllLoans, adminGetAllTransactions } from "../services/api";
import { Link } from 'react-router-dom';

function AdminDashboard() {
  const [loans, setLoans] = useState([]);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    adminGetAllLoans().then(r => setLoans(r.data)).catch(() => {});
    adminGetAllTransactions().then(r => setTransactions(r.data)).catch(() => {});
  }, []);

  const pendingLoans = loans.filter(l => l.status === 'PENDING').length;
  const approvedLoans = loans.filter(l => l.status === 'APPROVED').length;
  const totalLoanAmount = loans.reduce((s, l) => s + (l.amount || 0), 0);

  const stats = [
    { label: 'Total Loans', value: loans.length, icon: '🏦', color: '#8b004f' },
    { label: 'Pending Loans', value: pendingLoans, icon: '⏳', color: '#f59e0b' },
    { label: 'Approved Loans', value: approvedLoans, icon: '✅', color: '#16a34a' },
    { label: 'Total Transactions', value: transactions.length, icon: '📋', color: '#2563eb' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f9', display: 'flex', flexDirection: 'column' }}>
      <AdminNavbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px', width: '100%' }}>

        {/* Welcome */}
        <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#2d2d4e)', color: 'white', borderRadius: '16px', padding: '28px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: '13px', opacity: 0.7 }}>Welcome back,</p>
            <h2 style={{ fontSize: '24px', fontWeight: 700 }}>Administrator</h2>
            <p style={{ fontSize: '12px', opacity: 0.6, marginTop: '4px' }}>
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '12px', opacity: 0.7 }}>Total Loan Portfolio</p>
            <p style={{ fontSize: '28px', fontWeight: 700 }}>₹{totalLoanAmount.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '24px' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', borderTop: `3px solid ${s.color}`, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', fontWeight: 600 }}>{s.label}</p>
                <p style={{ fontSize: '28px', fontWeight: 700, color: '#1a1a2e', marginTop: '4px' }}>{s.value}</p>
              </div>
              <span style={{ fontSize: '28px' }}>{s.icon}</span>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
          <Link to="/admin/loans" style={{ textDecoration: 'none' }}>
            <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', border: '1.5px solid #f0f0f0', cursor: 'pointer', transition: 'all 0.2s' }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>🏦</div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1a1a2e' }}>Manage Loans</h3>
              <p style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>Approve or reject loan applications</p>
              <div style={{ marginTop: '16px', background: '#fff0f7', color: '#8b004f', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, display: 'inline-block' }}>
                {pendingLoans} Pending
              </div>
            </div>
          </Link>
          <Link to="/admin/transactions" style={{ textDecoration: 'none' }}>
            <div style={{ background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', border: '1.5px solid #f0f0f0', cursor: 'pointer', transition: 'all 0.2s' }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>📋</div>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1a1a2e' }}>Monitor Transactions</h3>
              <p style={{ fontSize: '13px', color: '#888', marginTop: '4px' }}>View all transactions across platform</p>
              <div style={{ marginTop: '16px', background: '#dbeafe', color: '#2563eb', padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: 700, display: 'inline-block' }}>
                {transactions.length} Total
              </div>
            </div>
          </Link>
        </div>

        {/* Recent Loans */}
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div style={{ background: '#f8f9fa', padding: '16px 24px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '4px', height: '20px', background: '#8b004f', borderRadius: '2px' }}></div>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a2e' }}>Recent Loan Applications</h3>
            </div>
            <Link to="/admin/loans" style={{ fontSize: '12px', color: '#8b004f', fontWeight: 600, textDecoration: 'none' }}>View All</Link>
          </div>
          {loans.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>No loan applications found</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: '#f8f9fa' }}>
                  <th style={{ textAlign: 'left', padding: '12px 20px', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase' }}>Loan ID</th>
                  <th style={{ textAlign: 'left', padding: '12px 20px', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase' }}>Customer</th>
                  <th style={{ textAlign: 'left', padding: '12px 20px', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase' }}>Type</th>
                  <th style={{ textAlign: 'left', padding: '12px 20px', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase' }}>Amount</th>
                  <th style={{ textAlign: 'left', padding: '12px 20px', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {loans.slice(0, 5).map(l => (
                  <tr key={l.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                    <td style={{ padding: '14px 20px', fontSize: '11px', fontFamily: 'monospace', color: '#2563eb' }}>{l.loanId}</td>
                    <td style={{ padding: '14px 20px', fontSize: '13px', color: '#555' }}>{l.email}</td>
                    <td style={{ padding: '14px 20px', fontSize: '13px', color: '#555' }}>{l.loanType}</td>
                    <td style={{ padding: '14px 20px', fontSize: '13px', fontWeight: 700 }}>₹{l.amount?.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '14px 20px' }}>
                      <span className={`badge ${l.status === 'APPROVED' ? 'badge-success' : l.status === 'REJECTED' ? 'badge-danger' : 'badge-pending'}`}>
                        {l.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;