
import React, { useState } from 'react';
import { User, Question, TestResult, Category } from '../types';

interface Props {
  users: User[];
  questions: Question[];
  setQuestions: React.Dispatch<React.SetStateAction<Question[]>>;
  results: TestResult[];
  testActive: boolean;
  setTestActive: (active: boolean) => void;
}

const AdminPanel: React.FC<Props> = ({ users, questions, setQuestions, results, testActive, setTestActive }) => {
  const [tab, setTab] = useState<'stats' | 'users' | 'questions' | 'ranking'>('stats');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  // Question Form State
  const [formData, setFormData] = useState<Omit<Question, 'id'>>({
    category: Category.ALLOMALAR,
    text: '',
    options: { A: '', B: '', C: '', D: '' },
    correctAnswer: 'A'
  });

  const handleOpenModal = (q?: Question) => {
    if (q) {
      setEditingQuestion(q);
      setFormData({ ...q });
    } else {
      setEditingQuestion(null);
      setFormData({
        category: Category.ALLOMALAR,
        text: '',
        options: { A: '', B: '', C: '', D: '' },
        correctAnswer: 'A'
      });
    }
    setIsModalOpen(true);
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingQuestion) {
      setQuestions(prev => prev.map(q => q.id === editingQuestion.id ? { ...formData, id: q.id } : q));
    } else {
      const newQuestion: Question = {
        ...formData,
        id: Math.random().toString(36).substr(2, 9)
      };
      setQuestions(prev => [...prev, newQuestion]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteQuestion = (id: string) => {
    if (confirm('Savolni o\'chirishga aminmisiz? Bu amalni ortga qaytarib bo\'lmaydi.')) {
      setQuestions(prev => prev.filter(q => q.id !== id));
    }
  };

  const totalUsers = users.length;
  const totalTests = results.length;
  const today = new Date().toISOString().split('T')[0];
  const todayTests = results.filter(r => r.completedAt.startsWith(today)).length;

  return (
    <div className="max-w-7xl mx-auto w-full p-6 relative">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Boshqaruv Paneli</h1>
          <p className="text-slate-500">Tizim nazorati va test boshqaruvi</p>
        </div>
        
        <div className="flex items-center gap-4 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
          <span className={`text-sm font-bold ${testActive ? 'text-green-600' : 'text-red-600'}`}>
            Holat: {testActive ? 'FAOL' : 'O\'CHIK'}
          </span>
          <button 
            onClick={() => setTestActive(!testActive)}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${testActive ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}
          >
            {testActive ? 'To\'xtatish' : 'Yoqish'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {(['stats', 'users', 'questions', 'ranking'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${tab === t ? 'bg-[#001f3f] text-white shadow-md' : 'bg-white text-slate-500 border border-slate-200'}`}
          >
            {t === 'stats' && 'Statistika'}
            {t === 'users' && 'Ishtirokchilar'}
            {t === 'questions' && 'Savollar'}
            {t === 'ranking' && 'Natijalar'}
          </button>
        ))}
      </div>

      {tab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <i className="fa-solid fa-users text-3xl text-blue-500 mb-4"></i>
            <h3 className="text-slate-500 text-xs font-bold uppercase">Jami Ro'yxatdan o'tgan</h3>
            <p className="text-4xl font-black text-slate-800 mt-2">{totalUsers}</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <i className="fa-solid fa-file-signature text-3xl text-green-500 mb-4"></i>
            <h3 className="text-slate-500 text-xs font-bold uppercase">Ishlangan Testlar</h3>
            <p className="text-4xl font-black text-slate-800 mt-2">{totalTests}</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
            <i className="fa-solid fa-calendar-check text-3xl text-orange-500 mb-4"></i>
            <h3 className="text-slate-500 text-xs font-bold uppercase">Bugungi Faollik</h3>
            <p className="text-4xl font-black text-slate-800 mt-2">{todayTests}</p>
          </div>
        </div>
      )}

      {tab === 'users' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-400">F.I.SH</th>
                <th className="p-4 text-xs font-bold text-slate-400">KURS/GURUH</th>
                <th className="p-4 text-xs font-bold text-slate-400">TELEFON</th>
                <th className="p-4 text-xs font-bold text-slate-400">HOLAT</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} className="border-b last:border-0 hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-700">{u.firstName} {u.lastName}</td>
                  <td className="p-4 text-sm">{u.course}-kurs, {u.group}</td>
                  <td className="p-4 text-sm">{u.phone}</td>
                  <td className="p-4">
                    {results.some(r => r.userId === u.id) ? 
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-bold">YAKUNLAGAN</span> :
                      <span className="bg-slate-100 text-slate-500 px-2 py-1 rounded text-xs font-bold">KUTILMOQDA</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'questions' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
             <h3 className="font-bold text-slate-800">Savollar ({questions.length})</h3>
             <button 
              onClick={() => handleOpenModal()}
              className="bg-[#001f3f] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-opacity-90 transition-all"
             >+ Yangi Savol</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questions.map((q, idx) => (
              <div key={q.id} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm group">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-slate-100 text-slate-500 px-2 py-1 rounded text-[10px] font-bold">{q.category}</span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => handleOpenModal(q)} className="text-blue-500 hover:bg-blue-50 p-2 rounded"><i className="fa-solid fa-pen"></i></button>
                    <button onClick={() => handleDeleteQuestion(q.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><i className="fa-solid fa-trash"></i></button>
                  </div>
                </div>
                <p className="font-bold text-slate-800 mb-4">{idx + 1}. {q.text}</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {Object.entries(q.options).map(([key, val]) => (
                    <div key={key} className={`p-2 rounded border ${q.correctAnswer === key ? 'border-green-200 bg-green-50 font-bold' : 'border-slate-50'}`}>
                      {key}: {val}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'ranking' && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="p-4 text-xs font-bold text-slate-400">O'RIN</th>
                <th className="p-4 text-xs font-bold text-slate-400">ISHTIROKCHI</th>
                <th className="p-4 text-xs font-bold text-slate-400">BALL</th>
                <th className="p-4 text-xs font-bold text-slate-400">VAQT</th>
              </tr>
            </thead>
            <tbody>
              {[...results].sort((a,b) => b.score - a.score || a.timeSpent - b.timeSpent).map((res, idx) => {
                const u = users.find(usr => usr.id === res.userId);
                return (
                  <tr key={res.userId} className="border-b hover:bg-slate-50">
                    <td className="p-4 font-bold text-slate-400">#{idx + 1}</td>
                    <td className="p-4">
                      <p className="font-bold text-slate-700">{u?.firstName} {u?.lastName}</p>
                      <p className="text-[10px] text-slate-400">{u?.course}-kurs, {u?.group}</p>
                    </td>
                    <td className="p-4 font-black text-[#001f3f]">{res.score}</td>
                    <td className="p-4 text-xs text-slate-500">{Math.floor(res.timeSpent/60)}m {res.timeSpent%60}s</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* QUESTION MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-[#001f3f] p-6 text-white flex justify-between items-center">
              <h2 className="text-xl font-bold">{editingQuestion ? 'Savolni tahrirlash' : 'Yangi savol qo\'shish'}</h2>
              <button onClick={() => setIsModalOpen(false)} className="hover:rotate-90 transition-all"><i className="fa-solid fa-xmark text-2xl"></i></button>
            </div>
            <form onSubmit={handleSaveQuestion} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Savol matni</label>
                <textarea 
                  required
                  className="w-full p-4 border rounded-xl focus:ring-2 focus:ring-[#001f3f] outline-none"
                  rows={3}
                  value={formData.text}
                  onChange={e => setFormData({...formData, text: e.target.value})}
                  placeholder="Savolni kiriting..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(['A', 'B', 'C', 'D'] as const).map(key => (
                  <div key={key}>
                    <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Variant {key}</label>
                    <input 
                      required
                      className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-[#001f3f] outline-none"
                      type="text"
                      value={formData.options[key]}
                      onChange={e => setFormData({
                        ...formData, 
                        options: { ...formData.options, [key]: e.target.value }
                      })}
                      placeholder={`${key} variantini yozing`}
                    />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Fan turini tanlang</label>
                  <select 
                    className="w-full p-3 border rounded-lg outline-none"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value as Category})}
                  >
                    {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">To'g'ri javob</label>
                  <select 
                    className="w-full p-3 border rounded-lg outline-none bg-green-50 font-bold text-green-700"
                    value={formData.correctAnswer}
                    onChange={e => setFormData({...formData, correctAnswer: e.target.value as any})}
                  >
                    {['A', 'B', 'C', 'D'].map(v => <option key={v} value={v}>{v} varianti</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-3 border rounded-xl font-bold text-slate-500 hover:bg-slate-50"
                >Bekor qilish</button>
                <button 
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#001f3f] text-white rounded-xl font-bold hover:shadow-lg transition-all"
                >Saqlash</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
