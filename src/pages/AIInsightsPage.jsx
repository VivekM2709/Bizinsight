import React, { useState } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  AlertTriangle, 
  AlertCircle, 
  Lightbulb, 
  Award, 
  ShieldCheck,
  CheckCircle,
  Filter
} from 'lucide-react';
import { useData } from '../context/DataContext';

export const AIInsightsPage = () => {
  const { insights } = useData();
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredInsights = insights.filter(item => {
    const matchesPriority = selectedPriority === 'All' || item.priority === selectedPriority;
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesPriority && matchesCategory;
  });

  const getBadgeStyle = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 border-rose-300';
      case 'High': return 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border-amber-300';
      case 'Medium': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-300';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-300';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'positive': return <TrendingUp className="w-5 h-5 text-emerald-500" />;
      case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'risk': return <AlertCircle className="w-5 h-5 text-rose-500" />;
      case 'opportunity': return <Award className="w-5 h-5 text-indigo-500" />;
      default: return <Lightbulb className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-500" />
            AI Business Insights Engine
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Automated intelligence synthesized directly from live financial data and operational metrics
          </p>
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <Filter className="w-3.5 h-3.5 text-slate-400 ml-2" />
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Priority:</span>

          {['All', 'High', 'Medium', 'Low', 'Critical'].map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPriority(p)}
              className={`px-2.5 py-1 text-xs font-bold rounded-xl transition-all ${
                selectedPriority === p
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredInsights.map((item) => (
          <div 
            key={item.id}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm card-hover flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700">
                    {getTypeIcon(item.type)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h3>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">{item.category}</span>
                  </div>
                </div>

                <span className={`text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full border ${getBadgeStyle(item.priority)}`}>
                  {item.priority}
                </span>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {item.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 rounded-2xl">
              <span className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" />
                Recommended Action:
              </span>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-0.5">{item.actionable}</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
