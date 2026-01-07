
import React from 'react';
import { User, Language, translations } from '../types';

interface Props {
  user: User;
  onLogout: () => void;
  language: Language;
  customName?: string;
  customSubtitle?: string;
}

const Navbar: React.FC<Props> = ({ user, onLogout, language, customName, customSubtitle }) => {
  const t = translations[language];

  return (
    <header className="bg-emerald-700 p-4 pt-6 text-white rounded-b-[32px] shadow-lg relative overflow-hidden flex-shrink-0">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
      
      <div className="flex justify-between items-center mb-5 relative z-10">
        <div className="flex items-center gap-3">
          {/* Professional Stylized Cooperative Logo */}
          <div className="bg-white p-1 rounded-2xl shadow-xl w-12 h-12 flex items-center justify-center transform rotate-3">
            <svg viewBox="0 0 100 100" className="w-full h-full">
               <circle cx="50" cy="50" r="48" fill="#ecfdf5" />
               {/* Cupped Hand */}
               <path d="M20 75 C30 85, 70 85, 80 75 L80 65 Q50 70, 20 65 Z" fill="#065f46" />
               {/* Coin */}
               <circle cx="50" cy="55" r="10" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
               <text x="50" y="59" fontSize="10" fontWeight="bold" textAnchor="middle" fill="#d97706">रु</text>
               {/* Sprout */}
               <path d="M50 45 V30 M50 30 C40 25, 35 35, 50 30 C65 35, 60 25, 50 30" fill="none" stroke="#10b981" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>
          <div className="leading-tight">
            <h1 className="text-[15px] font-extrabold leading-none tracking-tight">{customName || t.title}</h1>
            <p className="text-[9px] font-medium text-emerald-200 opacity-90 tracking-tighter mt-1">{customSubtitle || t.subtitle}</p>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="bg-white/10 p-2.5 rounded-xl border border-white/20 active:bg-rose-500 transition shadow-sm"
          aria-label="Logout"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 16l4-4m0 0l-4-4m4 4H7" />
          </svg>
        </button>
      </div>
      
      <div className="flex items-center gap-3 relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-xl font-bold shadow-inner">
          {user.name.charAt(0)}
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-emerald-200 text-[8px] font-bold uppercase tracking-widest opacity-80 mb-0.5">{user.role === 'ADMIN' ? t.admin : t.member}</p>
          <p className="text-lg font-extrabold leading-tight truncate">{user.name}</p>
          <div className="flex items-center gap-2 mt-0.5">
             <span className="text-[9px] font-black bg-emerald-900/40 px-2 py-0.5 rounded font-mono border border-white/5 uppercase">{user.accountNumber}</span>
             {user.role === 'ADMIN' && <span className="text-[8px] bg-amber-500 text-amber-950 px-2 py-0.5 rounded-lg font-black uppercase">ADMIN</span>}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
