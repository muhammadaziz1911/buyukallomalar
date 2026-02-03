import React from 'react';
import { User, TestResult } from '../types';

interface Props {
  user: User;
  results: TestResult[];
  users: User[];
}

const ResultView: React.FC<Props> = ({ user, results, users }) => {
  const userResult = results.find(r => r.userId === user.id);
  
  // Sort results: Score DESC, TimeSpent ASC
  const rankedResults = [...results].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.timeSpent - b.timeSpent;
  });

  const rank = rankedResults.findIndex(r => r.userId === user.id) + 1;
  const isTop3 = rank > 0 && rank <= 3;

  const getRankStyle = (idx: number) => {
    if (idx === 0) return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    if (idx === 1) return 'bg-slate-200 text-slate-700 border-slate-300';
    if (idx === 2) return 'bg-orange-100 text-orange-700 border-orange-200';
    return 'bg-white text-slate-700 border-slate-100';
  };

  const getMedal = (idx: number) => {
    if (idx === 0) return '🥇';
    if (idx === 1) return '🥈';
    if (idx === 2) return '🥉';
    return `#${idx + 1}`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-6xl mx-auto w-full p-6 space-y-10 mb-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* User Stats Card */}
        <div className="lg:col-span-1 space-y-6 print:hidden">
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#C5A059]"></div>
            <h2 className="text-xl font-bold text-[#001f3f] mb-6 uppercase tracking-wider">Natijangiz</h2>
            <div className="w-28 h-28 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-[#C5A059] shadow-inner">
              <span className="text-4xl font-black text-[#001f3f]">{userResult?.score}</span>
            </div>
            <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">To'plangan Ball</p>
            
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Reyting</p>
                <p className="text-2xl font-black text-[#001f3f]">{rank > 0 ? `#${rank}` : '-'}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Vaqt</p>
                <p className="text-2xl font-black text-[#001f3f]">{userResult ? `${Math.floor(userResult.timeSpent / 60)}m` : '-'}</p>
              </div>
            </div>

            {isTop3 && (
              <div className="mt-8 p-4 bg-green-50 text-green-800 rounded-xl border border-green-100 animate-bounce">
                <p className="text-sm font-bold flex items-center justify-center gap-2">
                  <i className="fa-solid fa-trophy"></i> TABRIKLAYMIZ!
                </p>
                <p className="text-xs mt-1 font-medium">Siz TOP 3 g'oliblar safidasiz!</p>
              </div>
            )}
          </div>

          <div className="bg-[#001f3f] p-8 rounded-2xl shadow-xl text-white border-b-4 border-[#C5A059]">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-circle-info text-[#C5A059]"></i> Muhim eslatma
            </h3>
            <p className="text-sm text-white/70 leading-relaxed font-medium">
              Sertifikatlar faqat 1, 2 va 3-o'rinni egallagan ishtirokchilarga taqdim etiladi. Tizim avtomatik ravishda PDF ko'rinishida generatsiya qiladi.
            </p>
            {isTop3 && (
              <button 
                onClick={handlePrint}
                className="w-full mt-8 bg-[#C5A059] text-white font-bold py-4 rounded-xl hover:bg-opacity-90 transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                <i className="fa-solid fa-file-pdf text-xl"></i> SERTIFIKATNI YUKLASH
              </button>
            )}
          </div>
        </div>

        {/* Ranking List */}
        <div className="lg:col-span-2 print:hidden">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-8 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-800 tracking-tight">Umumiy Reyting</h2>
                <p className="text-slate-500 text-xs font-medium uppercase tracking-widest mt-1">Ishtirokchilar natijalari</p>
              </div>
              <div className="bg-[#001f3f] text-[#C5A059] px-4 py-2 rounded-xl text-sm font-black">
                Jami: {results.length}
              </div>
            </div>
            
            <div className="divide-y divide-slate-100">
              {rankedResults.map((res, idx) => {
                const u = users.find(usr => usr.id === res.userId);
                const isCurrentUser = res.userId === user.id;
                return (
                  <div key={res.userId} className={`p-5 flex items-center gap-4 transition-all ${isCurrentUser ? 'bg-blue-50/70 border-l-4 border-[#001f3f]' : 'hover:bg-slate-50'}`}>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold border-2 transition-transform ${getRankStyle(idx)} ${idx < 3 ? 'scale-110 shadow-sm' : ''}`}>
                      {getMedal(idx)}
                    </div>
                    <div className="flex-grow">
                      <p className={`text-lg font-bold leading-none ${isCurrentUser ? 'text-[#001f3f]' : 'text-slate-800'}`}>
                        {u?.lastName} {u?.firstName}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 font-medium">{u?.course}-kurs, {u?.group}-guruh</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-black text-[#001f3f] leading-none">{res.score} <span className="text-[10px] font-bold text-slate-400">ball</span></p>
                      <p className="text-[10px] text-slate-400 font-mono mt-1 font-bold">{Math.floor(res.timeSpent/60)}m {res.timeSpent%60}s</p>
                    </div>
                  </div>
                );
              })}
              {rankedResults.length === 0 && (
                <div className="p-20 text-center">
                  <i className="fa-solid fa-users-slash text-6xl text-slate-200 mb-4 block"></i>
                  <p className="text-slate-400 font-bold italic uppercase tracking-widest">Hozircha hech kim test topshirmadi</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Certificate Display - Optimized for PDF/Print */}
        {isTop3 && (
          <div id="certificate" className="lg:col-span-3 flex justify-center py-10 print:py-0">
            <div className="w-[1000px] h-[707px] bg-white shadow-2xl relative border-[30px] border-[#001f3f] p-1 text-center print:shadow-none print:border-[20px] print:w-full">
              <div className="w-full h-full border-4 border-[#C5A059] p-16 flex flex-col items-center justify-between relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/natural-paper.png')]">
                
                {/* Decorative frames */}
                <div className="absolute top-4 left-4 w-20 h-20 border-t-4 border-l-4 border-[#C5A059]"></div>
                <div className="absolute top-4 right-4 w-20 h-20 border-t-4 border-r-4 border-[#C5A059]"></div>
                <div className="absolute bottom-4 left-4 w-20 h-20 border-b-4 border-l-4 border-[#C5A059]"></div>
                <div className="absolute bottom-4 right-4 w-20 h-20 border-b-4 border-r-4 border-[#C5A059]"></div>

                <div className="z-10 w-full">
                  <p className="text-[#001f3f] font-black text-lg tracking-[0.3em] uppercase mb-1">NAMANGAN DAVLAT TEXNIKA UNIVERSITETI</p>
                  <div className="w-64 h-0.5 bg-[#C5A059] mx-auto mb-2 opacity-50"></div>
                  <p className="text-slate-600 text-sm font-bold uppercase tracking-widest mb-10">MEXANIKA FAKULTETI</p>
                  
                  <h4 className="text-[#C5A059] text-3xl font-serif italic mb-2 tracking-[0.2em] uppercase font-bold">
                    {rank === 1 ? 'I' : rank === 2 ? 'II' : 'III'}-DARAJALI
                  </h4>
                  <h1 className="text-8xl font-serif font-black text-[#001f3f] tracking-[0.1em] mb-4">SERTIFIKAT</h1>
                  
                  <div className="flex items-center justify-center gap-6 mb-12">
                    <div className="h-px bg-[#C5A059] w-32"></div>
                    <i className="fa-solid fa-star text-[#C5A059] text-xl"></i>
                    <i className="fa-solid fa-star text-[#C5A059] text-2xl scale-125"></i>
                    <i className="fa-solid fa-star text-[#C5A059] text-xl"></i>
                    <div className="h-px bg-[#C5A059] w-32"></div>
                  </div>

                  <p className="text-slate-700 text-lg leading-relaxed max-w-2xl mx-auto mb-10 font-serif">
                    Ushbu sertifikat 9-fevral kuni o'tkazilgan <span className="font-bold text-[#001f3f]">"BUYUK ALLOMALAR"</span> ko'rik-tanlovidagi faol ishtiroki hamda yuksak intellektual salohiyati uchun
                  </p>

                  <h3 className="text-2xl font-serif text-[#C5A059] font-bold mb-4 italic">bilan taqdirlanadi</h3>
                  <h2 className="text-5xl font-black text-[#001f3f] border-b-4 border-[#C5A059] inline-block px-12 py-4 mb-4 font-serif italic">
                    {user.lastName} {user.firstName}
                  </h2>
                  <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Mexanika fakulteti talabasi</p>
                </div>

                <div className="w-full flex justify-between items-end mt-4 z-10 px-10">
                  <div className="text-left">
                    <div className="mb-2">
                       <img src="https://picsum.photos/seed/sig1/120/40?grayscale&blur=2" alt="signature" className="h-10 opacity-60" />
                    </div>
                    <p className="font-black text-[#001f3f] text-lg">A.A. Obidov</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Mexanika fakulteti dekani</p>
                  </div>
                  
                  <div className="w-32 h-32 bg-white rounded-full border-[6px] border-[#C5A059] flex items-center justify-center relative shadow-2xl group transition-transform hover:scale-105">
                    <div className="absolute inset-0 border-2 border-[#001f3f] rounded-full m-1 opacity-20"></div>
                    <i className="fa-solid fa-award text-6xl text-[#C5A059]"></i>
                    <div className="absolute -bottom-2 -right-2 bg-[#001f3f] text-white text-xs w-10 h-10 rounded-full flex items-center justify-center border-4 border-white font-black shadow-lg">
                      {rank}
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-black text-[#001f3f] text-lg border-b-2 border-slate-100">09.02.2024</p>
                    <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mt-1">Berilgan Sana</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ResultView;