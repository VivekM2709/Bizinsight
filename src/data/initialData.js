// Realistic initial dataset for BizInsight AI

export const INITIAL_MONTHLY_DATA = [
  { month: 'Jan', monthFull: 'January', revenue: 980000, expenses: 690000, loss: 30000, employees: 104, salesRev: 450000, techRev: 310000, mktgRev: 220000 },
  { month: 'Feb', monthFull: 'February', revenue: 1020000, expenses: 710000, loss: 25000, employees: 106, salesRev: 470000, techRev: 330000, mktgRev: 220000 },
  { month: 'Mar', monthFull: 'March', revenue: 1060000, expenses: 730000, loss: 40000, employees: 108, salesRev: 490000, techRev: 340000, mktgRev: 230000 },
  { month: 'Apr', monthFull: 'April', revenue: 1100000, expenses: 740000, loss: 20000, employees: 110, salesRev: 510000, techRev: 350000, mktgRev: 240000 },
  { month: 'May', monthFull: 'May', revenue: 1140000, expenses: 760000, loss: 35000, employees: 112, salesRev: 530000, techRev: 360000, mktgRev: 250000 },
  { month: 'Jun', monthFull: 'June', revenue: 1120000, expenses: 770000, loss: 45000, employees: 113, salesRev: 520000, techRev: 350000, mktgRev: 250000 },
  { month: 'Jul', monthFull: 'July', revenue: 1180000, expenses: 780000, loss: 30000, employees: 115, salesRev: 550000, techRev: 370000, mktgRev: 260000 },
  { month: 'Aug', monthFull: 'August', revenue: 1210000, expenses: 790000, loss: 25000, employees: 117, salesRev: 570000, techRev: 380000, mktgRev: 260000 },
  { month: 'Sep', monthFull: 'September', revenue: 1190000, expenses: 785000, loss: 35000, employees: 118, salesRev: 560000, techRev: 370000, mktgRev: 260000 },
  { month: 'Oct', monthFull: 'October', revenue: 1220000, expenses: 800000, loss: 40000, employees: 119, salesRev: 575000, techRev: 380000, mktgRev: 265000 },
  { month: 'Nov', monthFull: 'November', revenue: 1235000, expenses: 805000, loss: 45000, employees: 119, salesRev: 580000, techRev: 385000, mktgRev: 270000 },
  { month: 'Dec', monthFull: 'December', revenue: 1250000, expenses: 800000, loss: 50000, employees: 120, salesRev: 590000, techRev: 390000, mktgRev: 270000 }
];

export const EXPENSE_CATEGORIES = [
  { name: 'Salaries', value: 420000, percentage: 52.5, color: '#4f46e5' },
  { name: 'Rent & Infrastructure', value: 120000, percentage: 15.0, color: '#3b82f6' },
  { name: 'Marketing & Ads', value: 100000, percentage: 12.5, color: '#10b981' },
  { name: 'Technology & SaaS', value: 80000, percentage: 10.0, color: '#f59e0b' },
  { name: 'Operations & Logistics', value: 50000, percentage: 6.25, color: '#ec4899' },
  { name: 'Other / Contingency', value: 30000, percentage: 3.75, color: '#8b5cf6' }
];

export const INITIAL_DEPARTMENTS = [
  { id: 'sales', name: 'Sales', employees: 38, revenueContribution: 590000, budget: 180000, performanceScore: 94, growth: '+14.2%', head: 'Ananya Sharma' },
  { id: 'tech', name: 'Technology', employees: 42, revenueContribution: 390000, budget: 240000, performanceScore: 91, growth: '+11.5%', head: 'Rajesh Kumar' },
  { id: 'mktg', name: 'Marketing', employees: 18, revenueContribution: 270000, budget: 150000, performanceScore: 86, growth: '+8.4%', head: 'Priya Mehta' },
  { id: 'finance', name: 'Finance', employees: 12, revenueContribution: 0, budget: 90000, performanceScore: 92, growth: '+5.0%', head: 'Suresh Patel' },
  { id: 'hr', name: 'HR & Operations', employees: 10, revenueContribution: 0, budget: 70000, performanceScore: 88, growth: '+4.2%', head: 'Neha Gupta' }
];

export const INITIAL_EMPLOYEES = [
  { id: 'EMP-101', name: 'Aarav Sharma', department: 'Technology', position: 'Senior Software Engineer', joinDate: '2022-03-15', status: 'Active', score: 95 },
  { id: 'EMP-102', name: 'Sneha Reddy', department: 'Sales', position: 'Sales Lead', joinDate: '2021-06-10', status: 'Active', score: 92 },
  { id: 'EMP-103', name: 'Rohan Verma', department: 'Marketing', position: 'Growth Strategist', joinDate: '2023-01-20', status: 'Active', score: 88 },
  { id: 'EMP-104', name: 'Kavya Nair', department: 'Technology', position: 'UI/UX Designer', joinDate: '2022-11-05', status: 'Active', score: 90 },
  { id: 'EMP-105', name: 'Vikram Joshi', department: 'Finance', position: 'Senior Financial Analyst', joinDate: '2020-09-01', status: 'Active', score: 94 },
  { id: 'EMP-106', name: 'Pooja Iyer', department: 'HR & Operations', position: 'HR Operations Manager', joinDate: '2021-02-14', status: 'Active', score: 87 },
  { id: 'EMP-107', name: 'Aditya Das', department: 'Sales', position: 'Account Executive', joinDate: '2023-05-18', status: 'Active', score: 89 },
  { id: 'EMP-108', name: 'Meera Kapoor', department: 'Marketing', position: 'Content Manager', joinDate: '2023-08-12', status: 'On Leave', score: 84 },
  { id: 'EMP-109', name: 'Siddharth Rao', department: 'Technology', position: 'DevOps Specialist', joinDate: '2022-07-22', status: 'Active', score: 93 },
  { id: 'EMP-110', name: 'Tanvi Saxena', department: 'Sales', position: 'Enterprise Sales Director', joinDate: '2020-11-30', status: 'Active', score: 96 },
  { id: 'EMP-111', name: 'Karan Malhotra', department: 'Finance', position: 'Payroll Manager', joinDate: '2022-01-10', status: 'Active', score: 91 },
  { id: 'EMP-112', name: 'Riya Singhania', department: 'Technology', position: 'Frontend Developer', joinDate: '2024-01-08', status: 'New Hire', score: 86 }
];

export const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Monthly Revenue High', message: 'December revenue touched ₹12,50,000 (highest in Q4).', type: 'success', time: '10 mins ago', read: false },
  { id: 2, title: 'Marketing Expense Spike', message: 'Marketing & Ad spends increased by 12.5% compared to Nov.', type: 'warning', time: '1 hour ago', read: false },
  { id: 3, title: 'Prediction Risk Alert', message: 'Simulated model predicts potential 3% expense creep in Q1 next year.', type: 'info', time: '3 hours ago', read: true }
];

export const USER_PROFILE = {
  name: 'Vivek',
  email: 'vivek@bizinsight.ai',
  role: 'Chief Executive Officer',
  company: 'BizInsight AI Technologies',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
};
