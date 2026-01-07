
import React, { useState } from 'react';
import { User, Transaction, LoanRequest, Language, translations } from '../types';

interface Props {
  users: User[];
  allTransactions: Transaction[];
  loanRequests: LoanRequest[];
  onUpdateLoan: (id: string, status: 'APPROVED' | 'REJECTED') => void;
  onAddUser: (user: User) => void;
  onUpdateMember: (user: User) => void;
  onRemoveUser: (userId: string) => void;
  onAddTransaction: (t: Transaction) => void;
  onUpdateUserStatus: (userId: string, status: 'ACTIVE' | 'SUSPENDED') => void;
  onUpdateAdminPassword: (newPass: string) => void;
  onUpdateBranding: (name: string, subtitle: string) => void;
  currentBranding: { name: string, subtitle: string };
  language: Language;
}

const AdminDashboard: React.FC<Props> = ({ 
  users, 
  allTransactions, 
  loanRequests, 
  onUpdateLoan, 
  onAddUser, 
  onUpdateMember,
  onRemoveUser, 
  onAddTransaction, 
  onUpdateUserStatus,
  onUpdateAdminPassword,
  onUpdateBranding,
  currentBranding,
  language 
}) => {
  const [activeTab, setActiveTab] = useState<'MEMBERS' | 'HISTORY' | 'LOANS' | 'SYSTEM'>('MEMBERS');
  const [loanFilter, setLoanFilter] = useState<'PENDING' | 'HISTORY'>('PENDING');
  
  const [showAddModal, setShowAddModal] = useState(false);
  const [editTarget, setEditTarget] = useState<User | null>(null);
  const [depositTarget, setDepositTarget] = useState<User | null>(null);
  const [repaymentTarget, setRepaymentTarget] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  
  const [amountInput, setAmountInput] = useState('');
  const [isConfirmingAction, setIsConfirmingAction] = useState(false);
  const [newName, setNewName] = useState('');
  const [newMobile, setNewMobile] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [brandingName, setBrandingName] = useState(currentBranding.name);
  const [brandingSub, setBrandingSub] = useState(currentBranding.subtitle);
  const [newAdminPass, setNewAdminPass] = useState('');

  const t_meta = translations[language];

  const totalCapital = users.reduce((acc, curr) => acc + curr.balance, 0);
  const pendingLoans = loanRequests.filter(l => l.status === 'PENDING');

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    onAddUser({
      id: Math.random().toString(36).substr(2, 9),
      name: newName,
      email: newMobile,
      mobileNumber: newMobile,
      role: 'USER',
      balance: 0,
      loanBalance: 0,
      accountNumber: `MS-${Math.floor(100 + Math.random() * 899)}`,
      status: 'ACTIVE'
    });
    setShowAddModal(false);
    setNewName('');
    setNewMobile('');
  };

  const handleEditMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (editTarget) {
      onUpdateMember({ ...editTarget, name: newName, mobileNumber: newMobile, email: newMobile });
      setEditTarget(null);
      setNewName('');
      setNewMobile('');
    }
  };

  const finalizeAction = (type: 'DEPOSIT' | 'REPAYMENT') => {
    const target = type === 'DEPOSIT' ? depositTarget : repaymentTarget;
    if (!target || !amountInput || Number(amountInput) <= 0) return;
    
    onAddTransaction({
      id: Math.random().toString(36).substr(2, 9),
      userId: target.id,
      type: type,
      amount: Number(amountInput),
      date: new Date().toISOString(),
      description: type === 'DEPOSIT' ? 'Admin Savings Post' : 'Admin Repayment Post',
      status: 'COMPLETED'
    });
    
    setDepositTarget(null);
    setRepaymentTarget(null);
    setAmountInput('');
    setIsConfirmingAction(false);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      onRemoveUser(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  const getUserName = (userId: string) => users.find(u => u.id === userId)?.name || 'Unknown User';

  return (
    <div className="space-y-5 pb-20 animate-in fade-in duration-500">
      {/* Stats Overview */}
      <div className="bg-emerald-800 p-6 rounded-[32px] text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
        <div className="relative z-10">
          <p className="text-emerald-200 text-[10px] font-black uppercase tracking-widest mb-1">{language === 'ne' ? 'कुल सहकारी कोष' : 'Total Cooperative Fund'}</p>
          <h3 className="text-3xl font-black">रु {totalCapital.toLocaleString()}</h3>
          <div className="mt-3 inline-flex items-center gap-1.5 bg-white/10 px-2.5 py-1 rounded-full border border-white/10">
             <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
             <span className="text-[9px] font-bold uppercase">{users.length} {language === 'ne' ? 'सदस्यहरू' : 'Members'}</span>
          </div>
        </div>
      </div>

      {/* Admin Tabs */}
      <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner sticky top-0 z-20 overflow-x-auto custom-scrollbar">
        <button onClick={() => setActiveTab('MEMBERS')} className={`flex-1 min-w-[80px] py-2.5 text-[10px] font-black rounded-xl transition uppercase tracking-tighter ${activeTab === 'MEMBERS' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500'}`}>{t_meta.member}</button>
        <button onClick={() => setActiveTab('LOANS')} className={`flex-1 min-w-[80px] py-2.5 text-[10px] font-black rounded-xl transition uppercase tracking-tighter relative ${activeTab === 'LOANS' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500'}`}>{t_meta.loan_status}{pendingLoans.length > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[8px] flex items-center justify-center animate-bounce">{pendingLoans.length}</span>}</button>
        <button onClick={() => setActiveTab('HISTORY')} className={`flex-1 min-w-[80px] py-2.5 text-[10px] font-black rounded-xl transition uppercase tracking-tighter ${activeTab === 'HISTORY' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500'}`}>{t_meta.recent_activity}</button>
        <button onClick={() => setActiveTab('SYSTEM')} className={`flex-1 min-w-[80px] py-2.5 text-[10px] font-black rounded-xl transition uppercase tracking-tighter ${activeTab === 'SYSTEM' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500'}`}>{t_meta.settings}</button>
      </div>

      {activeTab === 'MEMBERS' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
             <h4 className="font-black text-slate-800 text-[11px] uppercase tracking-widest">{language === 'ne' ? 'सदस्य व्यवस्थापन' : 'Member Management'}</h4>
             <button onClick={() => { setShowAddModal(true); setEditTarget(null); setNewName(''); setNewMobile(''); }} className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl font-black text-[9px] uppercase active:scale-95 transition flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" /></svg>
                {language === 'ne' ? 'नयाँ सदस्य' : 'Add Member'}
             </button>
          </div>

          <div className="relative group px-1">
            <input type="text" placeholder={language === 'ne' ? 'नाम वा मोबाइल नम्बर खोज्नुहोस्...' : 'Search members...'} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-2xl font-bold text-sm shadow-sm outline-none transition-all" />
          </div>

          <div className="space-y-3">
            {users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.mobileNumber.includes(searchQuery)).map(u => (
              <div key={u.id} className="bg-white p-5 rounded-[28px] border border-slate-100 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-700 font-black text-xl">{u.name.charAt(0)}</div>
                    <div>
                      <div className="flex items-center gap-2">
                         <p className="font-black text-slate-900 text-sm leading-none">{u.name}</p>
                         <div className="flex gap-1">
                            <button onClick={() => { setEditTarget(u); setNewName(u.name); setNewMobile(u.mobileNumber); }} className="p-1 text-slate-300 hover:text-emerald-500"><svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                            <button onClick={() => setDeleteTarget(u)} className="p-1 text-slate-300 hover:text-rose-500"><svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                         </div>
                      </div>
                      <p className="text-[10px] text-slate-400 font-bold">{u.mobileNumber}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-emerald-700 uppercase">रु {u.balance.toLocaleString()}</p>
                    <p className={`text-[8px] font-black uppercase ${u.loanBalance > 0 ? 'text-amber-600' : 'text-slate-300'}`}>Loan: रु {u.loanBalance.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setDepositTarget(u); setAmountInput(''); setIsConfirmingAction(false); }} className="flex-1 py-2.5 bg-emerald-700 text-white rounded-xl font-black text-[9px] uppercase active:scale-95 transition shadow-sm">Post Saving</button>
                  <button onClick={() => { setRepaymentTarget(u); setAmountInput(''); setIsConfirmingAction(false); }} className={`flex-1 py-2.5 rounded-xl font-black text-[9px] uppercase active:scale-95 transition shadow-sm ${u.loanBalance > 0 ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-300 cursor-not-allowed'}`} disabled={u.loanBalance <= 0}>Repayment</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
           <div className="bg-white p-8 rounded-[32px] w-full max-w-xs text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-200 border-t-8 border-rose-500">
              <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto mb-2">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">Are you sure?</h3>
                <p className="text-slate-500 text-[10px] font-bold uppercase mt-1 leading-relaxed">
                  All member data for <b>{deleteTarget.name}</b> will be permanently deleted.
                </p>
              </div>
              <div className="space-y-2">
                <button onClick={confirmDelete} className="w-full py-4 bg-rose-600 text-white rounded-2xl font-black uppercase text-[11px] shadow-lg active:scale-95 transition">Delete Member</button>
                <button onClick={() => setDeleteTarget(null)} className="w-full py-2 text-slate-400 font-black uppercase text-[10px]">Go Back</button>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'LOANS' && (
        <div className="space-y-4">
          <div className="flex bg-slate-100 p-1 rounded-xl">
             <button onClick={() => setLoanFilter('PENDING')} className={`flex-1 py-2 text-[9px] font-black rounded-lg uppercase ${loanFilter === 'PENDING' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-400'}`}>Pending Requests</button>
             <button onClick={() => setLoanFilter('HISTORY')} className={`flex-1 py-2 text-[9px] font-black rounded-lg uppercase ${loanFilter === 'HISTORY' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400'}`}>History</button>
          </div>
          <div className="space-y-3">
            {loanRequests.filter(l => loanFilter === 'PENDING' ? l.status === 'PENDING' : l.status !== 'PENDING').map(loan => (
              <div key={loan.id} className="bg-white p-5 rounded-[28px] border border-slate-100 shadow-sm relative overflow-hidden">
                <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${loan.status === 'APPROVED' ? 'bg-emerald-500' : loan.status === 'REJECTED' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase mb-1">{getUserName(loan.userId)}</p>
                    <p className="text-lg font-black text-slate-900">रु {loan.amount.toLocaleString()}</p>
                  </div>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded uppercase ${loan.status === 'APPROVED' ? 'bg-emerald-50 text-emerald-600' : loan.status === 'REJECTED' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'}`}>
                    {loan.status}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-slate-600 mb-4 bg-slate-50 p-3 rounded-xl">"{loan.purpose}"</p>
                {loan.status === 'PENDING' && (
                  <div className="flex gap-2">
                    <button onClick={() => onUpdateLoan(loan.id, 'REJECTED')} className="flex-1 py-2.5 bg-rose-50 text-rose-600 rounded-xl font-black text-[9px] uppercase border border-rose-100">Reject</button>
                    <button onClick={() => onUpdateLoan(loan.id, 'APPROVED')} className="flex-1 py-2.5 bg-emerald-600 text-white rounded-xl font-black text-[9px] uppercase shadow-md">Approve</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'HISTORY' && (
        <div className="space-y-3">
          <h4 className="font-black text-slate-800 text-[11px] uppercase tracking-widest px-1">Global Transaction History</h4>
          {allTransactions.map(tx => (
            <div key={tx.id} className="bg-white p-4 rounded-3xl border border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center text-xs font-black border ${tx.type === 'DEPOSIT' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                  {tx.type === 'DEPOSIT' ? 'S' : 'L'}
                </div>
                <div>
                  <p className="font-black text-slate-900 text-xs leading-none mb-1">{getUserName(tx.userId)}</p>
                  <p className="text-[8px] text-slate-400 font-bold uppercase tracking-widest">{tx.type}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-black text-sm ${tx.type === 'DEPOSIT' ? 'text-emerald-700' : 'text-amber-700'}`}>रु {tx.amount.toLocaleString()}</p>
                <p className="text-[8px] text-slate-300 font-bold">{new Date(tx.date).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Member Edit/Add Modal */}
      {(showAddModal || editTarget) && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-[150] flex items-center justify-center p-4">
           <div className="bg-white p-8 rounded-[32px] w-full max-sm:max-w-xs w-full max-w-sm space-y-6 shadow-2xl animate-in zoom-in-95 duration-200">
              <div className="text-center">
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">{editTarget ? 'Edit Member' : 'New Member'}</h3>
                <p className="text-slate-400 text-[9px] font-black uppercase mt-1">Provide correct information</p>
              </div>
              <form onSubmit={editTarget ? handleEditMember : handleAddMember} className="space-y-4">
                <input type="text" required value={newName} onChange={e => setNewName(e.target.value)} placeholder="Full Name" className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm shadow-inner" />
                <input type="tel" required value={newMobile} onChange={e => setNewMobile(e.target.value)} placeholder="Mobile Number" className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm shadow-inner" />
                <div className="flex flex-col gap-2 pt-2">
                   <button type="submit" className="w-full py-4 bg-emerald-700 text-white rounded-2xl font-black uppercase text-[11px] shadow-lg">Confirm</button>
                   <button type="button" onClick={() => { setShowAddModal(false); setEditTarget(null); }} className="w-full py-2 text-slate-400 font-black uppercase text-[9px]">Cancel</button>
                </div>
              </form>
           </div>
        </div>
      )}

      {/* Transaction Confirmation Modal */}
      {(depositTarget || repaymentTarget) && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
           <div className={`bg-white p-8 rounded-[32px] w-full max-w-sm space-y-6 shadow-2xl animate-in zoom-in-95 duration-200 border-t-8 ${depositTarget ? 'border-emerald-600' : 'border-amber-500'}`}>
              <div className="text-center">
                 <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter">{isConfirmingAction ? 'Verify Action' : 'Record Transaction'}</h3>
                 <p className="text-slate-500 text-[11px] font-black uppercase mt-1">Member: {(depositTarget || repaymentTarget)?.name}</p>
              </div>
              {!isConfirmingAction ? (
                <div className="space-y-4">
                  <input type="number" placeholder="Enter Amount रु" className="w-full p-5 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-black text-2xl text-center shadow-inner" value={amountInput} onChange={e => setAmountInput(e.target.value)} autoFocus />
                  <button onClick={() => setIsConfirmingAction(true)} disabled={!amountInput || Number(amountInput) <= 0} className="w-full py-4 bg-emerald-700 text-white rounded-2xl font-black uppercase text-[11px] shadow-lg disabled:opacity-30">Next</button>
                  <button onClick={() => { setDepositTarget(null); setRepaymentTarget(null); }} className="w-full py-2 text-slate-400 font-black uppercase text-[10px]">Cancel</button>
                </div>
              ) : (
                <div className="space-y-6 text-center">
                  <div className="bg-slate-50 p-5 rounded-3xl border-2 border-dashed border-slate-200">
                     <p className="text-[10px] font-black uppercase text-slate-400">Total Amount</p>
                     <p className="text-2xl font-black text-emerald-700 mt-1">रु {Number(amountInput).toLocaleString()}</p>
                  </div>
                  <button onClick={() => finalizeAction(depositTarget ? 'DEPOSIT' : 'REPAYMENT')} className="w-full py-5 bg-emerald-700 text-white rounded-2xl font-black uppercase text-[12px] shadow-xl">Confirm & Finish</button>
                  <button onClick={() => setIsConfirmingAction(false)} className="w-full py-2 text-slate-400 font-black uppercase text-[9px]">Go Back</button>
                </div>
              )}
           </div>
        </div>
      )}

      {activeTab === 'SYSTEM' && (
        <div className="space-y-6 p-1">
          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
             <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Cooperative Branding</h4>
             <div className="space-y-3">
                <input type="text" placeholder="Coop Name" value={brandingName} onChange={e => setBrandingName(e.target.value)} className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm" />
                <input type="text" placeholder="Subtitle" value={brandingSub} onChange={e => setBrandingSub(e.target.value)} className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm" />
                <button onClick={() => onUpdateBranding(brandingName, brandingSub)} className="w-full py-3.5 bg-emerald-700 text-white rounded-2xl font-black uppercase text-[10px]">Update Branding</button>
             </div>
          </div>
          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
             <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">Security Settings</h4>
             <div className="space-y-3">
                <input type="password" placeholder="New Admin Password" value={newAdminPass} onChange={e => setNewAdminPass(e.target.value)} className="w-full p-4 bg-slate-50 rounded-2xl border-none focus:ring-2 focus:ring-emerald-500 font-bold text-sm" />
                <button onClick={() => { onUpdateAdminPassword(newAdminPass); setNewAdminPass(''); }} className="w-full py-3.5 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px]">Change Password</button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
