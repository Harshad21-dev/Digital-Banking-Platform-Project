import { useEffect, useState } from 'react';
import AdminNavbar from './AdminNavbar';
import { adminGetAllLoans, adminUpdateLoanStatus } from "../services/api";

function AdminLoans() {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [filter, setFilter] = useState('ALL');

  useEffect(() => { fetchLoans(); }, []);
  const fetchLoans = () => adminGetAllLoans().then(r => setLoans(r.data)).catch(() => {});

  const handleUpdateStatus = async (loanId, status) => {
    setLoading(true);
    try {
      await adminUpdateLoanStatus(loanId, status);
      setSuccess(`Loan ${status.toLowerCase()} successfully!`);
      fetchLoans();
      setTimeout(() => setSuccess(''), 3000);
    } catch { alert('Failed to update loan status'); }
    finally { setLoading(false); }
  };

  const filtered = filter === 'ALL' ? loans : loans.filter(l => l.status === filter);

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f9', display: 'flex', flexDirection: 'column' }}>
      <AdminNavbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px', width: '100%' }}>
        <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#2d2d4e)', color: 'white', borderRadius: '12px', padding: '24px', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 700 }}>Loan Management</h1>
          <p style={{ fontSize: '13px', opacity: 0.75, marginTop: '4px' }}>Review and approve/reject loan applications</p>
        </div>

        {success && <div className="alert alert-success" style={{ marginBottom: '16px' }}>✅ {success}</div>}

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px', marginBottom: '24px' }}>
          {[
            { label: 'Total', value: loans.length, color: '#1a1a2e' },
            { label: 'Pending', value: loans.filter(l => l.status === 'PENDING').length, color: '#f59e0b' },
            { label: 'Approved', value: loans.filter(l => l.status === 'APPROVED').length, color: '#16a34a' },
            { label: 'Rejected', value: loans.filter(l => l.status === 'REJECTED').length, color: '#dc2626' },
          ].map((s, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '16px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', textAlign: 'center', borderTop: `3px solid ${s.color}` }}>
              <p style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', fontWeight: 600 }}>{s.label}</p>
              <p style={{ fontSize: '28px', fontWeight: 700, color: s.color, marginTop: '4px' }}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Filter */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              style={{ padding: '8px 18px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, background: filter === f ? '#1a1a2e' : 'white', color: filter === f ? 'white' : '#555', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              {f}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', color: '#888' }}>
              <p style={{ fontSize: '40px', marginBottom: '12px' }}>🏦</p>
              <p>No loan applications found</p>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: '#f8f9fa' }}>
                <tr>
                  {['Loan ID', 'Customer Email', 'Type', 'Amount', 'Tenure', 'Rate', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase', borderBottom: '1px solid #eee' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(l => (
                  <tr key={l.id} style={{ borderBottom: '1px solid #f5f5f5' }}>
                    <td style={{ padding: '14px 16px', fontSize: '11px', fontFamily: 'monospace', color: '#2563eb' }}>{l.loanId}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: '#555' }}>{l.email}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', fontWeight: 600 }}>{l.loanType}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', fontWeight: 700 }}>₹{l.amount?.toLocaleString('en-IN')}</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: '#555' }}>{l.tenureMonths}m</td>
                    <td style={{ padding: '14px 16px', fontSize: '13px', color: '#555' }}>{l.interestRate}%</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span className={`badge ${l.status === 'APPROVED' ? 'badge-success' : l.status === 'REJECTED' ? 'badge-danger' : 'badge-pending'}`}>
                        {l.status}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      {l.status === 'PENDING' && (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button onClick={() => handleUpdateStatus(l.loanId, 'APPROVED')} disabled={loading}
                            style={{ background: '#16a34a', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 700 }}>
                            ✓ Approve
                          </button>
                          <button onClick={() => handleUpdateStatus(l.loanId, 'REJECTED')} disabled={loading}
                            style={{ background: '#dc2626', color: 'white', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', fontWeight: 700 }}>
                            ✗ Reject
                          </button>
                        </div>
                      )}
                      {l.status !== 'PENDING' && (
                        <span style={{ fontSize: '12px', color: '#888' }}>No actions</span>
                      )}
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

export default AdminLoans;