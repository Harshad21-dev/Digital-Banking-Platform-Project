import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

function Investments() {
  const products = [
    { icon: '🏦', title: 'Fixed Deposit', rate: '7.25% p.a.', desc: 'Safe & guaranteed returns', min: '₹10,000', tenure: '7 days to 10 years' },
    { icon: '🔁', title: 'Recurring Deposit', rate: '6.75% p.a.', desc: 'Save monthly, grow steadily', min: '₹500/month', tenure: '6 months to 10 years' },
    { icon: '📈', title: 'Mutual Funds', rate: '12-18% CAGR*', desc: 'Market-linked wealth growth', min: '₹500 SIP', tenure: 'Flexible' },
    { icon: '🛡️', title: 'Life Insurance', rate: 'Tax benefits', desc: 'Secure your family\'s future', min: '₹5,000/year', tenure: '10 to 30 years' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">
          <div className="page-banner">
            <h1>Investments & Wealth</h1>
            <p>Grow your money with smart investment options</p>
          </div>

          <div style={{ margin: '24px 0 16px' }}>
            <div className="section-header">
              <div className="bar"></div>
              <h3>Investment Products</h3>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '20px' }}>
            {products.map((p, i) => (
              <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '28px', boxShadow: '0 2px 10px rgba(0,0,0,0.06)', border: '1.5px solid #f0f0f0', transition: 'all 0.2s' }}>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ fontSize: '40px', background: '#fff0f7', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{p.icon}</div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#1a1a2e' }}>{p.title}</h3>
                    <p style={{ fontSize: '20px', fontWeight: 700, color: '#8b004f', margin: '4px 0' }}>{p.rate}</p>
                    <p style={{ fontSize: '13px', color: '#777' }}>{p.desc}</p>
                  </div>
                </div>
                <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid #f0f0f0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div>
                    <p style={{ fontSize: '11px', color: '#888', fontWeight: 600, textTransform: 'uppercase' }}>Min. Investment</p>
                    <p style={{ fontSize: '13px', fontWeight: 700, color: '#333', marginTop: '2px' }}>{p.min}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '11px', color: '#888', fontWeight: 600, textTransform: 'uppercase' }}>Tenure</p>
                    <p style={{ fontSize: '13px', fontWeight: 700, color: '#333', marginTop: '2px' }}>{p.tenure}</p>
                  </div>
                </div>
                <button className="action-btn" style={{ width: '100%', marginTop: '16px' }}>Invest Now</button>
              </div>
            ))}
          </div>

          <div style={{ background: '#fff8e1', border: '1px solid #ffd54f', borderRadius: '12px', padding: '16px 20px', marginTop: '24px', fontSize: '12px', color: '#7c6000' }}>
            *Returns are indicative and not guaranteed. Mutual fund investments are subject to market risks. Please read all scheme related documents carefully.
          </div>
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Investments;