
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC<{ testActive: boolean }> = ({ testActive }) => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
        <div className="h-2 bg-[#C5A059]"></div>
        <div className="p-8 md:p-12">
          <img 
            src="https://picsum.photos/seed/edu/100/100" 
            alt="Logo" 
            className="w-24 h-24 mx-auto mb-8 rounded-full border-4 border-[#C5A059] object-cover" 
          />
          <h1 className="text-3xl md:text-5xl font-bold text-[#001f3f] font-serif mb-4">
            "Buyuk Allomalar"
          </h1>
          <h2 className="text-xl md:text-2xl text-[#C5A059] font-semibold mb-6 uppercase tracking-widest">
            Ko'rik Tanlovi
          </h2>
          
          <div className="bg-slate-50 p-6 rounded-xl mb-8 text-left border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-2">
              <i className="fa-solid fa-circle-info text-[#001f3f]"></i> Tanlov qoidalari:
            </h3>
            <ul className="space-y-3 text-slate-600 text-sm md:text-base">
              <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Jami 25 ta savol (Amir Temur, Alisher Navoiy, Z.M. Bobur).</li>
              <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Har bir savol uchun 40 soniya vaqt beriladi.</li>
              <li><i className="fa-solid fa-check text-green-500 mr-2"></i> Har bir to'g'ri javob uchun 2 ball (Max: 50 ball).</li>
              <li><i className="fa-solid fa-check text-green-500 mr-2"></i> 1-2-3 o'rin egalari maxsus sertifikat bilan taqdirlanadi.</li>
              <li><i className="fa-solid fa-calendar text-[#001f3f] mr-2"></i> Sana: 9-fevral, 2026-yil.</li>
            </ul>
          </div>

          {!testActive ? (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg font-medium">
              <i className="fa-solid fa-clock-rotate-left mr-2"></i> Test vaqti tugagan yoki admin tomonidan to'xtatilgan.
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/register" 
                className="bg-[#001f3f] hover:scale-105 transform transition-all text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2"
              >
                Ishtirok etish <i className="fa-solid fa-arrow-right"></i>
              </Link>
              <Link 
                to="/login" 
                className="bg-white border-2 border-[#001f3f] text-[#001f3f] hover:bg-slate-50 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2"
              >
                Kirish
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
