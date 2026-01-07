
import React, { useState, useMemo } from 'react';
import { Transaction, User, Language, translations } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend 
} from 'recharts';

interface Props {
  user: User;
  transactions: Transaction[];
  language: Language;
}

const Reports: React.FC<Props> = ({ user, transactions, language }) => {
  const [dateRange, setDateRange] = useState({
    start: new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  });

  const t = translations[language];

  // Filter and group transactions for chart data
  const chartData = useMemo(() => {
    const filtered = transactions.filter(t => {
      const tDate = new Date(t.date).getTime();
      const start = new Date(dateRange.start).getTime();
      const end = new Date(dateRange.end).getTime();
      return tDate >= start && tDate <= end;
    });

    // Group by month
    const groups: Record<string, { month: string, deposits: number, withdrawals: number, total: number }> = {};
    
    // Sort transactions by date ascending to calculate running total
    const sorted = [...filtered].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    let runningTotal = user.balance - filtered.reduce((acc, curr) => {
        if(curr.type === 'DEPOSIT' || curr.type === 'LOAN') return acc + curr.amount;
        if(curr.type === 'WITHDRAW' || curr.type === 'REPAYMENT') return acc - curr.amount;
        return acc;
    }, 0);

    sorted.forEach(t => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleString(language === 'ne' ? 'ne-NP' : 'en-US', { month: 'short' });

      if (!groups[key]) {
        groups[key] = { month: monthLabel, deposits: 0, withdrawals: 0, total: 0 };
      }

      if (t.type === 'DEPOSIT') {
        groups[key].deposits += t.amount;
      } else if (t.type === 'WITHDRAW') {
        groups[key].withdrawals += t.amount;
      }
      
      if (t.type === 'DEPOSIT' || t.type === 'LOAN') runningTotal += t.amount;
      else if (t.type === 'WITHDRAW' || t.type === 'REPAYMENT') runningTotal -= t.amount;
      
      groups[key].total = runningTotal;
    });

    return Object.values(groups);
  }, [transactions, dateRange, language, user.balance]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="px-2">
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{t.reports}</h2>
        <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">
          {user.role === 'ADMIN' ? 'Cooperative Overview' : 'Financial Activity Analysis'}
        </p>
      </div>

      {/* Date Filters */}
      <section className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">From</label>
            <input 
              type="date" 
              value={dateRange.start}
              onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
              className="w-full p-3 bg-slate-50 border-none rounded-2xl text-xs font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div>
            <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5 ml-1">To</label>
            <input 
              type="date" 
              value={dateRange.end}
              onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
              className="w-full p-3 bg-slate-50 border-none rounded-2xl text-xs font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>
      </section>

      {/* Savings Trend Chart */}
      <section className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <h3 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-6">Balance Trend (रु)</h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                width={40}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: '800' }}
              />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#059669" 
                strokeWidth={4} 
                dot={{ r: 4, fill: '#059669', strokeWidth: 2, stroke: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
                name="Total Balance"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Detailed Inflow vs Outflow Chart */}
      <section className="bg-white p-6 rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <h3 className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-6">
          Monthly Inflow vs Outflow (रु)
        </h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }} 
                width={40}
              />
              <Tooltip 
                cursor={{ fill: '#f8fafc' }}
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', fontSize: '12px', fontWeight: '800' }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px', fontSize: '10px', fontWeight: '800', textTransform: 'uppercase' }}
              />
              <Bar 
                dataKey="deposits" 
                fill="#10b981" 
                radius={[6, 6, 0, 0]} 
                name={language === 'ne' ? 'जम्मा' : 'Deposits'}
              />
              <Bar 
                dataKey="withdrawals" 
                fill="#f43f5e" 
                radius={[6, 6, 0, 0]} 
                name={language === 'ne' ? 'निकासी' : 'Withdrawals'}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Data Insights Summary */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-emerald-700 p-5 rounded-[32px] text-white shadow-lg">
          <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Avg. Monthly Deposit</p>
          <p className="text-lg font-black mt-1">रु {(chartData.reduce((acc, c) => acc + c.deposits, 0) / (chartData.length || 1)).toFixed(0)}</p>
        </div>
        <div className="bg-slate-900 p-5 rounded-[32px] text-white shadow-lg">
          <p className="text-[8px] font-black uppercase tracking-widest opacity-60">Avg. Monthly Withdrawal</p>
          <p className="text-lg font-black mt-1 text-rose-400">
            रु {(chartData.reduce((acc, c) => acc + c.withdrawals, 0) / (chartData.length || 1)).toFixed(0)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Reports;
