import React, { useState } from 'react';
import { api } from '../services/api';
import { useI18n } from '../i18n';

const Login = ({ setCurrentPage }) => {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const data = await api.login({ email, password });
      if (data.error) {
        setError(data.error);
      } else {
        setError('');
        localStorage.setItem('userId', String(data.user.user_id));
        localStorage.setItem('username', data.user.username);
        localStorage.setItem('userRole', data.user.role);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // ⭐ LƯU AVATAR VÀO LOCALSTORAGE
        if (data.user.avatar) {
          localStorage.setItem('userAvatar', data.user.avatar);
        }
        
        alert(t('LoginSuccessful') || 'Login successful!');
        if (setCurrentPage) setCurrentPage('dashboard');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(t('FailedToConnect') || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <i className="bi bi-lightning-charge-fill"></i>
          <span>QuizMaker</span>
        </div>
        <h1>Welcome back</h1>
        <p className="text-muted">Sign in to continue</p>

        <div className="form-group">
          <label>Email address</label>
          <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <div className="auth-actions">
          <button className="btn btn-primary" onClick={handleLogin}>
            <i className="bi bi-box-arrow-in-right"></i> Login
          </button>
          {error && <p className="text-danger mt-2">{error}</p>}
        </div>
        <div className="auth-footer">
          Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('register'); }}>Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
