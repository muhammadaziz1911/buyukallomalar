import React, { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { User, Question, TestResult } from "../types";

interface Props {
  user: User;
  questions: Question[];
  results: TestResult[];
  setResults: React.Dispatch<React.SetStateAction<TestResult[]>>;
  testActive: boolean;
}

const TestArea: React.FC<Props> = ({ user, questions, results, setResults, testActive }) => {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(questions.length * 40); // 40 soniya har bir savol uchun (Jami 1000s)
  
  const startTimeRef = useRef<number>(Date.now());
  // Using any to avoid NodeJS.Timeout vs number conflict in browser environment
  const timerRef = useRef<any>(null);
  const isFinishedRef = useRef(false);

  // Testni yakunlash funksiyasi
  const finishTest = useCallback(() => {
    if (isFinishedRef.current) return;
    isFinishedRef.current = true;

    // Timerni darhol to'xtatish (Race condition oldini olish uchun)
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const timeSpent = Math.floor((Date.now() - startTimeRef.current) / 1000);
    
    // Ballni hisoblash
    let score = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        score += 2; // Har bir to'g'ri javob 2 ball (Max: 50 ball)
      }
    });

    const newResult: TestResult = {
      userId: user.id,
      score,
      timeSpent,
      completedAt: new Date().toISOString(),
      answers
    };

    // Natijani saqlash (Parent state orqali)
    setResults(prev => [...prev, newResult]);
    
    // Natijalar sahifasiga o'tish
    navigate('/result');
  }, [answers, questions, user.id, setResults, navigate]);

  useEffect(() => {
    // Agar test o'chirilgan bo'lsa
    if (!testActive) {
      navigate('/dashboard');
      return;
    }

    // Har bir foydalanuvchi faqat 1 marta topshira oladi
    if (results.some(r => r.userId === user.id)) {
      alert("Siz allaqachon test topshirgansiz!");
      navigate('/dashboard');
      return;
    }

    // Timerni ishga tushirish
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          finishTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Sahifani yangilashga yoki yopishga urinishda ogohlantirish
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!isFinishedRef.current) {
        e.preventDefault();
        e.returnValue = "Test jarayonida sahifani yangilash natijalarni yo'qotishi mumkin!";
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [testActive, navigate, finishTest, results, user.id]);

  const handleSelect = (option: string) => {
    const qId = questions[currentQuestionIndex].id;
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  if (questions.length === 0) return <div className="p-10 text-center font-bold text-slate-500">Savollar yuklanmoqda...</div>;

  const currentQuestion = questions[currentQuestionIndex];
  const allAnswered = Object.keys(answers).length === questions.length;

  return (
    <div className="flex-grow flex flex-col items-center p-4 md:p-8 no-select bg-slate-100 min-h-[calc(100vh-64px)]">
      <div className="max-w-4xl w-full">
        {/* Yuqori Panel: Statistika va Timer */}
        <div className="bg-white p-4 md:p-6 rounded-2xl shadow-md border border-slate-200 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-[#001f3f] text-white rounded-xl flex items-center justify-center font-bold text-xl shadow-lg border-2 border-[#C5A059]">
              {currentQuestionIndex + 1}
            </div>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase">Savol raqami</p>
              <p className="text-sm font-bold text-slate-700">{currentQuestionIndex + 1} / {questions.length}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-xl border border-slate-100 shadow-inner">
             <i className={`fa-solid fa-hourglass-half text-xl ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-[#C5A059]'}`}></i>
             <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Qolgan vaqt</p>
                <p className={`text-xl font-mono font-bold ${timeLeft < 60 ? 'text-red-600' : 'text-slate-800'}`}>
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </p>
             </div>
          </div>

          <button 
            onClick={() => {
              if (!allAnswered) {
                alert("Barcha savollarga javob berishingiz shart! Iltimos, belgilab chiqing.");
                return;
              }
              if (confirm("Testni yakunlashga aminmisiz?")) finishTest();
            }}
            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all shadow-md flex items-center gap-2 ${allAnswered ? 'bg-[#001f3f] text-white hover:bg-opacity-90' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
          >
            <i className="fa-solid fa-flag-checkered"></i> Yakunlash
          </button>
        </div>

        {/* Savol Kartochkasi */}
        <div className="bg-white p-6 md:p-10 rounded-3xl shadow-xl border border-slate-100 min-h-[480px] flex flex-col justify-between relative overflow-hidden">
          {/* Progress bar decoration */}
          <div className="absolute top-0 left-0 h-1.5 bg-slate-100 w-full">
            <div 
              className="h-full bg-[#C5A059] transition-all duration-500" 
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6 mt-2">
              <span className="inline-block px-3 py-1 bg-[#001f3f] text-white rounded-lg text-[10px] font-bold uppercase tracking-widest">
                {currentQuestion.category}
              </span>
              {answers[currentQuestion.id] && (
                <span className="text-green-500 text-xs font-bold flex items-center gap-1">
                  <i className="fa-solid fa-circle-check"></i> Javob belgilandi
                </span>
              )}
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed mb-10">
              {currentQuestion.text}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {Object.entries(currentQuestion.options).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => handleSelect(key)}
                  className={`p-5 rounded-2xl border-2 text-left transition-all flex items-center gap-4 group ${
                    answers[currentQuestion.id] === key 
                    ? 'border-[#001f3f] bg-blue-50 shadow-inner scale-[0.99]' 
                    : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center font-bold text-lg transition-colors ${
                    answers[currentQuestion.id] === key 
                    ? 'bg-[#001f3f] text-white' 
                    : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                  }`}>
                    {key}
                  </div>
                  <span className="font-semibold text-slate-700">{value}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Navigatsiya tugmalari */}
          <div className="mt-12 flex justify-between items-center pt-8 border-t border-slate-100">
            <button 
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className="px-6 py-2 rounded-xl font-bold text-slate-400 hover:text-slate-600 hover:bg-slate-50 disabled:opacity-30 transition-all flex items-center gap-2"
            >
              <i className="fa-solid fa-arrow-left"></i> Oldingisi
            </button>

            <div className="hidden lg:flex gap-1.5">
              {questions.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentQuestionIndex ? 'bg-[#C5A059] scale-150 shadow-sm' : 
                    answers[questions[idx].id] ? 'bg-[#001f3f]' : 'bg-slate-200'
                  }`}
                  title={`Savol ${idx + 1}`}
                ></button>
              ))}
            </div>

            <button 
              onClick={handleNext}
              disabled={currentQuestionIndex === questions.length - 1}
              className="px-6 py-2 rounded-xl font-bold text-[#001f3f] hover:translate-x-1 hover:bg-slate-50 disabled:opacity-30 transition-all flex items-center gap-2"
            >
              Keyingisi <i className="fa-solid fa-arrow-right"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestArea;