
import React from 'react';
import { Language, translations } from '../types';

interface Props {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Settings: React.FC<Props> = ({ language, setLanguage }) => {
  const t = translations[language];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight px-2">{t.settings}</h3>
      
      <div className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm space-y-4">
        <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-4">{t.language}</h4>
        
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setLanguage('ne')}
            className={`p-5 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${language === 'ne' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' : 'bg-white border-slate-50 text-slate-400 hover:border-slate-100'}`}
          >
            <span className="text-xl">🇳🇵</span>
            <span className="font-black text-[10px] uppercase tracking-widest">{t.nepali}</span>
          </button>
          
          <button 
            onClick={() => setLanguage('en')}
            className={`p-5 rounded-2xl flex flex-col items-center gap-2 border-2 transition-all ${language === 'en' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' : 'bg-white border-slate-50 text-slate-400 hover:border-slate-100'}`}
          >
            <span className="text-xl">🇺🇸</span>
            <span className="font-black text-[10px] uppercase tracking-widest">{t.english}</span>
          </button>
        </div>
      </div>

      <div className="bg-emerald-50 p-6 rounded-[40px] border border-emerald-100 shadow-sm text-center">
        <p className="text-[9px] font-bold text-emerald-700 uppercase tracking-widest mb-1">{t.title}</p>
        <p className="text-[8px] text-emerald-500/80 uppercase">{t.subtitle}</p>
        <p className="text-[8px] text-emerald-500/80 font-black mt-2">{t.est}</p>
      </div>
    </div>
  );
};

export default Settings;
