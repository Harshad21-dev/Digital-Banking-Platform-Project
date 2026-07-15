import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin } from "../services/api";

function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await adminLogin(form);
      if (res.data.role !== 'ADMIN') {
        setError('Access denied. Admin credentials required.');
        return;
      }
      localStorage.setItem('adminToken', res.data.token);
      localStorage.setItem('adminEmail', res.data.email);
      navigate('/admin/dashboard');
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a2e', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ width: '60px', height: '60px', background: '#8b004f', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '24px', fontWeight: 700, color: 'white' }}>AD</div>
          <h1 style={{ color: 'white', fontSize: '24px', fontWeight: 700 }}>Admin Portal</h1>
          <p style={{ color: '#888', fontSize: '13px', marginTop: '4px' }}>Digital Banking Platform</p>
        </div>

        <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden' }}>
          <div style={{ background: '#1a1a2e', padding: '16px 24px' }}>
            <h2 style={{ color: 'white', fontSize: '15px', fontWeight: 700 }}>Administrator Login</h2>
          </div>
          <div style={{ padding: '28px 24px' }}>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Admin Email</label>
                <input type="email" value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required placeholder="Enter admin email" />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input type="password" value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  required placeholder="Enter password" />
              </div>
              <button type="submit" className="form-submit-btn"
                style={{ background: '#1a1a2e' }} disabled={loading}>
                {loading ? 'Logging in...' : 'LOGIN AS ADMIN'}
              </button>
            </form>
          </div>
        </div>
        <p style={{ color: '#555', fontSize: '12px', textAlign: 'center', marginTop: '16px' }}>
          © 2024 Digital Bank Ltd. Admin Access Only.
        </p>
      </div>
    </div>
  );
}

export default AdminLogin;