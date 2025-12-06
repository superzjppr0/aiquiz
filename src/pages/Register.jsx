import React, { useMemo, useEffect, useState } from 'react';
import { api } from '../services/api';
import { useI18n } from '../i18n';

const Register = ({ setCurrentPage }) => {
  const { t } = useI18n();
  const [username, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [role, setRole] = useState('student');
  const [dob, setDob] = useState('');
  const [subscribe, setSubscribe] = useState(false);

  const age = useMemo(() => {
    if (!dob) return null;
    const birth = new Date(dob);
    const now = new Date();
    let a = now.getFullYear() - birth.getFullYear();
    const m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) a--;
    return a;
  }, [dob]);

  useEffect(() => { if (age !== null && age < 18) setRole('student'); }, [age]);

  const validatePassword = (pwd) => {
    if (pwd.length < 6) return 'Password phải ít nhất 6 ký tự';
    if (!/[^A-Za-z0-9]/.test(pwd)) return 'Password phải chứa ít nhất 1 ký tự đặc biệt';
    if (!(/[A-Z]/.test(pwd) || /\d/.test(pwd))) return 'Password phải chứa ít nhất 1 chữ in hoa hoặc 1 chữ số';
    return null;
  };

  const handleRegister = async () => {
    if (password !== repeatPassword) { alert(t('PasswordsDoNotMatch') || 'Passwords do not match'); return; }
    const pwError = validatePassword(password); if (pwError) { alert(pwError); return; }
    const computedRole = age !== null && age < 18 ? 'student' : role;
    try {
      const data = await api.register({ username, email, password, role: computedRole, dob });
      if (data.error) throw new Error(data.error);
      alert(t('RegistrationSuccessful') || data.message || 'Registration successful!');
      if (setCurrentPage) setCurrentPage('login');
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <i className="bi bi-person-plus-fill"></i>
          <span>Create account</span>
        </div>
        <div className="grid-2">
          <div className="form-group"><label>Your Name</label><input value={username} onChange={(e)=>setName(e.target.value)} /></div>
          <div className="form-group"><label>Your Email</label><input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
          <div className="form-group"><label>Date of birth</label><input type="date" value={dob} onChange={(e)=>setDob(e.target.value)} /></div>
          <div className="form-group"><label>Role</label>
            <select value={role} onChange={(e)=>setRole(e.target.value)}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <div className="form-group"><label>Password</label><input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} /></div>
          <div className="form-group"><label>Repeat Password</label><input type="password" value={repeatPassword} onChange={(e)=>setRepeatPassword(e.target.value)} /></div>
          <div className="form-check"><input type="checkbox" checked={subscribe} onChange={(e)=>setSubscribe(e.target.checked)} /> <span>Subscribe updates</span></div>
        </div>
        <div className="auth-actions"><button className="btn btn-primary" onClick={handleRegister}><i className="bi bi-person-plus-fill"></i> Register</button></div>
        <div className="auth-footer">
          Already have an account? <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('login'); }}>Sign In</a>
        </div>
      </div>
    </div>
  );
}

export default Register;
