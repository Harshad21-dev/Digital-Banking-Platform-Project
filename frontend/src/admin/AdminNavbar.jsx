import { Link, useNavigate, useLocation } from 'react-router-dom';

function AdminNavbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminEmail');
    navigate('/admin/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <>
      <div className="top-bar">
        <span>Digital Bank — Admin Portal</span>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <span>{localStorage.getItem('adminEmail')}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div className="navbar" style={{ borderBottomColor: '#1a1a2e' }}>
        <div className="logo">
          <div className="logo-icon" style={{ background: '#1a1a2e' }}>AD</div>
          <div className="logo-text">
            <h2>Digital Bank</h2>
            <p style={{ color: '#1a1a2e' }}>Admin Portal</p>
          </div>
        </div>
        <div className="nav-links">
          {[
            { to: '/admin/dashboard', label: 'Dashboard' },
            { to: '/admin/loans', label: 'Loans' },
            { to: '/admin/transactions', label: 'Transactions' },
          ].map(l => (
            <Link key={l.to} to={l.to} className={isActive(l.to)}
              style={{ borderBottomColor: location.pathname === l.to ? '#1a1a2e' : 'transparent', color: location.pathname === l.to ? '#1a1a2e' : '#555' }}>
              {l.label}
            </Link>
          ))}
        </div>
        <button className="logout-btn" style={{ background: '#1a1a2e' }} onClick={handleLogout}>Logout</button>
      </div>
    </>
  );
}

export default AdminNavbar;