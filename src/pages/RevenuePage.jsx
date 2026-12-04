import React from 'react';
import { TrendingUp, DollarSign, Award, ArrowUpRight, Filter } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Legend } from 'recharts';
import { useData } from '../context/DataContext';
import { useCurrency } from '../context/CurrencyContext';
import { DateRangeFilter } from '../components/DateRangeFilter';

export const RevenuePage = () => {
  const { metrics, monthlyData, departments } = useData();
  const { fmt, fmtCompact } = useCurrency();

  const avgMonthlyRev = metrics.slicedData.length > 0 
    ? metrics.totalRevenue / metrics.slicedData.length 
    : 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-emerald-500" />
            Revenue Analytics & Streams
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Detailed revenue performance, source breakdown, and trajectory</p>
        </div>
        <DateRangeFilter />
      </div>

      {/* Top Key Revenue Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Total Revenue</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{fmt(metrics.totalRevenue)}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />
            <span className="font-bold text-emerald-600">+{metrics.revenueGrowth.toFixed(1)}%</span> vs prior window
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Monthly Average Revenue</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">{fmt(avgMonthlyRev)}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Normalized run-rate across periods</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Peak Revenue Month</p>
          <h3 className="text-2xl md:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">December</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Recorded high of {fmt(1250000)}</p>
        </div>
      </div>

      {/* Main Chart: Revenue Stream Trend */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">Revenue Trajectory Chart</h2>
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">Historical revenue trajectory over 12 months</p>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={metrics.slicedData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tickFormatter={(v) => fmtCompact(v)} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip formatter={(v) => fmt(v)} />
              <Area type="monotone" dataKey="revenue" name="Total Revenue" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Department Revenue Streams Breakdown Table & Stacked Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Stacked Department Revenue */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">Revenue by Stream / Department</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">Sales vs Tech vs Marketing contributions</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={metrics.slicedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <YAxis tickFormatter={(v) => fmtCompact(v)} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip formatter={(v) => fmt(v)} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="salesRev" name="Sales Dept" stackId="a" fill="#4f46e5" />
                <Bar dataKey="techRev" name="Tech Products" stackId="a" fill="#3b82f6" />
                <Bar dataKey="mktgRev" name="Marketing Services" stackId="a" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Revenue Contribution Table */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1">Department Revenue Ledger</h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Direct income generated per department</p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold uppercase">
                  <th className="py-3 px-2">Department</th>
                  <th className="py-3 px-2">Head</th>
                  <th className="py-3 px-2 text-right">Revenue Generated</th>
                  <th className="py-3 px-2 text-right">Share %</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {departments.map((dept) => {
                  const share = metrics.totalRevenue > 0 
                    ? ((dept.revenueContribution / metrics.totalRevenue) * 100).toFixed(1) 
                    : '0';
                  return (
                    <tr key={dept.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-2 font-bold text-slate-800 dark:text-slate-200">{dept.name}</td>
                      <td className="py-3 px-2 text-slate-600 dark:text-slate-400">{dept.head}</td>
                      <td className="py-3 px-2 text-right font-bold text-emerald-600 dark:text-emerald-400">{fmt(dept.revenueContribution)}</td>
                      <td className="py-3 px-2 text-right font-semibold text-slate-600 dark:text-slate-400">{share}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
};
