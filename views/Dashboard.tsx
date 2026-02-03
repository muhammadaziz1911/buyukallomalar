
import React from 'react';
import { Link } from 'react-router-dom';
import { User, TestResult } from '../types';

interface Props {
  user: User;
  results: TestResult[];
  testActive: boolean;
}

const Dashboard: React.FC<Props> = ({ user, results, testActive }) => {
  const userResult = results.find(r => r.userId === user.id);

  return (
    <div className="max-w-4xl mx-auto w-full p-6 md:p-10 space-y-8">
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="bg-[#001f3f] p-8 text-white flex flex-col md:flex-row items-center gap-6">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold">
            {user.firstName[0]}{user.lastName[0]}
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-2xl font-bold">{user.firstName} {user.lastName}</h1>
            <p className="text-white/60 text-sm">{user.course}-kurs, {user.group}-guruh talabasi</p>
          </div>
        </div>

        <div className="p-8">
          {userResult ? (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 bg-green-50 p-6 rounded-xl border border-green-100 text-center">
                  <p className="text-xs font-bold text-green-600 uppercase mb-2">Sizning natijangiz</p>
                  <div className="text-4xl font-black text-green-700">{userResult.score} ball</div>
                  <p className="text-sm text-green-600 mt-2">Jami 50 balldan</p>
                </div>
                <div className="flex-1 bg-blue-50 p-6 rounded-xl border border-blue-100 text-center">
                  <p className="text-xs font-bold text-blue-600 uppercase mb-2">Ketgan vaqt</p>
                  <div className="text-4xl font-black text-blue-700">
                    {Math.floor(userResult.timeSpent / 60)}m {userResult.timeSpent % 60}s
                  </div>
                </div>
              </div>

              <div className="text-center">
                <Link 
                  to="/result" 
                  className="inline-flex items-center gap-2 bg-[#001f3f] text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition-all shadow-md"
                >
                  <i className="fa-solid fa-ranking-star"></i> Umumiy reyting va Sertifikat
                </Link>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 space-y-6">
              <div className="max-w-md mx-auto">
                <i className="fa-solid fa-vial-circle-check text-6xl text-slate-200 mb-4 block"></i>
                <h2 className="text-xl font-bold text-slate-800">Testni boshlashga tayyormisiz?</h2>
                <p className="text-slate-500 text-sm mt-2">
                  "Buyuk allomalar" ko'rik-tanlovi testi 25 ta savoldan iborat. Diqqat bilan ishlang!
                </p>
              </div>

              {testActive ? (
                <Link 
                  to="/test" 
                  className="inline-flex items-center gap-2 bg-[#C5A059] text-white px-10 py-4 rounded-xl font-black text-xl hover:bg-opacity-90 transform transition-all shadow-xl hover:-translate-y-1"
                >
                  TESTNI BOSHLASH <i className="fa-solid fa-play"></i>
                </Link>
              ) : (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg font-medium inline-block">
                  <i className="fa-solid fa-lock mr-2"></i> Test hozirda faol emas.
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-[#C5A059]">
            <i className="fa-solid fa-calendar-day text-xl"></i>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Sana</p>
            <p className="font-bold text-slate-800">9-fevral, 2024</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-[#C5A059]">
            <i className="fa-solid fa-university text-xl"></i>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Fakultet</p>
            <p className="font-bold text-slate-800">Mexanika</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-slate-50 rounded-lg flex items-center justify-center text-[#C5A059]">
            <i className="fa-solid fa-award text-xl"></i>
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase">Mukofot</p>
            <p className="font-bold text-slate-800">TOP 3 Sertifikat</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
