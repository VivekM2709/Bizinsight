import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, AlertCircle, RefreshCw, MessageSquare } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useCurrency } from '../context/CurrencyContext';

export const AIAssistantPage = () => {
  const { metrics, predictions, departments, employees, monthlyData } = useData();
  const { fmt } = useCurrency();

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'assistant',
      text: `Hello Vivek 👋! I am **BizInsight Assistant 🤖**, your context-aware financial intelligence copilot.\n\nI am connected directly to your current business data (12-month records, ${employees.length} employees, and department performance). Ask me anything about your revenue, expenses, or forecasts!`,
      time: 'Just now'
    }
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const SUGGESTED_QUESTIONS = [
    "What is my revenue this month?",
    "Why did expenses increase?",
    "Which department performed best?",
    "What is the predicted revenue next month?",
    "How can I improve profit?",
    "What are my biggest expenses?"
  ];

  // Context-aware response generator based on current live data state
  const generateResponse = (query) => {
    const q = query.toLowerCase();

    if (q.includes('revenue') && (q.includes('this month') || q.includes('december') || q.includes('current'))) {
      const decRev = monthlyData[monthlyData.length - 1].revenue;
      return `Your total revenue for December is **${fmt(decRev)}**. This represents a 1.2% increase compared to November and is your highest monthly revenue in Q4!`;
    }

    if (q.includes('expense') && (q.includes('increase') || q.includes('why') || q.includes('spike'))) {
      return `Total expenses for December reached **${fmt(metrics.totalExpenses)}**. The primary driver behind the increase was **Salaries & Payroll** (${fmt(420000)}, 52.5% of total spend) and an increase in **Marketing & Ads** spending to support year-end sales campaigns.`;
    }

    if (q.includes('department') || q.includes('performed best') || q.includes('top department')) {
      const topDept = [...departments].sort((a, b) => b.revenueContribution - a.revenueContribution)[0];
      return `The top performing department is **${topDept.name}** led by ${topDept.head}. They generated **${fmt(topDept.revenueContribution)}** in revenue with an outstanding performance score of **${topDept.performanceScore}/100**!`;
    }

    if (q.includes('predict') || q.includes('next month') || q.includes('forecast')) {
      return `Based on our simulated exponential trend model, next month's predicted revenue is **${fmt(predictions.predictedRevenue)}** (a **+${predictions.predictedGrowth.toFixed(1)}%** growth) with expected expenses of **${fmt(predictions.predictedExpenses)}**, yielding a predicted net profit of **${fmt(predictions.predictedProfit)}**.`;
    }

    if (q.includes('improve profit') || q.includes('profit margin') || q.includes('grow profit')) {
      return `To optimize your current profit margin of **${metrics.profitMargin.toFixed(1)}%**, consider:\n1. Audit SaaS software subscriptions (Technology expenses are currently 10% of overheads).\n2. Re-allocate 15% of underperforming marketing campaigns towards high-converting Sales channels.\n3. Maintain current strong revenue momentum in the Sales department.`;
    }

    if (q.includes('biggest expense') || q.includes('top expense') || q.includes('cost breakdown')) {
      return `Your top 3 largest expense categories are:\n1. **Salaries & Payroll**: ${fmt(420000)} (52.5%)\n2. **Rent & Infrastructure**: ${fmt(120000)} (15.0%)\n3. **Marketing & Advertising**: ${fmt(100000)} (12.5%)`;
    }

    return `Based on your overall dataset: Total Revenue is **${fmt(metrics.totalRevenue)}**, Total Expenses stand at **${fmt(metrics.totalExpenses)}**, and Net Profit is **${fmt(metrics.netProfit)}** across ${employees.length} team members. Let me know if you need specific breakdowns by department or category!`;
  };

  const handleSendMessage = (textToSend) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const replyText = generateResponse(query);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-sm overflow-hidden animate-in fade-in duration-200">
      
      {/* Header Bar */}
      <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-md shadow-indigo-600/30">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">BizInsight Assistant</h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                Demo AI Assistant
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Context-Aware Data Analytics Assistant</p>
          </div>
        </div>

        <button
          onClick={() => setMessages([messages[0]])}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-xs flex items-center gap-1"
          title="Reset Conversation"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Clear Chat</span>
        </button>
      </div>

      {/* Chat Messages Feed */}
      <div className="flex-1 p-4 md:p-6 overflow-y-auto space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs font-bold ${
              msg.sender === 'user'
                ? 'bg-indigo-600 text-white'
                : 'bg-gradient-to-tr from-indigo-500 to-purple-600 text-white'
            }`}>
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div className={`max-w-xl rounded-2xl p-4 text-xs leading-relaxed ${
              msg.sender === 'user'
                ? 'bg-indigo-600 text-white rounded-tr-none'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/50 dark:border-slate-700/50'
            }`}>
              <div className="whitespace-pre-line">{msg.text}</div>
              <span className={`block text-[9px] mt-2 text-right ${msg.sender === 'user' ? 'text-indigo-200' : 'text-slate-400'}`}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 text-xs flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Question Chips */}
      <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto">
        <Sparkles className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
        <span className="text-[11px] font-semibold text-slate-400 shrink-0">Prompts:</span>
        {SUGGESTED_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            className="px-3 py-1 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-[11px] font-medium hover:border-indigo-500 hover:text-indigo-600 whitespace-nowrap transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask BizInsight Assistant about revenue, expenses, forecasts..."
          className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none transition-all"
        />
        <button
          type="submit"
          disabled={!inputValue.trim()}
          className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold transition-all shadow-md shadow-indigo-600/30"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
};
