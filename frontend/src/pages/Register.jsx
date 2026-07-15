import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/api';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', mobile: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(form);
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data || 'Registration failed. Please try again.');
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
        <Link to="/login" style={{ fontSize: '13px', color: '#8b004f', fontWeight: 600, textDecoration: 'none' }}>
          Already a customer? Login →
        </Link>
      </div>

      <div className="auth-banner">
        <h1>Open a New Account</h1>
        <p>Join millions of happy customers today</p>
      </div>

      <div style={{ maxWidth: '700px', margin: '40px auto', padding: '0 20px' }}>
        <div className="auth-form-box" style={{ width: '100%' }}>
          <div className="auth-form-header">
            <h2>Customer Registration</h2>
            <p>Fill in your details to get started</p>
          </div>
          <div className="auth-form-body">
            {error && <div className="alert alert-error">⚠️ {error}</div>}
            {success && <div className="alert alert-success">✅ {success}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Enter your full name" />
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input type="text" name="mobile" value={form.mobile} onChange={handleChange} required placeholder="10-digit mobile number" />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="Enter your email" />
                </div>
                <div className="form-group">
                  <label>Password *</label>
                  <input type="password" name="password" value={form.password} onChange={handleChange} required placeholder="Create a strong password" />
                </div>
              </div>
              <div style={{ background: '#f9f9f9', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', fontSize: '12px', color: '#777' }}>
                By registering, you agree to Digital Bank's Terms & Conditions and Privacy Policy.
              </div>
              <button type="submit" className="form-submit-btn" disabled={loading}>
                {loading ? 'Creating Account...' : 'REGISTER NOW'}
              </button>
            </form>
            <div className="auth-link">
              Already have an account? <Link to="/login">Login Here</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Register;