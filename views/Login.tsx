
import React, { useState } from 'react';
import { Language, translations } from '../types';

interface Props {
  onLogin: (id: string, password?: string) => void;
  language: Language;
}

const Login: React.FC<Props> = ({ onLogin, language }) => {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [isAdminMode, setIsAdminMode] = useState(false);
  const t = translations[language];

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-emerald-900">
      <div className="max-w-md w-full bg-white p-8 md:p-12 rounded-[48px] shadow-2xl relative overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-bl-full -mr-20 -mt-20"></div>
        
        <div className="text-center mb-8 relative z-10 w-full">
          <div className="inline-block p-1 bg-white rounded-full mb-6 shadow-2xl border-4 border-emerald-50">
             <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center p-2">
                <svg viewBox="0 0 100 100" className="w-16 h-16">
                  <path d="M20 75 C30 85, 70 85, 80 75" stroke="#059669" strokeWidth="6" fill="none" strokeLinecap="round" />
                  <circle cx="50" cy="50" r="15" fill="#fbbf24" />
                  <path d="M50 35 V20 M40 25 L50 20 L60 25" stroke="#059669" strokeWidth="4" strokeLinecap="round" fill="none" />
                </svg>
             </div>
          </div>
          <h2 className="text-2xl font-black text-emerald-950 leading-tight uppercase tracking-tighter">{t.title}</h2>
          <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mt-2">{t.subtitle}</p>
        </div>

        <div className="w-full flex bg-slate-100 p-1.5 rounded-[24px] mb-8 shadow-inner border border-slate-200">
          <button 
            onClick={() => { setIsAdminMode(false); setId(''); setPassword(''); }}
            className={`flex-1 py-3 text-[11px] font-black rounded-2xl transition uppercase tracking-widest ${!isAdminMode ? 'bg-white text-emerald-700 shadow-lg' : 'text-slate-400'}`}
          >
            {t.member}
          </button>
          <button 
            onClick={() => { setIsAdminMode(true); setId(''); setPassword(''); }}
            className={`flex-1 py-3 text-[11px] font-black rounded-2xl transition uppercase tracking-widest ${isAdminMode ? 'bg-white text-emerald-700 shadow-lg' : 'text-slate-400'}`}
          >
            {t.admin}
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onLogin(id, password); }} className="w-full space-y-5">
          <div>
            <label className="block text-[10px] font-black text-emerald-900 uppercase tracking-widest mb-2 ml-1">
              {isAdminMode ? 'Admin Username' : t.id_email}
            </label>
            <input 
              type="text"
              placeholder={isAdminMode ? "admin" : "98XXXXXXXX"}
              value={id}
              onChange={(e) => setId(e.target.value)}
              className="w-full p-5 bg-slate-50 border-2 border-slate-100 focus:border-emerald-600 rounded-[24px] focus:ring-0 transition font-bold text-lg shadow-inner"
              required
            />
          </div>
          
          {isAdminMode && (
            <div className="animate-in fade-in slide-in-from-top-2">
              <label className="block text-[10px] font-black text-emerald-900 uppercase tracking-widest mb-2 ml-1">{t.password}</label>
              <input 
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-5 bg-slate-50 border-2 border-slate-100 focus:border-emerald-600 rounded-[24px] focus:ring-0 transition font-bold text-lg shadow-inner"
                required
              />
            </div>
          )}
          
          <button 
            type="submit"
            className="w-full p-5 bg-emerald-700 text-white rounded-[24px] font-black shadow-xl hover:bg-emerald-800 active:scale-95 transition uppercase text-[14px] tracking-widest mt-2 border-b-4 border-emerald-900"
          >
            {t.login}
          </button>
        </form>
        
        <p className="mt-10 text-[10px] text-slate-400 font-black uppercase tracking-[0.4em]">{t.est}</p>
      </div>
    </div>
  );
};

export default Login;
