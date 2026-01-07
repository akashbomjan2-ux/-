
import React, { useMemo } from 'react';
import { User, Transaction, LoanRequest, Language, translations } from '../types';

interface Props {
  user: User;
  transactions: Transaction[];
  loanRequests: LoanRequest[];
  language: Language;
  onEditLoanRequest?: (loan: LoanRequest) => void;
}

const Profile: React.FC<Props> = ({ user, transactions, loanRequests, language, onEditLoanRequest }) => {
  const t = translations[language];
  
  const userLoans = useMemo(() => 
    loanRequests.filter(l => l.userId === user.id),
    [loanRequests, user.id]
  );

  const loanStats = useMemo(() => {
    const approved = userLoans.filter(l => l.status === 'APPROVED');
    const pending = userLoans.filter(l => l.status === 'PENDING');
    const totalAmount = approved.reduce((acc, curr) => acc + curr.amount, 0);
    return {
      totalAmount,
      approvedCount: approved.length,
      pendingCount: pending.length
    };
  }, [userLoans]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Header Profile Section */}
      <div className="flex items-center gap-5 px-2">
        <div className="relative">
          <div className="w-20 h-20 rounded-[32px] bg-emerald-700 text-white flex items-center justify-center text-4xl font-black shadow-xl border-4 border-white">
            {user.name.charAt(0)}
          </div>
          <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-emerald-500 border-4 border-slate-50 rounded-full"></div>
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-900 leading-tight uppercase tracking-tight">{user.name}</h2>
          <div className="flex flex-col gap-1 mt-1">
             <div className="flex items-center gap-2">
                <span className="text-[9px] font-black bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-lg uppercase tracking-widest border border-emerald-200">
                  {user.role === 'ADMIN' ? t.admin : t.member}
                </span>
                <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-2 py-0.5 rounded-lg uppercase tracking-widest border border-slate-200">
                  ID: {user.accountNumber}
                </span>
             </div>
             <p className="text-[10px] text-slate-400 font-bold">{user.mobileNumber}</p>
          </div>
        </div>
      </div>

      {/* Account Info Section */}
      <section className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
          {t.personal_details}
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-1">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{t.mobile}</span>
            <span className="text-sm font-black text-slate-800">{user.mobileNumber}</span>
          </div>
          <div className="flex justify-between items-center py-1 border-t border-slate-50 pt-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{t.balance}</span>
            <span className="text-sm font-black text-emerald-700">रु {user.balance.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center py-1 border-t border-slate-50 pt-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-tighter">{t.loan_balance}</span>
            <span className="text-sm font-black text-amber-700">रु {user.loanBalance.toLocaleString()}</span>
          </div>
        </div>
      </section>

      {/* Loan Summary & History Section */}
      {user.role === 'USER' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
              {(t as any).loan_summary || 'Loan Summary'}
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2.5 px-1">
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 p-4 rounded-[24px] border border-emerald-100 text-center shadow-sm">
              <p className="text-[8px] font-black text-emerald-600 uppercase mb-1.5 tracking-wider">{t.total_borrowed}</p>
              <p className="text-[12px] font-black text-emerald-900 leading-none">रु {loanStats.totalAmount.toLocaleString()}</p>
            </div>
            <div className="bg-white p-4 rounded-[24px] border border-slate-100 text-center shadow-sm">
              <p className="text-[8px] font-black text-slate-400 uppercase mb-1.5 tracking-wider">{t.approved}</p>
              <p className="text-[12px] font-black text-slate-800 leading-none">{loanStats.approvedCount}</p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 p-4 rounded-[24px] border border-amber-100 text-center shadow-sm">
              <p className="text-[8px] font-black text-amber-600 uppercase mb-1.5 tracking-wider">{t.pending}</p>
              <p className="text-[12px] font-black text-amber-900 leading-none">{loanStats.pendingCount}</p>
            </div>
          </div>

          <div className="px-2 mt-2">
             <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2 opacity-60">
                {t.loan_status}
             </h3>
          </div>

          {userLoans.length > 0 ? (
            <div className="space-y-3">
              {userLoans.map(loan => (
                <div key={loan.id} className="bg-white rounded-[24px] border border-slate-100 shadow-sm overflow-hidden relative group">
                  <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    loan.status === 'APPROVED' ? 'bg-emerald-500' : 
                    loan.status === 'REJECTED' ? 'bg-rose-500' : 
                    'bg-amber-500'
                  }`}></div>
                  
                  <div className="p-5 pl-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-lg font-black text-slate-900 tracking-tighter">रु {loan.amount.toLocaleString()}</p>
                        <p className="text-[9px] font-bold text-emerald-700 uppercase tracking-widest leading-none mt-1">{t.loan_purpose}: {loan.purpose}</p>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`text-[7px] font-black px-2 py-0.5 rounded-md border uppercase ${
                          loan.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                          loan.status === 'REJECTED' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                          'bg-amber-50 text-amber-600 border-amber-100 animate-pulse'
                        }`}>
                          {loan.status === 'APPROVED' ? t.approved : loan.status === 'REJECTED' ? t.rejected : t.pending}
                        </span>
                        
                        {/* Edit Button for Pending Loans */}
                        {loan.status === 'PENDING' && onEditLoanRequest && (
                          <button 
                            onClick={() => onEditLoanRequest(loan)}
                            className="bg-slate-100 hover:bg-emerald-100 text-slate-500 hover:text-emerald-700 p-1.5 rounded-lg transition-colors border border-slate-200"
                            title="Edit Pending Request"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                      <div className="flex items-center gap-3">
                         <div className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-[9px] font-black text-slate-400 uppercase">{loan.repaymentMonths} {t.months}</span>
                         </div>
                         <span className="text-[9px] font-black text-slate-300 uppercase">
                          {new Date(loan.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 bg-slate-50/50 rounded-[32px] border-2 border-dashed border-slate-100 mx-1">
               <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">
                 {language === 'ne' ? 'हाल कुनै ऋणको इतिहास छैन' : 'No active or past loans found'}
               </p>
            </div>
          )}
        </section>
      )}
    </div>
  );
};

export default Profile;
