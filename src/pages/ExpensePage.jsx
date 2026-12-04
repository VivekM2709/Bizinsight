import React from 'react';
import { CreditCard, PieChart as PieIcon, ArrowDownRight } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { useData } from '../context/DataContext';
import { useCurrency } from '../context/CurrencyContext';
import { DateRangeFilter } from '../components/DateRangeFilter';

export const ExpensePage = () => {
  const { metrics, expenseCategories } = useData();
  const { fmt, fmtCompact } = useCurrency();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-6 h-6 text-amber-500" />
            Expense Analytics & Cost Control
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Cost breakdown, operational overheads, and monthly spending trends</p>
        </div>
        <DateRangeFilter />
      </div>

      {/* Expense Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Total Operating Expenses</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-amber-600 dark:text-amber-400">{fmt(metrics.totalExpenses)}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 flex items-center gap-1">
            <ArrowDownRight className="w-3.5 h-3.5 text-amber-500" />
            <span className="font-bold text-amber-600">+{metrics.expenseChange.toFixed(1)}%</span> vs prior window
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Largest Expense Category</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">Salaries (52.5%)</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Payroll accounts for {fmt(420000)}/mo</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Cost Efficiency Index</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">64.0%</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Expenses as % of Total Revenue</p>
        </div>
      </div>

      {/* Monthly Expense Trend */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">Monthly Expense Trend</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">Historical expenditure tracking for the past 12 months</p>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metrics.slicedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tickFormatter={(v) => fmtCompact(v)} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip formatter={(v) => fmt(v)} />
              <Bar dataKey="expenses" name="Monthly Expenses" fill="#f59e0b" radius={[6, 6, 0, 0]} maxBarSize={36} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown & Ledger Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Category Pie */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-amber-500" />
            Expense Distribution by Category
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">Percentage share per spending category</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {expenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => fmt(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Category Table */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">Expense Categories Ledger</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Detailed monthly allocation</p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase">
                  <th className="py-3 px-2">Category</th>
                  <th className="py-3 px-2 text-right">Monthly Spend</th>
                  <th className="py-3 px-2 text-right">Allocation %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {expenseCategories.map((cat) => (
                  <tr key={cat.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-3 px-2 font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                      <span>{cat.name}</span>
                    </td>
                    <td className="py-3 px-2 text-right font-bold text-slate-900 dark:text-white">{fmt(cat.value)}</td>
                    <td className="py-3 px-2 text-right font-semibold text-slate-600 dark:text-slate-400">{cat.percentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
