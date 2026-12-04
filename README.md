# BizInsight AI - Complete AI-Powered Business Intelligence Platform

**BizInsight AI** is a premium SaaS Business Performance Monitoring and Executive Intelligence web application built with React, Vite, Tailwind CSS, Lucide React, and Recharts.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18.0.0 or higher (Tested on Node v22.19.0)
- **npm**: v9.0.0 or higher

### 2. Installation
Open VS Code terminal or command prompt in the project root directory:

```bash
# Navigate to project folder
cd "path/to/bizinsight-ai"

# Install dependencies
npm install
```

### 3. Running the Application
Start the local development server:

```bash
npm run dev
```

The application will open automatically at: [http://localhost:3000](http://localhost:3000)

To create an optimized production build:
```bash
npm run build
```

---

## 🌟 Key Features & Module Architecture

1. **Executive Dashboard**:
   - Welcome banner with personalized CEO overview (`Good Morning, Vivek 👋`).
   - Dynamic date filtering (Last 7 Days, Last Month, Last 3 Months, Last Year, Custom Range).
   - 5 Summary KPIs: Total Revenue (₹12,50,000), Net Profit (₹3,20,000), Total Expenses (₹8,00,000), Total Loss (₹50,000), Total Employees (120).
   - Recharts visual graphs for Revenue vs Expenses, Profit Trend, Expense Pie distribution, Department Revenue, and Employee Growth.

2. **Audited Financial Calculations**:
   - Formula: `Profit = Revenue − Expenses`
   - Reconciled calculations across Dashboard, Revenue, Expenses, P&L, and Report exports.

3. **Revenue & Expense Analytics**:
   - Department revenue stream breakdown table & stacked charts.
   - Categorized cost ledger (Salaries, Rent, Marketing, Technology, Operations, Other).

4. **Profit & Loss Statement (P&L)**:
   - Audited financial income statement and waterfall comparison chart.

5. **Workforce Management**:
   - Interactive Employee Table with search, department filtering, column sorting, and an "Add New Employee" modal that updates headcount metrics dynamically.

6. **Department Performance**:
   - Efficiency scoring (1-100), headcount allocation, budget usage vs income generated.

7. **Simulated AI Revenue Predictions**:
   - Historical vs Forecasted trendlines with scenario switches (Realistic, Optimistic, Conservative).
   - Prominently labeled as **Demo / Simulated Prediction** (using local linear regression and Holt-Winters seasonality smoothing algorithms).

8. **AI Business Insights Engine**:
   - Rule-based dynamic insights categorized by type (📈 Positive, ⚠️ Warning, 🔴 Risk, 💡 Recommendation, 🏆 Opportunity) and priority level.

9. **BizInsight Assistant (AI Chatbot)**:
   - Interactive chatbot answering questions based on the live data state (e.g. revenue spikes, top departments, cost drivers).
   - Quick prompt pills and chat history.

10. **Executive Reports & Exporting**:
    - Customizable report modules.
    - Export to CSV format and browser PDF printing support.

11. **Localization & Theme Customization**:
    - Dark Mode & Light Mode support.
    - Multi-currency toggle (₹ INR, $ USD, € EUR, £ GBP).

---

## 📁 Project Structure

```text
bizinsight-ai/
├── src/
│   ├── components/
│   │   ├── AddEmployeeModal.jsx
│   │   ├── DateRangeFilter.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── SummaryCard.jsx
│   ├── context/
│   │   ├── CurrencyContext.jsx
│   │   ├── DataContext.jsx
│   │   └── ThemeContext.jsx
│   ├── data/
│   │   └── initialData.js
│   ├── pages/
│   │   ├── AIAssistantPage.jsx
│   │   ├── AIInsightsPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── DepartmentsPage.jsx
│   │   ├── EmployeesPage.jsx
│   │   ├── ExpensePage.jsx
│   │   ├── PredictionsPage.jsx
│   │   ├── ProfitLossPage.jsx
│   │   ├── ReportsPage.jsx
│   │   ├── RevenuePage.jsx
│   │   └── SettingsPage.jsx
│   ├── utils/
│   │   ├── calculations.js
│   │   ├── exportUtils.js
│   │   └── formatters.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── README.md
```

---

## 🤖 AI Disclosure & Transparency Statement

Per standard developer guidelines:
- **AI Revenue Predictions**: Generated using local mathematical regression & trend smoothing formulas. They are explicitly labeled as **Demo / Simulated Prediction**.
- **AI Assistant Chatbot**: Utilizes an internal context engine to generate structured, accurate responses from live application data. It is labeled as a **Demo AI Assistant**.
