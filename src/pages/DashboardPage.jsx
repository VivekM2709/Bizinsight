import React from 'react';
import { 
  TrendingUp, 
  Wallet, 
  CreditCard, 
  TrendingDown, 
  Users, 
  Sparkles, 
  ArrowRight,
  Building2,
  PieChart as PieIcon,
  Activity
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  CartesianGrid 
} from 'recharts';
import { useData } from '../context/DataContext';
import { useCurrency } from '../context/CurrencyContext';
import { SummaryCard } from '../components/SummaryCard';
import { DateRangeFilter } from '../components/DateRangeFilter';

export const DashboardPage = ({ setActiveTab }) => {
  const { metrics, expenseCategories, departments, employees, insights, monthlyData } = useData();
  const { fmt, fmtCompact } = useCurrency();

  // Chart tooltips custom styling
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 text-white p-3 rounded-xl shadow-xl text-xs backdrop-blur-md border border-slate-700">
          <p className="font-bold text-slate-300 mb-1">{label}</p>
          {payload.map((entry, index) => (
            <p key={`item-${index}`} style={{ color: entry.color }} className="flex justify-between gap-4 font-semibold">
              <span>{entry.name}:</span>
              <span>{fmt(entry.value)}</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-indigo-900 via-indigo-850 to-blue-900 rounded-3xl p-6 md:p-8 text-white shadow-xl shadow-indigo-900/10 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_70%)] pointer-events-none" />
        
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-indigo-200 text-xs font-semibold mb-3 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>BizInsight AI Operating System</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Good Morning, Vivek 👋
          </h1>
          <p className="text-indigo-200 text-sm mt-1 max-w-xl">
            Here is your business performance overview and AI-driven growth trajectory for today.
          </p>
        </div>

        <div className="relative z-10 self-start md:self-auto">
          <DateRangeFilter />
        </div>
      </div>

      {/* 5 Core Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <SummaryCard
          title="Total Revenue"
          value={metrics.totalRevenue}
          change={metrics.revenueGrowth}
          icon={TrendingUp}
          colorScheme="emerald"
        />
        <SummaryCard
          title="Net Profit"
          value={metrics.netProfit}
          change={metrics.profitGrowth}
          icon={Wallet}
          colorScheme="indigo"
        />
        <SummaryCard
          title="Total Expenses"
          value={metrics.totalExpenses}
          change={metrics.expenseChange}
          isLoss={true}
          icon={CreditCard}
          colorScheme="amber"
        />
        <SummaryCard
          title="Total Loss"
          value={metrics.totalLoss}
          change={-4.2}
          isLoss={true}
          icon={TrendingDown}
          colorScheme="rose"
        />
        <SummaryCard
          title="Total Employees"
          value={employees.length}
          change={8.5}
          isCount={true}
          comparisonText="active team members"
          icon={Users}
          colorScheme="blue"
        />
      </div>

      {/* Row 1 Charts: Revenue vs Expenses & Profit Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Revenue vs Expenses Bar/Line Chart */}
        <div className="lg:col-span-2 p-5 md:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-500" />
                Revenue vs Expenses vs Profit
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">Monthly breakdown for the past 12 months</p>
            </div>
            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 rounded-lg">
              12 Months
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={metrics.slicedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tickFormatter={(v) => fmtCompact(v)} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="revenue" name="Revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} maxBarSize={32} />
                <Bar dataKey="expenses" name="Expenses" fill="#cbd5e1" radius={[6, 6, 0, 0]} maxBarSize={32} />
                <Line type="monotone" dataKey="revenue" name="Trend" stroke="#10b981" strokeWidth={3} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Profit Trend Area Chart */}
        <div className="p-5 md:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                Profit Growth Trend
              </h2>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md">
                +12.4% MoM
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Net profit expansion curve across periods</p>
            
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={metrics.slicedData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="profitGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <YAxis tickFormatter={(v) => fmtCompact(v)} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#profitGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-600 dark:text-slate-400">Current Margin</span>
            <span className="font-bold text-slate-900 dark:text-white">{metrics.profitMargin.toFixed(1)}%</span>
          </div>
        </div>

      </div>

      {/* Row 2 Charts: Expense Breakdown, Department Performance, Employee Growth */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Expense Distribution Pie */}
        <div className="p-5 md:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
            <PieIcon className="w-4 h-4 text-amber-500" />
            Expense Distribution
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Operational costs category breakdown</p>

          <div className="h-48 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategories}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {expenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => fmt(value)} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 mt-2 max-h-36 overflow-y-auto">
            {expenseCategories.map((cat) => (
              <div key={cat.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-slate-600 dark:text-slate-300 font-medium">{cat.name}</span>
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{cat.percentage}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Department Performance Bar */}
        <div className="p-5 md:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-indigo-500" />
            Department Revenue Contribution
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Sales vs Technology vs Marketing</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart layout="vertical" data={departments} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" opacity={0.5} />
                <XAxis type="number" tickFormatter={(v) => fmtCompact(v)} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <YAxis dataKey="name" type="category" tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip formatter={(v) => fmt(v)} />
                <Bar dataKey="revenueContribution" name="Revenue" fill="#6366f1" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Employee Growth Chart & Quick Insights */}
        <div className="p-5 md:p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-blue-500" />
                Employee Growth
              </h2>
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md">
                120 Team Members
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">Headcount scaling over the year</p>

            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData} margin={{ top: 5, right: 10, left: -25, bottom: 0 }}>
                  <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="employees" name="Employees" stroke="#3b82f6" strokeWidth={3} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setActiveTab('ai-insights')}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-600 dark:text-indigo-300 font-bold text-xs flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-500" />
                View {insights.length} AI Business Insights
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
