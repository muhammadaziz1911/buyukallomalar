
import React, { useState } from 'react';
// Import Link component to resolve naming errors in the JSX
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { User } from '../types';
import { ADMIN_CREDENTIALS } from '../constants';

interface Props {
  users: User[];
  setCurrentUser: (user: User) => void;
}

const Login: React.FC<Props> = ({ users, setCurrentUser }) => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const isAdminPortal = new URLSearchParams(location.search).get('admin') === 'true';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check Admin
    if (login === ADMIN_CREDENTIALS.login && password === ADMIN_CREDENTIALS.password) {
      const adminUser: User = {
        id: 'admin-1',
        firstName: 'Super',
        lastName: 'Admin',
        phone: '000',
        course: '-',
        group: '-',
        login: ADMIN_CREDENTIALS.login,
        role: 'admin',
        createdAt: new Date().toISOString()
      };
      setCurrentUser(adminUser);
      localStorage.setItem('namdtu_session', JSON.stringify(adminUser));
      navigate('/admin');
      return;
    }

    // Check User
    const foundUser = users.find(u => u.login === login && u.password === password);
    if (foundUser) {
      setCurrentUser(foundUser);
      localStorage.setItem('namdtu_session', JSON.stringify(foundUser));
      navigate('/dashboard');
    } else {
      setError('Login yoki parol noto\'g\'ri!');
    }
  };

  return (
    <div className="flex-grow flex items-center justify-center p-6 bg-slate-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-200">
        <h2 className="text-2xl font-bold text-[#001f3f] mb-6 text-center flex items-center justify-center gap-3">
          <i className={`fa-solid ${isAdminPortal ? 'fa-lock' : 'fa-right-to-bracket'} text-[#C5A059]`}></i> 
          {isAdminPortal ? 'Admin Panel' : 'Shaxsiy Kabinet'}
        </h2>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Login</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="text" 
              placeholder="Loginingizni kiriting"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Parol</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="password" 
              placeholder="Parolingizni kiriting"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-[#001f3f] hover:bg-opacity-90 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
          >
            Tizimga kirish
          </button>
        </form>

        {!isAdminPortal && (
          <p className="mt-6 text-center text-sm text-slate-500">
            Hisobingiz yo'qmi? <Link to="/register" className="text-[#C5A059] font-bold hover:underline">Ro'yxatdan o'tish</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
