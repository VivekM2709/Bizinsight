import React from 'react';
import { LineChart as LineIcon, Sparkles, AlertCircle, TrendingUp, Cpu, SlidersHorizontal } from 'lucide-react';
import { ResponsiveContainer, ComposedChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from 'recharts';
import { useData } from '../context/DataContext';
import { useCurrency } from '../context/CurrencyContext';

export const PredictionsPage = () => {
  const { monthlyData, predictions, forecastScenario, setForecastScenario } = useData();
  const { fmt, fmtCompact } = useCurrency();

  if (!predictions) return null;

  // Combine 12 months historical + 3 months forecast for chart
  const combinedChartData = [
    ...monthlyData.map(d => ({
      month: d.month,
      historicalRevenue: d.revenue,
      historicalExpenses: d.expenses,
      predictedRevenue: null,
      predictedExpenses: null,
    })),
    // Link bridge point
    {
      month: monthlyData[monthlyData.length - 1].month,
      historicalRevenue: monthlyData[monthlyData.length - 1].revenue,
      historicalExpenses: monthlyData[monthlyData.length - 1].expenses,
      predictedRevenue: monthlyData[monthlyData.length - 1].revenue,
      predictedExpenses: monthlyData[monthlyData.length - 1].expenses,
    },
    ...predictions.forecastMonths.map(f => ({
      month: f.month,
      historicalRevenue: null,
      historicalExpenses: null,
      predictedRevenue: f.revenue,
      predictedExpenses: f.expenses,
    }))
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <LineIcon className="w-6 h-6 text-indigo-500" />
              AI Revenue & Expense Forecasting
            </h1>
            
            {/* MANDATORY PROMPT MANDATE: DEMO / SIMULATED PREDICTION BADGE */}
            <span className="px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/70 border border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-200 text-xs font-bold flex items-center gap-1.5 shadow-xs">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Demo / Simulated Prediction
            </span>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Simulated regression model based on 12-month exponential trend smoothing and seasonality indexes.
          </p>
        </div>

        {/* Scenario Controls */}
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-700">
          <SlidersHorizontal className="w-4 h-4 text-slate-400 ml-2" />
          <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Scenario:</span>

          <button
            onClick={() => setForecastScenario('conservative')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              forecastScenario === 'conservative'
                ? 'bg-white dark:bg-slate-700 text-amber-600 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50'
            }`}
          >
            Conservative
          </button>

          <button
            onClick={() => setForecastScenario('realistic')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              forecastScenario === 'realistic'
                ? 'bg-white dark:bg-slate-700 text-indigo-600 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50'
            }`}
          >
            Realistic
          </button>

          <button
            onClick={() => setForecastScenario('optimistic')}
            className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              forecastScenario === 'optimistic'
                ? 'bg-white dark:bg-slate-700 text-emerald-600 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/50'
            }`}
          >
            Optimistic
          </button>
        </div>
      </div>

      {/* Mandatory Disclaimer Box */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-900 dark:text-amber-200 text-xs flex items-start space-x-3">
        <Cpu className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold block">Simulation Transparency Disclosure:</span>
          These projected values are generated using local mathematical time-series algorithms (Linear Trend + Holt-Winters Seasonality) for demonstration purposes. No live API key or external cloud ML endpoint is required.
        </div>
      </div>

      {/* 4 Projected Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Projected Next Month Revenue</p>
          <h3 className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">{fmt(predictions.predictedRevenue)}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-bold text-emerald-600">
            +{predictions.predictedGrowth.toFixed(1)}% vs Dec
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Projected Next Month Expenses</p>
          <h3 className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">{fmt(predictions.predictedExpenses)}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Estimated operating baseline</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Expected Net Profit</p>
          <h3 className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{fmt(predictions.predictedProfit)}</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">Predicted Net Income</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
          <p className="text-xs font-semibold uppercase text-slate-600 dark:text-slate-400 mb-1">Model Accuracy Score</p>
          <h3 className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">{predictions.confidenceScore}%</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">R² goodness of fit score</p>
        </div>
      </div>

      {/* Main Forecast Chart: Historical (Solid) vs Forecast (Dashed) */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Historical vs Forecast Trajectory</h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">Solid lines represent verified historical records; dashed lines represent simulated AI projections.</p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 capitalize">
            {forecastScenario} Scenario
          </span>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={combinedChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
              <XAxis dataKey="month" tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis tickFormatter={(v) => fmtCompact(v)} tickLine={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip formatter={(v) => fmt(v)} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: '12px' }} />
              
              {/* Historical Solid Lines */}
              <Line type="monotone" dataKey="historicalRevenue" name="Historical Revenue" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="historicalExpenses" name="Historical Expenses" stroke="#94a3b8" strokeWidth={2} dot={{ r: 3 }} />

              {/* Forecast Dashed Lines */}
              <Line type="monotone" dataKey="predictedRevenue" name="Projected Revenue (AI)" stroke="#10b981" strokeWidth={3} strokeDasharray="6 6" dot={{ r: 5 }} />
              <Line type="monotone" dataKey="predictedExpenses" name="Projected Expenses (AI)" stroke="#f59e0b" strokeWidth={2} strokeDasharray="6 6" dot={{ r: 4 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  );
};
