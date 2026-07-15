import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { getProfile, updateProfile } from '../services/api';

function Profile() {
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({ name: '', mobile: '', address: '', city: '', state: '', pincode: '', dateOfBirth: '', gender: '' });
  const email = localStorage.getItem('email') || '';

  useEffect(() => {
    getProfile().then(r => { setProfile(r.data); setForm(r.data); }).catch(() => setEditing(true));
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await updateProfile(form);
      setProfile(res.data);
      setSuccess('Profile updated successfully!');
      setEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch { alert('Failed to update profile'); }
    finally { setLoading(false); }
  };

  const fields = [
    { label: 'Full Name', key: 'name', icon: '👤' },
    { label: 'Email Address', key: 'email', value: email, icon: '📧' },
    { label: 'Mobile Number', key: 'mobile', icon: '📱' },
    { label: 'Date of Birth', key: 'dateOfBirth', icon: '🎂' },
    { label: 'Gender', key: 'gender', icon: '⚧' },
    { label: 'Address', key: 'address', icon: '🏠' },
    { label: 'City', key: 'city', icon: '🏙️' },
    { label: 'State', key: 'state', icon: '📍' },
    { label: 'PIN Code', key: 'pincode', icon: '🔢' },
    { label: 'KYC Status', key: 'kycStatus', icon: '✅' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <div className="layout" style={{ flex: 1 }}>
        <Sidebar />
        <div className="content">
          <div className="page-banner">
            <h1>My Profile</h1>
            <p>Manage your personal information and KYC</p>
          </div>

          {success && <div className="alert alert-success" style={{ marginTop: '16px' }}>✅ {success}</div>}

          {/* Profile Header */}
          <div className="profile-header-card" style={{ marginTop: '24px' }}>
            <div className="profile-avatar">
              {(profile?.name || email)[0]?.toUpperCase()}
            </div>
            <div className="profile-info" style={{ flex: 1 }}>
              <h2>{profile?.name || 'Update your profile'}</h2>
              <p>{email}</p>
              <div className="profile-tags">
                <span className={`badge ${profile?.kycStatus === 'VERIFIED' ? 'badge-success' : 'badge-pending'}`}>
                  KYC: {profile?.kycStatus || 'PENDING'}
                </span>
                <span className="badge badge-info">CUSTOMER</span>
              </div>
            </div>
            {!editing && (
              <button className="action-btn" onClick={() => setEditing(true)}>Edit Profile</button>
            )}
          </div>

          {/* KYC Warning */}
          {profile?.kycStatus !== 'VERIFIED' && (
            <div style={{ background: '#fff8e1', border: '1px solid #ffd54f', borderRadius: '10px', padding: '14px 18px', marginTop: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '20px' }}>⚠️</span>
              <div>
                <p style={{ fontWeight: 700, fontSize: '13px', color: '#7c6000' }}>KYC Verification Pending</p>
                <p style={{ fontSize: '12px', color: '#9a7700', marginTop: '2px' }}>Complete your KYC to unlock all banking features including higher transaction limits.</p>
              </div>
            </div>
          )}

          {/* Profile Details */}
          <div className="form-card" style={{ marginTop: '24px' }}>
            <div className="form-card-header">
              <div className="section-header" style={{ marginBottom: 0 }}>
                <div className="bar"></div>
                <h3>Personal Information</h3>
              </div>
            </div>
            <div className="form-card-body" style={{ padding: 0 }}>
              {editing ? (
                <div style={{ padding: '24px' }}>
                  <form onSubmit={handleSubmit}>
                    <div className="form-row">
                      {[
                        { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Enter full name' },
                        { name: 'mobile', label: 'Mobile Number', type: 'text', placeholder: 'Enter mobile' },
                        { name: 'dateOfBirth', label: 'Date of Birth', type: 'date', placeholder: '' },
                        { name: 'address', label: 'Address', type: 'text', placeholder: 'House/Street' },
                        { name: 'city', label: 'City', type: 'text', placeholder: 'Enter city' },
                        { name: 'state', label: 'State', type: 'text', placeholder: 'Enter state' },
                        { name: 'pincode', label: 'PIN Code', type: 'text', placeholder: '6-digit PIN' },
                      ].map(f => (
                        <div key={f.name} className="form-group">
                          <label>{f.label}</label>
                          <input type={f.type} name={f.name} value={form[f.name] || ''} onChange={handleChange} placeholder={f.placeholder} />
                        </div>
                      ))}
                      <div className="form-group">
                        <label>Gender</label>
                        <select name="gender" value={form.gender || ''} onChange={handleChange}>
                          <option value="">Select Gender</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-actions">
                      <button type="submit" className="action-btn" disabled={loading}>{loading ? 'Saving...' : 'SAVE CHANGES'}</button>
                      <button type="button" className="secondary-btn" onClick={() => setEditing(false)}>Cancel</button>
                    </div>
                  </form>
                </div>
              ) : (
                <div className="profile-grid">
                  {fields.map(f => (
                    <div key={f.key} className="profile-item">
                      <div className="pi-icon">{f.icon}</div>
                      <div>
                        <div className="pi-label">{f.label}</div>
                        <div className="pi-value">{f.value || profile?.[f.key] || '—'}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="footer">© 2024 Digital Bank Ltd. All Rights Reserved.</div>
    </div>
  );
}

export default Profile;