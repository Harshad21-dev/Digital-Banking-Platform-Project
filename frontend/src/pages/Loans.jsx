import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getLoans, applyLoan } from '../services/api';

function Loans() {
  const [loans, setLoans] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({ loanType: 'HOME', amount: '', tenureMonths: '', purpose: '' });

  useEffect(() => { getLoans().then(r => setLoans(r.data)).catch(() => {}); }, []);
  const fetchLoans = () => getLoans().then(r => setLoans(r.data)).catch(() => {});
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await applyLoan({ ...form, amount: parseFloat(form.amount), tenureMonths: parseInt(form.tenureMonths) });
      setSuccess('Loan application submitted successfully!');
      setShowForm(false);
      setForm({ loanType: 'HOME', amount: '', tenureMonths: '', purpose: '' });
      fetchLoans();
      setTimeout(() => setSuccess(''), 4000);
    } catch { alert('Failed to apply for loan'); }
    finally { setLoading(false); }
  };

  const loanProducts = [
    { type: 'HOME', label: 'Home Loan', icon: '🏠', rate: '8.75%', desc: 'Own your dream home' },
    { type: 'CAR', label: 'Car Loan', icon: '🚗', rate: '9.25%', desc: 'Drive your dream car' },
    { type: 'PERSONAL', label: 'Personal Loan', icon: '💼', rate: '10.50%', desc: 'For all your needs' },
    { type: 'EDUCATION', label: 'Education Loan', icon: '🎓', rate: '9.00%', desc: 'Invest in your future' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">
          <div className="page-banner">
            <h1>Loans & Credit</h1>
            <p>Competitive rates, quick approval</p>
          </div>

          {success && <div className="alert alert-success" style={{ marginTop: '16px' }}>✅ {success}</div>}

          {/* Loan Products */}
          {!showForm && (
            <>
              <div style={{ margin: '24px 0 16px' }}>
                <div className="section-header">
                  <div className="bar"></div>
                  <h3>Our Loan Products</h3>
                </div>
              </div>
              <div className="product-grid">
                {loanProducts.map(p => (
                  <div key={p.type} className="product-card" onClick={() => { setForm({ ...form, loanType: p.type }); setShowForm(true); }}>
                    <div className="p-icon">{p.icon}</div>
                    <h4>{p.label}</h4>
                    <div className="p-rate">@ {p.rate} p.a.</div>
                    <div className="p-desc">{p.desc}</div>
                    <button className="apply-hover">Apply Now</button>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Application Form */}
          {showForm && (
            <div className="form-card" style={{ marginTop: '24px' }}>
              <div className="form-card-header">
                <h3>Loan Application Form</h3>
                <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', color: '#888' }}>✕</button>
              </div>
              <div className="form-card-body">
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Loan Type *</label>
                      <select name="loanType" value={form.loanType} onChange={handleChange}>
                        <option value="HOME">Home Loan</option>
                        <option value="CAR">Car Loan</option>
                        <option value="PERSONAL">Personal Loan</option>
                        <option value="EDUCATION">Education Loan</option>
                        <option value="BUSINESS">Business Loan</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Loan Amount (₹) *</label>
                      <input type="number" name="amount" value={form.amount} onChange={handleChange} required placeholder="Enter loan amount" />
                    </div>
                    <div className="form-group">
                      <label>Tenure (Months) *</label>
                      <input type="number" name="tenureMonths" value={form.tenureMonths} onChange={handleChange} required placeholder="e.g. 60, 120, 240" />
                    </div>
                    <div className="form-group">
                      <label>Purpose *</label>
                      <input type="text" name="purpose" value={form.purpose} onChange={handleChange} required placeholder="Purpose of loan" />
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="action-btn" disabled={loading}>{loading ? 'Submitting...' : 'SUBMIT APPLICATION'}</button>
                    <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* My Loans Table */}
          <div className="data-table-box" style={{ marginTop: '24px' }}>
            <div className="table-header">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div className="bar"></div>
                <h3>My Loan Applications</h3>
              </div>
              {!showForm && <button className="action-btn" style={{ fontSize: '12px', padding: '8px 16px' }} onClick={() => setShowForm(true)}>+ Apply for Loan</button>}
            </div>
            {loans.length === 0 ? (
              <div className="empty-state">
                <div className="e-icon">🏦</div>
                <p>No loan applications found</p>
                <button className="action-btn" onClick={() => setShowForm(true)}>Apply for a Loan</button>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Loan ID</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Tenure</th>
                    <th>Rate</th>
                    <th>Status</th>
                    <th>Applied On</th>
                  </tr>
                </thead>
                <tbody>
                  {loans.map(l => (
                    <tr key={l.id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '11px', color: '#2563eb' }}>{l.loanId}</td>
                      <td style={{ fontWeight: 600 }}>{l.loanType} Loan</td>
                      <td style={{ fontWeight: 700 }}>₹{l.amount?.toLocaleString('en-IN')}</td>
                      <td>{l.tenureMonths} months</td>
                      <td>{l.interestRate}% p.a.</td>
                      <td>
                        <span className={`badge ${l.status === 'APPROVED' ? 'badge-success' : l.status === 'REJECTED' ? 'badge-danger' : 'badge-pending'}`}>
                          {l.status}
                        </span>
                      </td>
                      <td style={{ color: '#888', fontSize: '12px' }}>{l.appliedAt?.split('T')[0]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Loans;