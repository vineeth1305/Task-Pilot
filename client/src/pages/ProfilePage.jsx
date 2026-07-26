import { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const ProfilePage = ({ user, setUser }) => {
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const res = await axios.put(`${API_URL}/auth/profile`, form, { headers: { Authorization: `Bearer ${token}` } });
      setUser(res.data.user);
      setMessage('Profile updated successfully');
    } catch (err) {
      setMessage('Failed to update profile');
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Profile</h2>
          <p>Manage your personal workspace identity.</p>
        </div>
      </div>

      <div className="card profile-card">
        <div className="profile-hero">
          <div className="profile-avatar">{user?.name?.[0] || 'U'}</div>
          <div>
            <h3>{user?.name}</h3>
            <p>{user?.email}</p>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="profile-form">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
          <button className="btn" type="submit">Update Profile</button>
          {message ? <p className="success-text">{message}</p> : null}
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
