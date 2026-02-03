
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate, Link } from 'react-router-dom';
import { User, Question, TestResult, Category } from './types';
import { INITIAL_QUESTIONS, ADMIN_CREDENTIALS } from './constants';

// Views
import Home from './views/Home';
import Login from './views/Login';
import Register from './views/Register';
import Dashboard from './views/Dashboard';
import TestArea from './views/TestArea';
import ResultView from './views/ResultView';
import AdminPanel from './views/AdminPanel';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [questions, setQuestions] = useState<Question[]>(INITIAL_QUESTIONS);
  const [users, setUsers] = useState<User[]>([]);
  const [results, setResults] = useState<TestResult[]>([]);
  const [testActive, setTestActive] = useState<boolean>(true);
  const navigate = useNavigate();

  // Load from LocalStorage (Mocking DB)
  useEffect(() => {
    const savedUsers = localStorage.getItem('namdtu_users');
    const savedResults = localStorage.getItem('namdtu_results');
    const savedQuestions = localStorage.getItem('namdtu_questions');
    
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedResults) setResults(JSON.parse(savedResults));
    if (savedQuestions) setQuestions(JSON.parse(savedQuestions));

    // Session recovery
    const session = localStorage.getItem('namdtu_session');
    if (session) {
      setCurrentUser(JSON.parse(session));
    }
  }, []);

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('namdtu_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('namdtu_results', JSON.stringify(results));
  }, [results]);

  useEffect(() => {
    localStorage.setItem('namdtu_questions', JSON.stringify(questions));
  }, [questions]);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('namdtu_session');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Global Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#001f3f] rounded-lg flex items-center justify-center text-white font-bold text-xl">N</div>
            <div>
              <h1 className="text-sm font-bold text-slate-900 leading-tight">Namangan Davlat Texnika Universiteti</h1>
              <p className="text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold">Boshlangich tashkiloti</p>
            </div>
          </Link>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3">
                <span className="hidden md:block text-sm font-medium text-slate-600">
                  {currentUser.firstName} {currentUser.lastName}
                </span>
                <button 
                  onClick={handleLogout}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-md text-sm transition-colors"
                >
                  <i className="fa-solid fa-right-from-bracket mr-2"></i> Chiqish
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link 
                  to="/login"
                  className="text-slate-600 hover:text-slate-900 px-4 py-2 text-sm font-medium transition-colors"
                >
                  Kirish
                </Link>
                <Link 
                  to="/register"
                  className="bg-[#001f3f] hover:bg-opacity-90 text-white px-5 py-2 rounded-md text-sm font-medium transition-all"
                >
                  Ro'yxatdan o'tish
                </Link>
                {/* Admin quick access portal link hidden but accessible for demo */}
                <Link to="/login?admin=true" className="text-xs text-slate-300 hover:text-slate-400">
                  <i className="fa-solid fa-lock"></i>
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col">
        <Routes>
          <Route path="/" element={<Home testActive={testActive} />} />
          <Route path="/login" element={<Login setCurrentUser={setCurrentUser} users={users} />} />
          <Route path="/register" element={<Register users={users} setUsers={setUsers} setCurrentUser={setCurrentUser} />} />
          
          <Route path="/dashboard" element={
            currentUser ? <Dashboard user={currentUser} results={results} testActive={testActive} /> : <Navigate to="/login" />
          } />
          
          <Route path="/test" element={
            currentUser ? (
              <TestArea 
                user={currentUser} 
                questions={questions} 
                results={results} 
                setResults={setResults} 
                testActive={testActive}
              />
            ) : <Navigate to="/login" />
          } />

          <Route path="/result" element={
            currentUser ? <ResultView user={currentUser} results={results} users={users} /> : <Navigate to="/login" />
          } />

          <Route path="/admin" element={
            currentUser?.role === 'admin' ? (
              <AdminPanel 
                users={users} 
                questions={questions} 
                setQuestions={setQuestions}
                results={results}
                testActive={testActive}
                setTestActive={setTestActive}
              />
            ) : <Navigate to="/login" />
          } />
        </Routes>
      </main>

      {/* Simple Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm mb-2">&copy; 2024 NamDTU Mexanika Fakulteti. Barcha huquqlar himoyalangan.</p>
          <p className="text-xs text-slate-500 italic">"Buyuk allomalar" ko'rik-tanlovi uchun maxsus yaratildi.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
