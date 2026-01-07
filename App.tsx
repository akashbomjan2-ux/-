
import React, { useState, useEffect } from 'react';
import { User, Transaction, LoanRequest, Language, translations } from './types';
import Login from './views/Login';
import UserDashboard from './views/UserDashboard';
import AdminDashboard from './views/AdminDashboard';
import Settings from './views/Settings';
import Profile from './views/Profile';
import Reports from './views/Reports';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

const STORAGE_KEY_USERS = 'mahila_coop_users_v2';
const STORAGE_KEY_TXS = 'mahila_coop_txs_v2';
const STORAGE_KEY_LOANS = 'mahila_coop_loans_v2';
const STORAGE_KEY_CONFIG = 'mahila_coop_config_v2';

const INITIAL_USERS: User[] = [
  { id: 'admin-root', name: 'Super Admin', email: 'admin', mobileNumber: '9800000000', role: 'ADMIN', balance: 0, loanBalance: 0, accountNumber: 'ADMIN-001', status: 'ACTIVE' },
];

const INITIAL_TRANSACTIONS: Transaction[] = [];

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [viewState, setViewState] = useState<'LOGIN' | 'APP'>('LOGIN');
  const [activeTab, setActiveTab] = useState<'HOME' | 'REPORTS' | 'SETTINGS' | 'PROFILE'>('HOME');
  const [language, setLanguage] = useState<Language>('ne');
  const [smsNotification, setSmsNotification] = useState<{show: boolean, msg: string, to: string} | null>(null);
  
  const [loanToEdit, setLoanToEdit] = useState<LoanRequest | null>(null);
  
  const [systemConfig, setSystemConfig] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_CONFIG);
    return saved ? JSON.parse(saved) : {
      adminPassword: 'Nepal@123',
      coopName: '',
      coopSubtitle: ''
    };
  });

  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_USERS);
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });
  
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_TXS);
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });
  
  const [loanRequests, setLoanRequests] = useState<LoanRequest[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_LOANS);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_TXS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_LOANS, JSON.stringify(loanRequests));
  }, [loanRequests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(systemConfig));
  }, [systemConfig]);

  useEffect(() => {
    if (smsNotification) {
      const timer = setTimeout(() => setSmsNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [smsNotification]);

  const sendSMS = (mobile: string, name: string, type: string, amount: number) => {
    const msg = language === 'ne' 
      ? `नमस्ते ${name}, तपाईंको खातामा रु ${amount.toLocaleString()} ${type} भएको छ। धन्यवाद!`
      : `Hello ${name}, Rs ${amount.toLocaleString()} has been ${type} to your account. Thank you!`;
    setSmsNotification({ show: true, msg, to: mobile });
  };

  const handleLogin = (id: string, password?: string) => {
    if (id === 'admin' || id === '9800000000') {
      if (password === systemConfig.adminPassword) {
        const admin = users.find(u => u.role === 'ADMIN');
        if (admin) {
          setCurrentUser(admin);
          setViewState('APP');
        }
        return;
      } else {
        alert(language === 'ne' ? 'पासवर्ड मिलेन!' : 'Incorrect Admin password!');
        return;
      }
    }

    const user = users.find(u => (u.mobileNumber === id || u.email === id) && u.role === 'USER');
    if (user) {
      if (user.status === 'SUSPENDED') {
        alert(language === 'ne' ? 'तपाईको खाता निलम्बित छ।' : 'Account suspended.');
        return;
      }
      setCurrentUser(user);
      setViewState('APP');
    } else {
      alert(language === 'ne' ? 'सदस्य फेला परेन। कृपया मोबाइल नम्बर जाँच्नुहोस्। ' : 'Member not found.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setViewState('LOGIN');
    setActiveTab('HOME');
    setLoanToEdit(null);
  };

  const addUser = (newUser: User) => {
    setUsers(prev => [...prev, newUser]);
  };

  const updateMember = (updatedUser: User) => {
    setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const removeUser = (userId: string) => {
    if (confirm(language === 'ne' ? 'के तपाईं पक्का हुनुहुन्छ? यो सदस्यको सबै डाटा डिलिट हुनेछ।' : 'Are you sure? All member data will be deleted.')) {
      setUsers(prev => prev.filter(u => u.id !== userId));
      setTransactions(prev => prev.filter(t => t.userId !== userId));
      setLoanRequests(prev => prev.filter(l => l.userId !== userId));
    }
  };

  const addTransaction = (t: Transaction) => {
    setTransactions(prev => [t, ...prev]);
    setUsers(prevUsers => prevUsers.map(u => {
      if (u.id === t.userId) {
        let newBalance = u.balance;
        let newLoanBalance = u.loanBalance;
        
        if (t.type === 'DEPOSIT') {
          newBalance += t.amount;
          sendSMS(u.mobileNumber, u.name, language === 'ne' ? 'जम्मा' : 'deposited', t.amount);
        }
        else if (t.type === 'LOAN') newLoanBalance += t.amount;
        else if (t.type === 'REPAYMENT') {
          newLoanBalance -= t.amount;
          sendSMS(u.mobileNumber, u.name, language === 'ne' ? 'किस्ता जम्मा' : 'repayment received', t.amount);
        }
        else if (t.type === 'WITHDRAW') newBalance -= t.amount;
        
        const updated = { ...u, balance: newBalance, loanBalance: newLoanBalance };
        if (currentUser?.id === u.id) setCurrentUser(updated);
        return updated;
      }
      return u;
    }));
  };

  const updateLoanStatus = (id: string, status: 'APPROVED' | 'REJECTED') => {
    setLoanRequests(prev => prev.map(l => l.id === id ? { ...l, status } : l));
    if (status === 'APPROVED') {
      const loan = loanRequests.find(l => l.id === id);
      if (loan) {
        addTransaction({
          id: Math.random().toString(36).substr(2, 9),
          userId: loan.userId,
          type: 'LOAN',
          amount: loan.amount,
          date: new Date().toISOString(),
          description: `Approved Loan: ${loan.purpose}`,
          status: 'COMPLETED'
        });
      }
    }
  };

  const updateMemberStatus = (userId: string, status: 'ACTIVE' | 'SUSPENDED') => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, status } : u));
  };

  const updateAdminPassword = (newPass: string) => {
    setSystemConfig(prev => ({ ...prev, adminPassword: newPass }));
    alert(language === 'ne' ? 'एडमिन पासवर्ड परिवर्तन भयो।' : 'Admin password updated.');
  };

  const updateCoopBranding = (name: string, subtitle: string) => {
    setSystemConfig(prev => ({ ...prev, coopName: name, coopSubtitle: subtitle }));
    alert(language === 'ne' ? 'सहकारीको विवरण अपडेट भयो।' : 'Branding updated.');
  };

  const submitLoan = (amount: number, purpose: string, repaymentMonths: number, editId?: string) => {
    if (!currentUser) return;
    
    if (editId) {
      setLoanRequests(prev => prev.map(l => 
        l.id === editId ? { ...l, amount, purpose, repaymentMonths } : l
      ));
      setLoanToEdit(null);
    } else {
      setLoanRequests(prev => [{
          id: Math.random().toString(36).substr(2, 9),
          userId: currentUser.id,
          amount,
          purpose,
          repaymentMonths,
          status: 'PENDING',
          date: new Date().toISOString()
      }, ...prev]);
    }
  };

  if (viewState === 'LOGIN') return <Login onLogin={handleLogin} language={language} />;

  return (
    <div className="fixed inset-0 bg-emerald-950 flex overflow-hidden app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} language={language} />
      
      <div className="flex-1 max-w-2xl h-full bg-slate-50 relative flex flex-col overflow-hidden shadow-2xl md:mx-auto app-content border-x border-emerald-900/20">
        <Navbar 
          user={currentUser!} 
          onLogout={handleLogout} 
          language={language} 
          customName={systemConfig.coopName} 
          customSubtitle={systemConfig.coopSubtitle} 
        />
        
        {smsNotification && (
          <div className="fixed top-6 right-6 z-[999] w-72 bg-white rounded-3xl shadow-2xl border-l-8 border-emerald-500 p-4 animate-in slide-in-from-right duration-300">
            <div className="flex items-start gap-3">
              <div className="bg-emerald-100 p-2 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">SMS Notification</p>
                <p className="text-xs font-bold text-slate-800 leading-tight">{smsNotification.msg}</p>
              </div>
              <button onClick={() => setSmsNotification(null)} className="text-slate-300 hover:text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}

        <main className="flex-1 overflow-y-auto p-4 md:p-6 custom-scrollbar bg-emerald-50/20">
          {activeTab === 'HOME' && (
            currentUser?.role === 'USER' ? (
              <UserDashboard 
                user={currentUser} 
                transactions={transactions.filter(t => t.userId === currentUser.id)}
                onSubmitLoan={submitLoan}
                onAddTransaction={addTransaction}
                language={language}
                editingLoan={loanToEdit}
                onCancelEdit={() => setLoanToEdit(null)}
              />
            ) : (
              <AdminDashboard 
                users={users.filter(u => u.role === 'USER')} 
                allTransactions={transactions}
                loanRequests={loanRequests}
                onUpdateLoan={updateLoanStatus}
                onAddUser={addUser}
                onUpdateMember={updateMember}
                onRemoveUser={removeUser}
                onAddTransaction={addTransaction}
                onUpdateUserStatus={updateMemberStatus}
                onUpdateAdminPassword={updateAdminPassword}
                onUpdateBranding={updateCoopBranding}
                currentBranding={{ name: systemConfig.coopName, subtitle: systemConfig.coopSubtitle }}
                language={language}
              />
            )
          )}

          {activeTab === 'PROFILE' && currentUser && (
            <Profile 
              user={currentUser}
              transactions={transactions.filter(t => t.userId === currentUser.id)}
              loanRequests={loanRequests}
              language={language}
              onEditLoanRequest={(loan) => {
                setLoanToEdit(loan);
                setActiveTab('HOME');
              }}
            />
          )}
          
          {activeTab === 'REPORTS' && currentUser && (
             <Reports user={currentUser} transactions={transactions} language={language} />
          )}

          {activeTab === 'SETTINGS' && <Settings language={language} setLanguage={setLanguage} />}
        </main>
      </div>
    </div>
  );
};

export default App;
