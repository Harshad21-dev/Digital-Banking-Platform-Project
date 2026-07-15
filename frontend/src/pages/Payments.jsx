import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { makePayment, getPayments, transfer, getAccounts } from '../services/api';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [accounts, setAccounts] = useState([]);
  const [activeTab, setActiveTab] = useState('transfer');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [transferForm, setTransferForm] = useState({ fromAccount: '', toAccount: '', amount: '', description: '' });
  const [billForm, setBillForm] = useState({ paymentType: 'ELECTRICITY', beneficiary: '', amount: '', description: '' });

  useEffect(() => {
    getPayments().then(r => setPayments(r.data)).catch(() => {});
    getAccounts().then(r => setAccounts(r.data)).catch(() => {});
  }, []);

  const handleTransfer = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await transfer({ ...transferForm, amount: parseFloat(transferForm.amount) });
      setSuccess(`₹${parseFloat(transferForm.amount).toLocaleString('en-IN')} transferred successfully!`);
      setTransferForm({ fromAccount: '', toAccount: '', amount: '', description: '' });
    } catch { setError('Transfer failed. Please check the details.'); }
    finally { setLoading(false); }
  };

  const handleBillPay = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      await makePayment({ ...billForm, amount: parseFloat(billForm.amount) });
      setPayments(prev => [...prev]);
      getPayments().then(r => setPayments(r.data)).catch(() => {});
      setSuccess(`Payment of ₹${parseFloat(billForm.amount).toLocaleString('en-IN')} to ${billForm.beneficiary} successful!`);
      setBillForm({ paymentType: 'ELECTRICITY', beneficiary: '', amount: '', description: '' });
    } catch { setError('Payment failed. Please try again.'); }
    finally { setLoading(false); }
  };

  const billCategories = [
    { type: 'ELECTRICITY', label: 'Electricity', icon: '⚡' },
    { type: 'WATER', label: 'Water', icon: '💧' },
    { type: 'GAS', label: 'Gas', icon: '🔥' },
    { type: 'RECHARGE', label: 'Recharge', icon: '📱' },
    { type: 'BROADBAND', label: 'Broadband', icon: '🌐' },
    { type: 'DTH', label: 'DTH', icon: '📺' },
    { type: 'INSURANCE', label: 'Insurance', icon: '🛡️' },
    { type: 'BILL', label: 'Other', icon: '📄' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">
          <div className="page-banner">
            <h1>Payments & Transfers</h1>
            <p>Transfer money and pay your bills in one place</p>
          </div>

          {success && <div className="alert alert-success" style={{ marginTop: '16px' }}>✅ {success}</div>}
          {error && <div className="alert alert-error" style={{ marginTop: '16px' }}>⚠️ {error}</div>}

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '0', background: 'white', borderRadius: '12px', padding: '4px', marginTop: '24px', marginBottom: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', width: 'fit-content' }}>
            {[{ key: 'transfer', label: '↔️ Fund Transfer' }, { key: 'bills', label: '📄 Bill Payments' }, { key: 'history', label: '📋 History' }].map(tab => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                style={{ padding: '10px 20px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: 600, background: activeTab === tab.key ? '#8b004f' : 'transparent', color: activeTab === tab.key ? 'white' : '#555', transition: 'all 0.2s' }}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Fund Transfer */}
          {activeTab === 'transfer' && (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
              <div className="form-card">
                <div className="form-card-header"><h3>Fund Transfer</h3></div>
                <div className="form-card-body">
                  <form onSubmit={handleTransfer}>
                    <div className="form-group">
                      <label>From Account *</label>
                      <select value={transferForm.fromAccount} onChange={e => setTransferForm({ ...transferForm, fromAccount: e.target.value })} required>
                        <option value="">-- Select Debit Account --</option>
                        {accounts.map(a => <option key={a.id} value={a.accountNumber}>{a.accountNumber} | {a.accountType} | ₹{a.balance?.toLocaleString('en-IN')}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Beneficiary Account Number *</label>
                      <input type="text" value={transferForm.toAccount} onChange={e => setTransferForm({ ...transferForm, toAccount: e.target.value })} required placeholder="Enter account number" />
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Amount (₹) *</label>
                        <input type="number" value={transferForm.amount} onChange={e => setTransferForm({ ...transferForm, amount: e.target.value })} required min="1" placeholder="0.00" />
                      </div>
                      <div className="form-group">
                        <label>Remarks</label>
                        <input type="text" value={transferForm.description} onChange={e => setTransferForm({ ...transferForm, description: e.target.value })} placeholder="Optional" />
                      </div>
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="action-btn" disabled={loading}>{loading ? 'Processing...' : 'TRANSFER NOW'}</button>
                      <button type="button" className="secondary-btn" onClick={() => setTransferForm({ fromAccount: '', toAccount: '', amount: '', description: '' })}>Clear</button>
                    </div>
                  </form>
                </div>
              </div>
              <div>
                <div style={{ background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', marginBottom: '16px' }}>
                  <h4 style={{ fontSize: '13px', fontWeight: 700, color: '#1a1a2e', marginBottom: '12px' }}>Transfer Limits</h4>
                  {[['IMPS', 'Up to ₹5,00,000'], ['NEFT', 'Up to ₹10,00,000'], ['RTGS', '₹2,00,000 & above']].map(([k, v]) => (
                    <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f0f0f0', fontSize: '12px' }}>
                      <span style={{ fontWeight: 600, color: '#555' }}>{k}</span>
                      <span style={{ color: '#888' }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: '#fff8e1', border: '1px solid #ffd54f', borderRadius: '12px', padding: '16px', fontSize: '12px', color: '#7c6000' }}>
                  <p><strong>⚠️ Important:</strong> Verify beneficiary details before transferring. Transactions cannot be reversed.</p>
                </div>
              </div>
            </div>
          )}

          {/* Bill Payments */}
          {activeTab === 'bills' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: '#1a1a2e', marginBottom: '16px' }}>Select Category</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '20px' }}>
                  {billCategories.map(cat => (
                    <button key={cat.type} onClick={() => setBillForm({ ...billForm, paymentType: cat.type })}
                      style={{ padding: '14px 8px', border: `1.5px solid ${billForm.paymentType === cat.type ? '#8b004f' : '#eee'}`, borderRadius: '10px', background: billForm.paymentType === cat.type ? '#fff0f7' : 'white', cursor: 'pointer', textAlign: 'center', transition: 'all 0.2s' }}>
                      <div style={{ fontSize: '24px', marginBottom: '6px' }}>{cat.icon}</div>
                      <div style={{ fontSize: '11px', fontWeight: 600, color: billForm.paymentType === cat.type ? '#8b004f' : '#555' }}>{cat.label}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-card">
                <div className="form-card-header"><h3>Make Payment</h3></div>
                <div className="form-card-body">
                  <form onSubmit={handleBillPay}>
                    <div className="form-group">
                      <label>Beneficiary / Provider *</label>
                      <input type="text" value={billForm.beneficiary} onChange={e => setBillForm({ ...billForm, beneficiary: e.target.value })} required placeholder="e.g. MSEDCL, Jio, Airtel" />
                    </div>
                    <div className="form-group">
                      <label>Amount (₹) *</label>
                      <input type="number" value={billForm.amount} onChange={e => setBillForm({ ...billForm, amount: e.target.value })} required min="1" placeholder="0.00" />
                    </div>
                    <div className="form-group">
                      <label>Reference / Consumer No.</label>
                      <input type="text" value={billForm.description} onChange={e => setBillForm({ ...billForm, description: e.target.value })} placeholder="Optional" />
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="action-btn" disabled={loading}>{loading ? 'Processing...' : 'PAY NOW'}</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* History */}
          {activeTab === 'history' && (
            <div className="data-table-box">
              <div className="table-header">
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <div className="bar"></div>
                  <h3>Payment History</h3>
                </div>
              </div>
              {payments.length === 0 ? (
                <div className="empty-state"><div className="e-icon">📄</div><p>No payments found</p></div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Payment ID</th>
                      <th>Type</th>
                      <th>Beneficiary</th>
                      <th>Amount</th>
                      <th>Status</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {payments.map(p => (
                      <tr key={p.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: '11px', color: '#2563eb' }}>{p.paymentId}</td>
                        <td>{p.paymentType}</td>
                        <td>{p.beneficiary}</td>
                        <td style={{ fontWeight: 700, color: '#dc2626' }}>₹{p.amount?.toLocaleString('en-IN')}</td>
                        <td><span className="badge badge-success">{p.status}</span></td>
                        <td style={{ color: '#888', fontSize: '12px' }}>{p.createdAt?.split('T')[0]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Payments;