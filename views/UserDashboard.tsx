
import React, { useState, useEffect } from 'react';
import { User, Transaction, LoanRequest, Language, translations } from '../types';
import { getFinancialAdvice } from '../geminiService';

interface Props {
  user: User;
  transactions: Transaction[];
  onSubmitLoan: (amount: number, purpose: string, repaymentMonths: number, editId?: string) => void;
  onAddTransaction: (t: Transaction) => void;
  language: Language;
  editingLoan: LoanRequest | null;
  onCancelEdit: () => void;
}

const UserDashboard: React.FC<Props> = ({ user, transactions, onSubmitLoan, onAddTransaction, language, editingLoan, onCancelEdit }) => {
  const [advice, setAdvice] = useState<string>('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [showLoanModal, setShowLoanModal] = useState(false);
  
  // Repayment State
  const [showRepayModal, setShowRepayModal] = useState(false);
  const [repayAmount, setRepayAmount] = useState('');
  const [isConfirmingRepay, setIsConfirmingRepay] = useState(false);

  // Form State for Loan Request
  const [loanAmount, setLoanAmount] = useState('');
  const [loanPurpose, setLoanPurpose] = useState('');
  const [repaymentMonths, setRepaymentMonths] = useState(6);
  const [purposeError, setPurposeError] = useState('');
  const [editingLoanId, setEditingLoanId] = useState<string | null>(null);
  
  // EMI Calculator State
  const [calcAmount, setCalcAmount] = useState(50000);
  const [calcMonths, setCalcMonths] = useState(12);
  
  const t = translations[language];

  // Sorting transactions by date descending for the history section
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  useEffect(() => {
    if (editingLoan) {
      setLoanAmount(editingLoan.amount.toString());
      setLoanPurpose(editingLoan.purpose);
      setRepaymentMonths(editingLoan.repaymentMonths);
      setEditingLoanId(editingLoan.id);
      setShowLoanModal(true);
    }
  }, [editingLoan]);

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoadingAdvice(true);
      const res = await getFinancialAdvice(user.balance, transactions);
      setAdvice(res || '');
      setLoadingAdvice(false);
    };
    fetchAdvice();
  }, [user.balance, language]);

  const monthlyInterestRate = 0.01;
  const monthlyInterest = user.balance * monthlyInterestRate;

  const handleLoanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loanPurpose.trim().length >= 5 && loanAmount && !isNaN(Number(loanAmount))) {
      onSubmitLoan(Number(loanAmount), loanPurpose.trim(), repaymentMonths, editingLoanId || undefined);
      setShowLoanModal(false);
      resetForm();
    }
  };

  const handleRepaySubmit = () => {
    const amount = Number(repayAmount);
    if (amount > 0 && amount <= user.loanBalance) {
      onAddTransaction({
        id: Math.random().toString(36).substr(2, 9),
        userId: user.id,
        type: 'REPAYMENT',
        amount: amount,
        date: new Date().toISOString(),
        description: 'Self Loan Repayment',
        status: 'COMPLETED'
      });
      setShowRepayModal(false);
      setRepayAmount('');
      setIsConfirmingRepay(false);
    } else {
      alert(language === 'ne' ? 'कृपया मान्य रकम हाल्नुहोस् (बाँकी ऋण भन्दा कम)।' : 'Please enter a valid amount (less than or equal to loan balance).');
    }
  };

  const resetForm = () => {
    setLoanAmount('');
    setLoanPurpose('');
    setRepaymentMonths(6);
    setPurposeError('');
    setEditingLoanId(null);
    onCancelEdit();
  };

  const getTransactionIcon = (type: Transaction['type']) => {
    switch(type) {
      case 'DEPOSIT': 
        return <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center border border-emerald-200"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M7 11l5-5m0 0l5 5m-5-5v12" /></svg></div>;
      case 'LOAN':
        return <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center border border-amber-200"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>;
      case 'REPAYMENT':
        return <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center border border-blue-200"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg></div>;
      case 'WITHDRAW':
        return <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center border border-rose-200"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 13l-5 5m0 0l-5-5m5 5V6" /></svg></div>;
      default:
        return <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center border border-slate-200"><svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg></div>;
    }
  };

  const getTransactionLabel = (type: Transaction['type']) => {
    switch(type) {
      case 'DEPOSIT': return language === 'ne' ? 'बचत जम्मा' : 'Savings Deposit';
      case 'LOAN': return language === 'ne' ? 'ऋण लगानी' : 'Loan Disbursement';
      case 'REPAYMENT': return language === 'ne' ? 'ऋण भुक्तानी' : 'Loan Repayment';
      case 'WITHDRAW': return language === 'ne' ? 'रकम झिकेको' : 'Withdrawal';
      default: return type;
    }
  };

  return (
    <div className="space-y-5 pb-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-emerald-800 p-6 rounded-[32px] text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative z-10">
            <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest mb-1">{t.balance}</p>
            <h3 className="text-3xl font-black">रु {user.balance.toLocaleString()}</h3>
            <div className="mt-4 flex items-center justify-between bg-white/10 p-2 rounded-xl border border-white/10 backdrop-blur-sm">
              <span className="text-emerald-200 text-[8px] font-bold uppercase">ब्याज (१%)</span>
              <span className="text-sm font-black">रु {monthlyInterest.toFixed(0)}</span>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-[32px] text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          <div className="relative z-10">
            <p className="text-amber-200 text-[10px] font-black uppercase tracking-widest mb-1">{t.loan_balance}</p>
            <h3 className="text-3xl font-black">रु {user.loanBalance.toLocaleString()}</h3>
            <div className="mt-4 flex items-center justify-between bg-white/10 p-2 rounded-xl border border-white/10 backdrop-blur-sm">
              <span className="text-slate-400 text-[8px] font-bold uppercase">खाता नम्बर</span>
              <span className="text-xs font-black truncate">{user.accountNumber}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button 
          onClick={() => { resetForm(); setShowLoanModal(true); }}
          className="p-5 bg-slate-900 text-white rounded-[28px] font-black flex flex-col items-center gap-1.5 shadow-lg active:scale-95 transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          <span className="text-[10px] uppercase tracking-tighter">{t.request_loan}</span>
        </button>
        <button 
          onClick={() => { setRepayAmount(''); setIsConfirmingRepay(false); setShowRepayModal(true); }}
          disabled={user.loanBalance <= 0}
          className={`p-5 rounded-[28px] font-black flex flex-col items-center gap-1.5 shadow-sm transition ${
            user.loanBalance > 0 
              ? 'bg-white border border-emerald-100 text-emerald-800 active:bg-emerald-50' 
              : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-60'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          <span className="text-[10px] uppercase tracking-tighter">{language === 'ne' ? 'ऋण भुक्तानी' : 'Loan Repay'}</span>
        </button>
      </div>

      {/* Transaction History Section */}
      <div className="bg-white rounded-[32px] p-6 border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-5">
           <h4 className="font-black text-emerald-900 text-[10px] uppercase tracking-widest">{t.recent_activity}</h4>
           <div className="px-2 py-0.5 bg-emerald-50 rounded-lg border border-emerald-100 text-[8px] font-bold text-emerald-600 uppercase tracking-tight">
             Live History
           </div>
        </div>
        <div className="space-y-4">
          {sortedTransactions.length > 0 ? sortedTransactions.map(tx => (
            <div key={tx.id} className="flex items-center justify-between group animate-in slide-in-from-right-2 duration-300 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
              <div className="flex items-center gap-3">
                {getTransactionIcon(tx.type)}
                <div>
                  <p className="font-black text-[12px] text-slate-900 leading-none mb-1 uppercase tracking-tight">
                    {getTransactionLabel(tx.type)}
                  </p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                    {new Date(tx.date).toLocaleDateString(language === 'ne' ? 'ne-NP' : 'en-US', { day: '2-digit', month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-black text-[13px] whitespace-nowrap ${tx.type === 'DEPOSIT' ? 'text-emerald-700' : tx.type === 'LOAN' ? 'text-amber-700' : tx.type === 'REPAYMENT' ? 'text-blue-700' : 'text-rose-700'}`}>
                  {tx.type === 'WITHDRAW' ? '-' : '+'} रु {tx.amount.toLocaleString()}
                </p>
                <p className="text-[8px] text-slate-300 font-bold uppercase tracking-tighter truncate max-w-[100px]">{tx.description}</p>
              </div>
            </div>
          )) : (
            <div className="text-center py-10">
               <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
               </div>
               <p className="text-[10px] text-slate-300 font-black uppercase tracking-widest">No transaction history found</p>
            </div>
          )}
        </div>
      </div>

      {/* AI Assistant Insight */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 p-5 rounded-[28px] shadow-sm">
        <div className="flex items-center gap-2 mb-2">
           <div className="w-7 h-7 bg-amber-200 rounded-lg flex items-center justify-center text-amber-700">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
           </div>
           <h4 className="text-amber-800 font-black text-[10px] uppercase tracking-widest">AI Insight</h4>
        </div>
        <p className="text-amber-900 text-xs leading-relaxed font-medium italic">
          {loadingAdvice ? 'Processing financial health...' : advice || 'बचत गर्दै जानुहोस्, भविष्य उज्ज्वल हुनेछ!'}
        </p>
      </div>

      {/* Modals and Forms below remain mostly same for functionality */}
      {showRepayModal && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
           <div className={`bg-white p-8 rounded-[32px] w-full max-w-sm space-y-6 shadow-2xl animate-in zoom-in-95 duration-200 border-t-8 border-blue-600`}>
              <div className="text-center">
                 <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">
                   {isConfirmingRepay ? t.confirm_repayment : t.post_repayment}
                 </h3>
                 <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest mt-1">
                   Member: {user.name}
                 </p>
              </div>

              {!isConfirmingRepay ? (
                <div className="space-y-4">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-300 text-lg">रु</span>
                    <input 
                      type="number" 
                      placeholder="0.00" 
                      max={user.loanBalance}
                      className="w-full p-5 pl-10 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-blue-500 font-black text-2xl text-center shadow-inner" 
                      value={repayAmount} 
                      onChange={e => setRepayAmount(e.target.value)} 
                    />
                  </div>
                  <p className="text-[10px] text-center font-bold text-slate-400 uppercase">
                    {language === 'ne' ? 'कुल तिर्न बाँकी ऋण' : 'Total Outstanding'}: रु {user.loanBalance.toLocaleString()}
                  </p>
                  <button 
                    onClick={() => setIsConfirmingRepay(true)} 
                    disabled={!repayAmount || Number(repayAmount) <= 0 || Number(repayAmount) > user.loanBalance} 
                    className="w-full py-4 bg-blue-700 text-white rounded-2xl font-black uppercase text-[11px] shadow-lg disabled:opacity-30 active:scale-95 transition"
                  >
                    Review Repayment
                  </button>
                  <button onClick={() => setShowRepayModal(false)} className="w-full py-2 text-slate-400 font-black uppercase text-[10px]">{t.cancel}</button>
                </div>
              ) : (
                <div className="space-y-6 text-center">
                  <div className="bg-slate-50 p-5 rounded-3xl border-2 border-dashed border-slate-200">
                     <p className="text-[10px] font-black uppercase text-slate-400">Repayment Amount</p>
                     <p className="text-2xl font-black text-blue-700 mt-1">रु {Number(repayAmount).toLocaleString()}</p>
                  </div>
                  <button 
                    onClick={handleRepaySubmit} 
                    className="w-full py-5 bg-blue-700 text-white rounded-2xl font-black uppercase text-[12px] shadow-xl active:scale-95 transition"
                  >
                    Confirm Repayment
                  </button>
                  <button onClick={() => setIsConfirmingRepay(false)} className="w-full py-2 text-slate-400 font-black uppercase text-[9px]">Edit Amount</button>
                </div>
              )}
           </div>
        </div>
      )}

      {/* Loan Request Modal */}
      {showLoanModal && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
           <div className="bg-white p-6 rounded-[32px] w-full max-w-sm space-y-4 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="text-center">
                 <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">
                    {editingLoanId ? (language === 'ne' ? 'ऋण अनुरोध सम्पादन' : 'Edit Loan Request') : t.request_loan}
                 </h3>
                 <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-1">Please provide accurate details</p>
              </div>
              <form onSubmit={handleLoanSubmit} className="space-y-4">
                <div>
                   <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">{t.amount}</label>
                   <input 
                      type="number" required value={loanAmount} onChange={e => setLoanAmount(e.target.value)}
                      placeholder="रु 0"
                      className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-black text-lg shadow-inner"
                   />
                </div>
                <div>
                   <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">{t.loan_purpose}</label>
                   <input 
                      type="text" required value={loanPurpose} 
                      onChange={e => {
                        setLoanPurpose(e.target.value);
                        if (e.target.value.trim().length >= 5) setPurposeError('');
                      }}
                      placeholder={language === 'ne' ? 'ऋण के को लागि?' : 'Purpose of loan'}
                      className={`w-full p-4 bg-slate-50 rounded-2xl border-2 transition-all font-bold text-sm shadow-inner border-transparent focus:border-emerald-500 focus:ring-0`}
                   />
                </div>
                <div>
                   <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">{t.repayment_period}</label>
                   <div className="grid grid-cols-3 gap-2">
                     {[3, 6, 12].map(m => (
                       <button
                         key={m} type="button" onClick={() => setRepaymentMonths(m)}
                         className={`py-2 rounded-xl text-[10px] font-black uppercase border-2 transition-all ${
                           repaymentMonths === m 
                             ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' 
                             : 'bg-white border-slate-100 text-slate-400'
                         }`}
                       >
                         {m} {t.months}
                       </button>
                     ))}
                   </div>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                   <button 
                     type="submit" 
                     className={`w-full py-4 rounded-2xl font-black uppercase text-[11px] shadow-lg transition active:scale-95 bg-slate-900 text-white`}
                   >
                      {editingLoanId ? (language === 'ne' ? 'अपडेट गर्नुहोस्' : 'Update Loan') : t.confirm}
                   </button>
                   <button 
                     type="button" onClick={resetForm} 
                     className="w-full py-2 text-slate-400 font-black uppercase text-[9px] hover:text-slate-600 transition"
                   >
                      {t.cancel}
                   </button>
                </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
