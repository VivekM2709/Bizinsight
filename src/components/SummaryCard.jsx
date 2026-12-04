import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';

export const SummaryCard = ({ 
  title, 
  value, 
  change, 
  isLoss = false, 
  isCount = false,
  comparisonText = "vs previous period",
  icon: Icon,
  colorScheme = "indigo"
}) => {
  const { fmt } = useCurrency();

  const isPositive = parseFloat(change) >= 0;
  const isGood = isLoss ? !isPositive : isPositive;

  const getGradient = () => {
    switch (colorScheme) {
      case 'emerald': return 'from-emerald-500/10 to-teal-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/30';
      case 'rose': return 'from-rose-500/10 to-pink-500/5 text-rose-600 dark:text-rose-400 border-rose-200/50 dark:border-rose-900/30';
      case 'amber': return 'from-amber-500/10 to-orange-500/5 text-amber-600 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30';
      case 'blue': return 'from-blue-500/10 to-cyan-500/5 text-blue-600 dark:text-blue-400 border-blue-200/50 dark:border-blue-900/30';
      default: return 'from-indigo-500/10 to-purple-500/5 text-indigo-600 dark:text-indigo-400 border-indigo-200/50 dark:border-indigo-900/30';
    }
  };

  return (
    <div className="card-hover p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm relative overflow-hidden group">
      {/* Subtle Background Accent */}
      <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl ${getGradient()} rounded-bl-full pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity`} />

      <div className="flex items-start justify-between mb-3 relative z-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">{title}</span>
        <div className={`p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-800/80 ${getGradient()}`}>
          {Icon ? <Icon className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
        </div>
      </div>

      <div className="relative z-10">
        <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          {isCount ? value : fmt(value)}
        </h3>

        <div className="flex items-center space-x-2 mt-3 text-xs">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-md font-bold ${
            isGood 
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300' 
              : 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
          }`}>
            {isPositive ? (
              <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />
            )}
            {Math.abs(parseFloat(change || 0)).toFixed(1)}%
          </span>

          <span className="text-slate-600 dark:text-slate-400">{comparisonText}</span>
        </div>
      </div>
    </div>
  );
};
