import { Link } from 'react-router-dom';

function Home() {
  const features = [
    { icon: '🔒', title: 'Secure Banking', desc: '256-bit SSL encryption for all transactions' },
    { icon: '📱', title: '24x7 Access', desc: 'Bank anytime, anywhere from any device' },
    { icon: '⚡', title: 'Instant Transfers', desc: 'IMPS, NEFT, RTGS in seconds' },
    { icon: '💳', title: 'All-in-One', desc: 'Accounts, loans, payments & more' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f4f6f9' }}>
      {/* Header */}
      <div className="auth-header">
        <div className="logo">
          <div className="logo-icon">DB</div>
          <div className="logo-text">
            <h2>Digital Bank</h2>
            <p>Badhte Ka Naam</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link to="/login"><button className="secondary-btn">Login</button></Link>
          <Link to="/register"><button className="action-btn">Open Account</button></Link>
        </div>
      </div>

      {/* Hero */}
      <div className="home-hero">
        <h1>Welcome to Digital Bank</h1>
        <p>Experience secure, smart and seamless banking — built for the modern customer</p>
        <div className="home-buttons">
          <Link to="/login"><button className="btn-primary">Login to Net Banking</button></Link>
          <Link to="/register"><button className="btn-outline">Open New Account</button></Link>
        </div>
      </div>

      {/* Notice */}
      <div className="home-notice">
        🔐 Digital Bank will never ask for your password, OTP or card details over phone or email.
      </div>

      {/* Features */}
      <div className="home-features">
        {features.map((f, i) => (
          <div key={i} className="feature-card">
            <div className="icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="footer">
        © 2024 Digital Bank Ltd. All Rights Reserved. | Privacy Policy | Terms & Conditions
      </div>
    </div>
  );
}

export default Home;