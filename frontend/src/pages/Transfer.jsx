import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { transfer, getAccounts } from '../services/api';

function Transfer() {
  const [form, setForm] = useState({ fromAccount: '', toAccount: '', amount: '', description: '' });
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [txnId, setTxnId] = useState('');

  useEffect(() => { getAccounts().then(r => setAccounts(r.data)).catch(() => {}); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await transfer({ ...form, amount: parseFloat(form.amount) });
      setTxnId(res.data.transactionId);
      setSuccess(`₹${parseFloat(form.amount).toLocaleString('en-IN')} transferred successfully!`);
      setStep(3);
      setForm({ fromAccount: '', toAccount: '', amount: '', description: '' });
    } catch {
      setError('Transfer failed. Please verify the account details and try again.');
    } finally {
      setLoading(false);
    }
  };

  const selectedAccount = accounts.find(a => a.accountNumber === form.fromAccount);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">
          <div className="page-banner">
            <h1>Fund Transfer</h1>
            <p>Transfer money instantly to any bank account</p>
          </div>

          {/* Step Indicator */}
          <div className="steps" style={{ marginTop: '24px' }}>
            {[
              { n: 1, label: 'Enter Details' },
              { n: 2, label: 'Review' },
              { n: 3, label: 'Success' }
            ].map((s, i) => (
              <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: i < 2 ? 1 : 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', fontWeight: 700,
                    background: step > s.n ? '#16a34a' : step === s.n ? '#8b004f' : '#f0f0f0',
                    color: step >= s.n ? 'white' : '#888'
                  }}>
                    {step > s.n ? '✓' : s.n}
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: step >= s.n ? '#8b004f' : '#888' }}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && (
                  <div style={{ flex: 1, height: '2px', background: step > s.n ? '#16a34a' : '#eee', borderRadius: '2px', margin: '0 8px' }}></div>
                )}
              </div>
            ))}
          </div>

          {/* Success Screen */}
          {step === 3 && (
            <div style={{ background: 'white', borderRadius: '16px', padding: '60px', textAlign: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', marginTop: '16px' }}>
              <div style={{ width: '80px', height: '80px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '40px' }}>✅</div>
              <h3 style={{ fontSize: '22px', fontWeight: 700, color: '#1a1a2e', marginBottom: '8px' }}>Transfer Successful!</h3>
              <p style={{ color: '#777', marginBottom: '8px' }}>{success}</p>
              {txnId && <p style={{ fontFamily: 'monospace', fontSize: '13px', color: '#2563eb', background: '#dbeafe', padding: '8px 16px', borderRadius: '8px', display: 'inline-block', marginBottom: '24px' }}>Txn ID: {txnId}</p>}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button className="action-btn" onClick={() => setStep(1)}>New Transfer</button>
                <a href="/transactions" style={{ textDecoration: 'none' }}>
                  <button className="secondary-btn">View History</button>
                </a>
              </div>
            </div>
          )}

          {/* Form */}
          {step !== 3 && (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginTop: '16px' }}>
              <div className="form-card">
                <div className="form-card-header">
                  <div className="section-header" style={{ marginBottom: 0 }}>
                    <div className="bar"></div>
                    <h3>Transfer Details</h3>
                  </div>
                </div>
                <div className="form-card-body">
                  {error && <div className="alert alert-error">⚠️ {error}</div>}
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>From Account *</label>
                      <select name="fromAccount" value={form.fromAccount} onChange={handleChange} required>
                        <option value="">-- Select Debit Account --</option>
                        {accounts.map(a => (
                          <option key={a.id} value={a.accountNumber}>
                            {a.accountNumber} | {a.accountType} | ₹{a.balance?.toLocaleString('en-IN')}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Beneficiary Account Number *</label>
                      <input type="text" name="toAccount" value={form.toAccount}
                        onChange={handleChange} required placeholder="Enter account number" />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Amount (₹) *</label>
                        <input type="number" name="amount" value={form.amount}
                          onChange={handleChange} required min="1" placeholder="0.00" />
                      </div>
                      <div className="form-group">
                        <label>Remarks</label>
                        <input type="text" name="description" value={form.description}
                          onChange={handleChange} placeholder="Optional remarks" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="action-btn" disabled={loading}>
                        {loading ? 'Processing...' : 'TRANSFER NOW'}
                      </button>
                      <button type="button" className="secondary-btn"
                        onClick={() => setForm({ fromAccount: '', toAccount: '', amount: '', description: '' })}>
                        Clear
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* Side Info */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {selectedAccount && (
                  <div style={{ background: 'linear-gradient(135deg,#8b004f,#c2006e)', borderRadius: '16px', padding: '20px', color: 'white' }}>
                    <p style={{ fontSize: '11px', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '1px' }}>Debit Account</p>
                    <p style={{ fontFamily: 'monospace', fontSize: '13px', marginTop: '6px', opacity: 0.8 }}>{selectedAccount.accountNumber}</p>
                    <p style={{ fontSize: '11px', opacity: 0.7, marginTop: '4px' }}>{selectedAccount.accountType}</p>
                    <p style={{ fontSize: '24px', fontWeight: 700, marginTop: '12px' }}>₹{selectedAccount.balance?.toLocaleString('en-IN')}</p>
                    <p style={{ fontSize: '11px', opacity: 0.7, marginTop: '2px' }}>Available Balance</p>
                  </div>
                )}

                <div style={{ background: '#dbeafe', border: '1px solid #93c5fd', borderRadius: '12px', padding: '16px' }}>
                  <p style={{ fontSize: '13px', fontWeight: 700, color: '#1e40af', marginBottom: '10px' }}>Transfer Limits</p>
                  {[['IMPS', 'Up to ₹5,00,000'], ['NEFT', 'Up to ₹10,00,000'], ['RTGS', '₹2,00,000 & above']].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.06)', fontSize: '12px' }}>
                      <span style={{ fontWeight: 700, color: '#1e40af' }}>{k}</span>
                      <span style={{ color: '#3b82f6' }}>{v}</span>
                    </div>
                  ))}
                </div>

                <div style={{ background: '#fff8e1', border: '1px solid #ffd54f', borderRadius: '12px', padding: '16px', fontSize: '12px', color: '#7c6000' }}>
                  <p style={{ fontWeight: 700, marginBottom: '6px' }}>⚠️ Important Notice</p>
                  <p>Please verify beneficiary account details before transferring. Transactions cannot be reversed once processed.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Transfer;