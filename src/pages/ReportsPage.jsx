import React, { useState } from 'react';
import { FileSpreadsheet, Download, Printer, Check, Sparkles, FileText, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useCurrency } from '../context/CurrencyContext';
import { exportToCSV, triggerPrintReport } from '../utils/exportUtils';

export const ReportsPage = () => {
  const { metrics, employees, departments, insights, monthlyData } = useData();
  const { fmt } = useCurrency();

  const [reportType, setReportType] = useState('monthly');
  const [selectedSections, setSelectedSections] = useState({
    revenue: true,
    expenses: true,
    pnl: true,
    employees: true,
    aiInsights: true
  });

  const handleExportCSV = () => {
    const csvData = monthlyData.map(d => ({
      Month: d.monthFull,
      Revenue: d.revenue,
      Expenses: d.expenses,
      Profit: d.revenue - d.expenses,
      Loss: d.loss,
      Employees: d.employees
    }));
    exportToCSV(`BizInsight_Financial_Report_${reportType}`, csvData);
  };

  const handlePrint = () => {
    triggerPrintReport('printable-report-area');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-indigo-600" />
            Executive Reports & Document Export
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
            Generate printable executive financial summaries and export data to CSV/PDF
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-emerald-500" />
            Export CSV
          </button>

          <button
            onClick={handlePrint}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-600/30 transition-all flex items-center gap-2"
          >
            <Printer className="w-4 h-4" />
            Print / Save PDF
          </button>
        </div>
      </div>

      {/* Report Configuration Controls */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Preset Range */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Select Report Timeframe</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {['monthly', 'quarterly', 'yearly', 'custom'].map((t) => (
              <button
                key={t}
                onClick={() => setReportType(t)}
                className={`py-2 px-3 rounded-xl text-xs font-bold capitalize transition-all ${
                  reportType === t
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Section Toggles */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Included Report Modules</label>
          <div className="flex flex-wrap gap-2">
            {Object.keys(selectedSections).map((sec) => (
              <button
                key={sec}
                onClick={() => setSelectedSections({ ...selectedSections, [sec]: !selectedSections[sec] })}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize flex items-center gap-1.5 transition-all ${
                  selectedSections[sec]
                    ? 'bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-400 opacity-60'
                }`}
              >
                {selectedSections[sec] && <Check className="w-3.5 h-3.5" />}
                {sec.replace(/([A-Z])/g, ' $1')}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Printable Report Document Preview */}
      <div 
        id="printable-report-area"
        className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-xl space-y-8"
      >
        {/* Document Header */}
        <div className="border-b border-slate-200 dark:border-slate-800 pb-6 flex justify-between items-start">
          <div>
            <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-widest">BIZINSIGHT AI FINANCIAL AUDIT</span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mt-1">Executive Business Performance Summary</h2>
            <p className="text-xs text-slate-500 mt-1">Period: {reportType.toUpperCase()} REPORT | Generated for CEO (Vivek)</p>
          </div>
          <div className="text-right">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">STATUS: AUDITED</span>
            <p className="text-[11px] text-slate-400 mt-2">{new Date().toLocaleDateString('en-IN')}</p>
          </div>
        </div>

        {/* Section 1: Financial Summary */}
        {selectedSections.pnl && (
          <div className="report-section space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-l-4 border-indigo-600 pl-3">
              1. Financial Key Metrics Overview
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Revenue</span>
                <p className="text-lg font-extrabold text-emerald-600">{fmt(metrics.totalRevenue)}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Total Expenses</span>
                <p className="text-lg font-extrabold text-amber-600">{fmt(metrics.totalExpenses)}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Net Operating Profit</span>
                <p className="text-lg font-extrabold text-indigo-600">{fmt(metrics.netProfit)}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Profit Margin</span>
                <p className="text-lg font-extrabold text-blue-600">{metrics.profitMargin.toFixed(1)}%</p>
              </div>
            </div>
          </div>
        )}

        {/* Section 2: Department Summary */}
        {selectedSections.revenue && (
          <div className="report-section space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-l-4 border-indigo-600 pl-3">
              2. Department Revenue Contribution
            </h3>
            <table className="w-full text-left text-xs border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  <th className="p-3">Department</th>
                  <th className="p-3">Headcount</th>
                  <th className="p-3 text-right">Revenue</th>
                  <th className="p-3 text-right">Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {departments.map((d) => (
                  <tr key={d.id}>
                    <td className="p-3 font-bold">{d.name}</td>
                    <td className="p-3">{d.employees} Members</td>
                    <td className="p-3 text-right font-bold text-emerald-600">{fmt(d.revenueContribution)}</td>
                    <td className="p-3 text-right font-bold">{d.performanceScore}/100</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Section 3: AI Risk Insights */}
        {selectedSections.aiInsights && (
          <div className="report-section space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider border-l-4 border-indigo-600 pl-3">
              3. AI Risk & Opportunity Summary
            </h3>
            <div className="space-y-2 pt-2">
              {insights.slice(0, 3).map((ins) => (
                <div key={ins.id} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-xs border border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between font-bold">
                    <span>{ins.title}</span>
                    <span className="text-indigo-600 font-mono text-[10px]">{ins.priority} PRIORITY</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 mt-1">{ins.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Note */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 text-center">
          BizInsight AI © 2026 - Generated automatically from active data context. Confidential internal document.
        </div>

      </div>

    </div>
  );
};
