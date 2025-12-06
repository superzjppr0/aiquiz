import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useI18n } from '../i18n';

const AdminPage = () => {
  const { t } = useI18n();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const data = await api.getUsersWithStats();
      setUsers(data);
      setError('');
    } catch (err) {
      setError('Failed to load users: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      const user = users.find(u => u.user_id === userId);
      await api.updateUser(userId, {
        username: user.username,
        email: user.email,
        dob: user.dob,
        role: newRole,
        avatar: user.avatar
      });
      setUsers(prev => prev.map(u => 
        u.user_id === userId ? { ...u, role: newRole } : u
      ));
      alert(t('ProfileUpdated') || 'Role updated successfully!');
    } catch (err) {
      alert('Failed to update role: ' + err.message);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm(t('ConfirmDelete') || 'Are you sure you want to delete this user?')) {
      return;
    }

    try {
      await api.deleteUser(userId);
      setUsers(prev => prev.filter(u => u.user_id !== userId));
      alert('User deleted successfully!');
    } catch (err) {
      alert('Failed to delete user: ' + err.message);
    }
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>👨‍💼 {t('AdminPanel') || 'Admin Panel'}</h1>
        <p className="dashboard-subtitle">{t('ManageUsers') || 'Manage users and their roles'}</p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <input
            type="text"
            className="form-control"
            placeholder={t('SearchUsers') || 'Search users...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ maxWidth: '400px' }}
          />
          <button className="btn btn-primary" onClick={loadUsers}>
            <i className="bi bi-arrow-clockwise"></i> {t('Refresh') || 'Refresh'}
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>{t('Avatar') || 'Avatar'}</th>
                  <th>{t('Username')}</th>
                  <th>{t('Email')}</th>
                  <th>{t('Role')}</th>
                  <th>📊 Quizzes</th>
                  <th>⏰ Last Activity</th>
                  <th>🔔 Status</th>
                  <th>{t('CreatedAt') || 'Joined'}</th>
                  <th>{t('Actions') || 'Actions'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map(user => (
                  <tr key={user.user_id}>
                    <td>{user.user_id}</td>
                    <td>
                      {user.avatar ? (
                        <img 
                          src={user.avatar} 
                          alt={user.username}
                          style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            objectFit: 'cover'
                          }}
                        />
                      ) : (
                        <div style={{
                          width: '40px',
                          height: '40px',
                          borderRadius: '50%',
                          background: '#e5e7eb',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <i className="bi bi-person"></i>
                        </div>
                      )}
                    </td>
                    <td><strong>{user.username}</strong></td>
                    <td>{user.email}</td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.user_id, e.target.value)}
                        style={{ width: '120px' }}
                      >
                        <option value="student">{t('Student') || 'Student'}</option>
                        <option value="teacher">{t('Teacher') || 'Teacher'}</option>
                      </select>
                    </td>
                    <td>
                      <span className="badge bg-primary" style={{ fontSize: '0.9rem' }}>
                        {user.quiz_count || 0}
                      </span>
                    </td>
                    <td>
                      {user.last_activity ? (
                        <small style={{ color: '#6b7280' }}>
                          {new Date(user.last_activity).toLocaleDateString()}
                        </small>
                      ) : (
                        <small style={{ color: '#9ca3af' }}>Never</small>
                      )}
                    </td>
                    <td>
                      {(() => {
                        const daysSinceActivity = user.last_activity 
                          ? Math.floor((Date.now() - new Date(user.last_activity).getTime()) / (1000 * 60 * 60 * 24))
                          : 999;
                        const isActive = daysSinceActivity <= 7;
                        return (
                          <span className={`badge ${isActive ? 'bg-success' : 'bg-secondary'}`}>
                            {isActive ? '🟢 Active' : '⚪ Inactive'}
                          </span>
                        );
                      })()}
                    </td>
                    <td>
                      <small style={{ color: '#6b7280' }}>
                        {new Date(user.created_at).toLocaleDateString()}
                      </small>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDeleteUser(user.user_id)}
                        title={t('Delete') || 'Delete'}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredUsers.length === 0 && (
              <div style={{ textAlign: 'center', padding: '40px', color: '#9ca3af' }}>
                <i className="bi bi-inbox" style={{ fontSize: '48px' }}></i>
                <p>{t('NoUsersFound') || 'No users found'}</p>
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: '2rem' }}>
          <div className="row g-3">
            <div className="col-md-3">
              <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', border: 'none' }}>
                <div className="card-body">
                  <h6 style={{ opacity: 0.9, marginBottom: '0.5rem' }}>{t('TotalUsers') || 'Total Users'}</h6>
                  <h2 style={{ margin: 0, fontWeight: 'bold' }}>{users.length}</h2>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white', border: 'none' }}>
                <div className="card-body">
                  <h6 style={{ opacity: 0.9, marginBottom: '0.5rem' }}>{t('Students') || 'Students'}</h6>
                  <h2 style={{ margin: 0, fontWeight: 'bold' }}>{users.filter(u => u.role === 'student').length}</h2>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white', border: 'none' }}>
                <div className="card-body">
                  <h6 style={{ opacity: 0.9, marginBottom: '0.5rem' }}>{t('Teachers') || 'Teachers'}</h6>
                  <h2 style={{ margin: 0, fontWeight: 'bold' }}>{users.filter(u => u.role === 'teacher').length}</h2>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white', border: 'none' }}>
                <div className="card-body">
                  <h6 style={{ opacity: 0.9, marginBottom: '0.5rem' }}>{t('ActiveUsers') || 'Active Users'}</h6>
                  <h2 style={{ margin: 0, fontWeight: 'bold' }}>
                    {users.filter(u => {
                      const daysSince = u.last_activity 
                        ? Math.floor((Date.now() - new Date(u.last_activity).getTime()) / (1000 * 60 * 60 * 24))
                        : 999;
                      return daysSince <= 7;
                    }).length}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
