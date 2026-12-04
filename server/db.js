import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'bizinsight.db');
const db = new sqlite3.Database(dbPath);

db.serialize(async () => {
  // 1. Create Users Table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'Chief Executive Officer',
      company TEXT DEFAULT 'BizInsight AI Technologies',
      avatar TEXT,
      currency TEXT DEFAULT 'INR',
      theme TEXT DEFAULT 'light',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 2. Create Employees Table
  db.run(`
    CREATE TABLE IF NOT EXISTS employees (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      emp_code TEXT NOT NULL,
      user_id INTEGER,
      name TEXT NOT NULL,
      department TEXT NOT NULL,
      position TEXT NOT NULL,
      join_date TEXT NOT NULL,
      status TEXT DEFAULT 'Active',
      score INTEGER DEFAULT 90,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  // 3. Create Monthly Financials Table
  db.run(`
    CREATE TABLE IF NOT EXISTS monthly_financials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      month TEXT NOT NULL,
      month_full TEXT NOT NULL,
      revenue REAL NOT NULL,
      expenses REAL NOT NULL,
      loss REAL DEFAULT 0,
      employees_count INTEGER,
      sales_rev REAL,
      tech_rev REAL,
      mktg_rev REAL,
      FOREIGN KEY(user_id) REFERENCES users(id)
    )
  `);

  // Seed Default Demo User if not exists (vivek@bizinsight.ai / password123)
  const defaultEmail = 'vivek@bizinsight.ai';
  db.get('SELECT * FROM users WHERE email = ?', [defaultEmail], async (err, row) => {
    if (err) {
      console.error('Database query error:', err);
      return;
    }
    
    if (!row) {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('password123', salt);
      const avatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

      db.run(
        `INSERT INTO users (name, email, password_hash, role, company, avatar, currency, theme) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        ['Vivek', defaultEmail, passwordHash, 'Chief Executive Officer', 'BizInsight AI Technologies', avatar, 'INR', 'light'],
        function (err) {
          if (err) return console.error('Error seeding user:', err);
          const userId = this.lastID;
          console.log(`✅ Pre-seeded demo user (ID: ${userId}) -> ${defaultEmail} / password123`);

          // Seed default 12-month financials for demo user
          const initialMonthlyData = [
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

          const stmt = db.prepare(`
            INSERT INTO monthly_financials (user_id, month, month_full, revenue, expenses, loss, employees_count, sales_rev, tech_rev, mktg_rev)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `);
          initialMonthlyData.forEach(d => {
            stmt.run(userId, d.month, d.monthFull, d.revenue, d.expenses, d.loss, d.employees, d.salesRev, d.techRev, d.mktgRev);
          });
          stmt.finalize();

          // Seed default employee roster for demo user
          const initialEmployees = [
            { empCode: 'EMP-101', name: 'Aarav Sharma', department: 'Technology', position: 'Senior Software Engineer', joinDate: '2022-03-15', status: 'Active', score: 95 },
            { empCode: 'EMP-102', name: 'Sneha Reddy', department: 'Sales', position: 'Sales Lead', joinDate: '2021-06-10', status: 'Active', score: 92 },
            { empCode: 'EMP-103', name: 'Rohan Verma', department: 'Marketing', position: 'Growth Strategist', joinDate: '2023-01-20', status: 'Active', score: 88 },
            { empCode: 'EMP-104', name: 'Kavya Nair', department: 'Technology', position: 'UI/UX Designer', joinDate: '2022-11-05', status: 'Active', score: 90 },
            { empCode: 'EMP-105', name: 'Vikram Joshi', department: 'Finance', position: 'Senior Financial Analyst', joinDate: '2020-09-01', status: 'Active', score: 94 },
            { empCode: 'EMP-106', name: 'Pooja Iyer', department: 'HR & Operations', position: 'HR Operations Manager', joinDate: '2021-02-14', status: 'Active', score: 87 },
            { empCode: 'EMP-107', name: 'Aditya Das', department: 'Sales', position: 'Account Executive', joinDate: '2023-05-18', status: 'Active', score: 89 }
          ];

          const empStmt = db.prepare(`
            INSERT INTO employees (user_id, emp_code, name, department, position, join_date, status, score)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
          `);
          initialEmployees.forEach(e => {
            empStmt.run(userId, e.empCode, e.name, e.department, e.position, e.joinDate, e.status, e.score);
          });
          empStmt.finalize();
        }
      );
    }
  });
});

export default db;
