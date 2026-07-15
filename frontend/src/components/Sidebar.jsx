import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'active' : '';

  const items = [
    { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
    { to: '/accounts', icon: '💳', label: 'Accounts' },
    { to: '/transfer', icon: '↔️', label: 'Transfer' },
    { to: '/transactions', icon: '📋', label: 'Transactions' },
    { to: '/payments', icon: '💸', label: 'Payments' },
    { to: '/loans', icon: '🏦', label: 'Loans' },
    { to: '/investments', icon: '📈', label: 'Investments' },
    { to: '/profile', icon: '👤', label: 'Profile' },
  ];

  return (
    <div className="sidebar">
      <h3>Main Menu</h3>
      {items.map(item => (
        <li key={item.to}>
          <Link to={item.to} className={isActive(item.to)}>
            <span>{item.icon}</span>
            {item.label}
          </Link>
        </li>
      ))}
    </div>
  );
}

export default Sidebar;