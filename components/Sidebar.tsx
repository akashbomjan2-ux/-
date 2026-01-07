
import React from 'react';
import { Language, translations } from '../types';

interface Props {
  activeTab: 'HOME' | 'REPORTS' | 'SETTINGS' | 'PROFILE';
  setActiveTab: (tab: 'HOME' | 'REPORTS' | 'SETTINGS' | 'PROFILE') => void;
  language: Language;
}

const Sidebar: React.FC<Props> = ({ activeTab, setActiveTab, language }) => {
  const t = translations[language];

  const menuItems = [
    { id: 'HOME', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    ), label: t.home },
    { id: 'PROFILE', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ), label: t.profile },
    { id: 'REPORTS', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ), label: t.reports },
    { id: 'SETTINGS', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      </svg>
    ), label: t.settings },
  ];

  return (
    <nav className="w-16 md:w-20 bg-emerald-800 border-r border-emerald-950 flex flex-col items-center py-6 gap-8 z-50 flex-shrink-0 shadow-2xl">
      {menuItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id as any)}
          className={`flex flex-col items-center gap-1 transition-all active:scale-90 ${activeTab === item.id ? 'text-white' : 'text-emerald-400/60'}`}
        >
          <div className={`p-3 rounded-2xl transition-all ${activeTab === item.id ? 'bg-emerald-600 shadow-lg ring-1 ring-white/10' : 'bg-transparent'}`}>
            {item.icon}
          </div>
          <span className={`text-[8px] font-black uppercase tracking-tighter text-center px-1`}>
            {item.label}
          </span>
        </button>
      ))}
      <div className="mt-auto opacity-20 transform -rotate-90 origin-center whitespace-nowrap text-[8px] font-black uppercase tracking-[0.5em] text-white">
        Mahila Bachhat
      </div>
    </nav>
  );
};

export default Sidebar;
