import "../pages/Pages.css";

function Services() {
  return (
    <div className="services-box">
      <h2>Banking Services</h2>

      <div className="service-cards">
        <div className="service-card">
          <h3>💳 Cards</h3>
          <p>Manage Debit & Credit Cards</p>
        </div>

        <div className="service-card">
          <h3>💸 Payments</h3>
          <p>UPI, NEFT, RTGS & Bill Payments</p>
        </div>

        <div className="service-card">
          <h3>🏦 Loans</h3>
          <p>Personal, Home & Vehicle Loans</p>
        </div>

        <div className="service-card">
          <h3>📈 Investments</h3>
          <p>FD, RD & Wealth Management</p>
        </div>

        <div className="service-card">
          <h3>👤 Profile</h3>
          <p>Manage Customer Profile</p>
        </div>

        <div className="service-card">
          <h3>🔔 Notifications</h3>
          <p>Transaction Alerts & Updates</p>
        </div>
      </div>
    </div>
  );
}

export default Services;