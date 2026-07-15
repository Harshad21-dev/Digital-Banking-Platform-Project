import { Link, useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = localStorage.getItem('email') || '';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('email');
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  const links = [
    { to: '/dashboard', label: 'Home' },
    { to: '/accounts', label: 'Accounts' },
    { to: '/payments', label: 'Payments' },
    { to: '/loans', label: 'Loans' },
    { to: '/investments', label: 'Investments' },
    { to: '/profile', label: 'Profile' },
  ];

  return (
    <>
      <div className="top-bar">
        <span>Welcome to Digital Banking Portal | 24x7 Support: 1800-XXX-XXXX</span>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <span>{email}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
      <div className="navbar">
        <div className="logo">
          <div className="logo-icon">DB</div>
          <div className="logo-text">
            <h2>Digital Bank</h2>
            <p>Net Banking</p>
          </div>
        </div>
        <div className="nav-links">
          {links.map(l => (
            <Link key={l.to} to={l.to} className={isActive(l.to)}>{l.label}</Link>
          ))}
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>
    </>
  );
}

export default Navbar;