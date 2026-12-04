import React from 'react';
import { Building2, Users, TrendingUp, Award, DollarSign, ShieldAlert } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useCurrency } from '../context/CurrencyContext';

export const DepartmentsPage = () => {
  const { departments, metrics } = useData();
  const { fmt } = useCurrency();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Building2 className="w-6 h-6 text-indigo-600" />
          Department Analytics & Efficiency
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">Cross-functional performance scoring, budget utilization, and headcount split</p>
      </div>

      {/* Grid of Department Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => {
          const revShare = metrics.totalRevenue > 0 
            ? ((dept.revenueContribution / metrics.totalRevenue) * 100).toFixed(1)
            : '0';

          return (
            <div 
              key={dept.id}
              className="card-hover p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Dept Top Info */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{dept.name}</h3>
                    <p className="text-xs text-slate-500">Lead: {dept.head}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 font-bold text-xs">
                    Score: {dept.performanceScore}/100
                  </span>
                </div>

                {/* Performance Progress Bar */}
                <div className="mb-6">
                  <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1">
                    <span>Performance Efficiency</span>
                    <span>{dept.performanceScore}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full" 
                      style={{ width: `${dept.performanceScore}%` }}
                    />
                  </div>
                </div>

                {/* Key Dept Stats */}
                <div className="grid grid-cols-2 gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 text-xs mb-4">
                  <div>
                    <span className="text-slate-600 dark:text-slate-400 block font-medium">Headcount</span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-sm">{dept.employees} Members</span>
                  </div>
                  <div>
                    <span className="text-slate-600 dark:text-slate-400 block font-medium">Annual Growth</span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">{dept.growth}</span>
                  </div>
                </div>

                {/* Financial Impact */}
                <div className="space-y-2 text-xs border-t border-slate-100 dark:border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Monthly Budget</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{fmt(dept.budget)}</span>
                  </div>
                  {dept.revenueContribution > 0 && (
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Revenue Contributed</span>
                      <span className="font-bold text-emerald-600">{fmt(dept.revenueContribution)} ({revShare}%)</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
