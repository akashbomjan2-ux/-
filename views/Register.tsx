
import React, { useState } from 'react';
import { Language, translations, User } from '../types';

interface Props {
  onRegister: (user: User) => void;
  onBack: () => void;
  language: Language;
}

const Register: React.FC<Props> = ({ onRegister, onBack, language }) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email: mobile, // Mobile acts as unique identifier
      mobileNumber: mobile,
      role: 'USER',
      balance: 0,
      loanBalance: 0,
      accountNumber: `MS-${Math.floor(100 + Math.random() * 899)}`,
      status: 'ACTIVE'
    };
    onRegister(newUser);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-emerald-600">
      <div className="max-w-md w-full bg-white p-10 rounded-[48px] shadow-2xl relative overflow-hidden">
        <div className="text-center mb-8 relative z-10">
          <h2 className="text-2xl font-black text-emerald-900 leading-none uppercase tracking-tighter mb-2">{t.register}</h2>
          <p className="text-emerald-600 text-[10px] font-bold uppercase tracking-[0.3em]">{t.title}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[9px] font-black text-emerald-800 uppercase tracking-widest mb-2 ml-1">{t.fullname}</label>
            <input 
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-emerald-500 rounded-2xl focus:ring-0 transition font-bold text-sm"
              required
            />
          </div>
          <div>
            <label className="block text-[9px] font-black text-emerald-800 uppercase tracking-widest mb-2 ml-1">{t.mobile}</label>
            <input 
              type="tel"
              placeholder="98XXXXXXXX"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full p-4 bg-slate-50 border-2 border-transparent focus:border-emerald-500 rounded-2xl focus:ring-0 transition font-bold text-sm"
              required
            />
          </div>
          
          <button 
            type="submit"
            className="w-full p-5 bg-emerald-700 text-white rounded-[24px] font-black shadow-xl hover:bg-emerald-800 active:scale-95 transition uppercase text-[11px] tracking-widest mt-4"
          >
            {t.confirm}
          </button>
          <button 
            type="button"
            onClick={onBack}
            className="w-full py-2 text-slate-400 text-[10px] font-black uppercase tracking-widest text-center"
          >
            {t.cancel}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
