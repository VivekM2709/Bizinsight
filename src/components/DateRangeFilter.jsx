import React from 'react';
import { Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';

export const DateRangeFilter = () => {
  const { dateRange, setDateRange } = useData();

  const FILTER_OPTIONS = [
    { id: 'last7', label: 'Last 7 Days' },
    { id: 'lastMonth', label: 'Last Month' },
    { id: 'last3Months', label: 'Last 3 Months' },
    { id: 'lastYear', label: 'Last Year' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
      <div className="flex items-center gap-1.5 px-2 py-1 text-slate-400">
        <Calendar className="w-4 h-4" />
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 hidden sm:inline">Period:</span>
      </div>

      {FILTER_OPTIONS.map((opt) => (
        <button
          key={opt.id}
          onClick={() => setDateRange(opt.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            dateRange === opt.id
              ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-700/50'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};
