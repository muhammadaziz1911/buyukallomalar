
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User } from '../types';

interface Props {
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  setCurrentUser: (user: User) => void;
}

const Register: React.FC<Props> = ({ users, setUsers, setCurrentUser }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    middleName: '',
    phone: '',
    course: '1',
    group: '',
    login: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (users.find(u => u.login === formData.login)) {
      setError('Bu login allaqachon mavjud!');
      return;
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      role: 'user',
      createdAt: new Date().toISOString()
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('namdtu_session', JSON.stringify(newUser));
    navigate('/dashboard');
  };

  return (
    <div className="flex-grow flex items-center justify-center p-6 bg-slate-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl border border-slate-200">
        <h2 className="text-2xl font-bold text-[#001f3f] mb-6 text-center flex items-center justify-center gap-3">
          <i className="fa-solid fa-user-plus text-[#C5A059]"></i> Ro'yxatdan o'tish
        </h2>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Ism *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="text" 
              placeholder="Ismingizni kiriting"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Familiya *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="text" 
              placeholder="Familiyangizni kiriting"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Sharifi</label>
            <input 
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="text" 
              placeholder="Otangizning ismi"
              value={formData.middleName}
              onChange={(e) => setFormData({...formData, middleName: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Telefon raqami *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="tel" 
              placeholder="+998 90 123 45 67"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Kurs *</label>
            <select 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              value={formData.course}
              onChange={(e) => setFormData({...formData, course: e.target.value})}
            >
              <option value="1">1-kurs</option>
              <option value="2">2-kurs</option>
              <option value="3">3-kurs</option>
              <option value="4">4-kurs</option>
              <option value="Magistr">Magistratura</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Guruh *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="text" 
              placeholder="Masalan: 21-22"
              value={formData.group}
              onChange={(e) => setFormData({...formData, group: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Login *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="text" 
              placeholder="Yangi login"
              value={formData.login}
              onChange={(e) => setFormData({...formData, login: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 uppercase">Parol *</label>
            <input 
              required
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#001f3f] transition-all"
              type="password" 
              placeholder="Kamida 6 belgi"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <div className="md:col-span-2 pt-4">
            <button 
              type="submit"
              className="w-full bg-[#001f3f] hover:bg-opacity-90 text-white font-bold py-4 rounded-xl shadow-lg transition-all"
            >
              Ro'yxatdan o'tish va Kirish
            </button>
            <p className="mt-4 text-center text-sm text-slate-500">
              Profilingiz bormi? <Link to="/login" className="text-[#C5A059] font-bold hover:underline">Kirish</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
