import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await login(form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('email', res.data.email);
      navigate('/dashboard');
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-header">
        <div className="logo">
          <div className="logo-icon">DB</div>
          <div className="logo-text">
            <h2>Digital Bank</h2>
            <p>Badhte Ka Naam</p>
          </div>
        </div>
        <div style={{ fontSize: '13px', color: '#777' }}>📞 1800-XXX-XXXX | ⏰ 24x7 Support</div>
      </div>

      <div className="auth-banner">
        <h1>Net Banking Login</h1>
        <p>Secure access to your banking portal</p>
      </div>

      <div className="auth-body">
        <div className="auth-form-box">
          <div className="auth-form-header">
            <h2>Customer Login</h2>
            <p>Enter your credentials to continue</p>
          </div>
          <div className="auth-form-body">
            {error && <div className="alert alert-error">⚠️ {error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="Enter your email" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter your password"
                    style={{ paddingRight: '40px' }}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)}
                    style={{ position: 'absolute', right: '12px', top: '10px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, fontSize: '16px' }}>
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>
              <button type="submit" className="form-submit-btn" disabled={loading}>
                {loading ? 'Signing In...' : 'LOGIN'}
              </button>
            </form>
            <div className="auth-link">
              New customer? <Link to="/register">Register Here</Link>
            </div>
          </div>
        </div>

        <div className="auth-info">
          <h3>Why Digital Bank Net Banking?</h3>
          <div className="info-cards">
            {[
              { icon: '🔒', title: 'Bank-Grade Security', desc: '256-bit SSL encryption protects every transaction' },
              { icon: '📱', title: 'Mobile Ready', desc: 'Access from any device, anytime, anywhere' },
              { icon: '⚡', title: 'Instant Transfers', desc: 'IMPS transfers processed in under 30 seconds' },
              { icon: '💳', title: 'Complete Banking', desc: 'Accounts, loans, investments and payments in one place' },
            ].map((item, i) => (
              <div key={i} className="info-card">
                <div className="icon">{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="security-notice">
            <p>⚠️ <strong>Security Notice:</strong> Digital Bank will never ask for your password, OTP, or card details over phone or email. Always login from the official website only.</p>
          </div>
        </div>
      </div>

      <div className="footer">
        © 2024 Digital Bank Ltd. All Rights Reserved. | Privacy Policy | Terms & Conditions
      </div>
    </div>
  );
}

export default Login;