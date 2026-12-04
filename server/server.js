import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from './db.js';

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'bizinsight_secret_jwt_key_2026';

app.use(cors());
app.use(express.json());

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};

// 1. Register Endpoint
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, company, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, existing) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    if (existing) return res.status(400).json({ error: 'Account with this email already exists' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4f46e5&color=fff`;

    db.run(
      `INSERT INTO users (name, email, password_hash, role, company, avatar, currency, theme) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [name, email, passwordHash, role || 'Executive Director', company || 'Enterprise Corp', avatar, 'INR', 'light'],
      function (err) {
        if (err) return res.status(500).json({ error: 'Failed to create user record' });
        const userId = this.lastID;

        // Seed default 12-month sample data for new user in DB
        const sampleMonthly = [
          { month: 'Jan', monthFull: 'January', revenue: 800000, expenses: 550000, loss: 20000, employees: 40, salesRev: 400000, techRev: 250000, mktgRev: 150000 },
          { month: 'Feb', monthFull: 'February', revenue: 850000, expenses: 570000, loss: 15000, employees: 42, salesRev: 420000, techRev: 270000, mktgRev: 160000 },
          { month: 'Mar', monthFull: 'March', revenue: 900000, expenses: 600000, loss: 25000, employees: 45, salesRev: 450000, techRev: 280000, mktgRev: 170000 },
          { month: 'Apr', monthFull: 'April', revenue: 950000, expenses: 620000, loss: 18000, employees: 48, salesRev: 480000, techRev: 300000, mktgRev: 170000 },
          { month: 'May', monthFull: 'May', revenue: 980000, expenses: 640000, loss: 20000, employees: 50, salesRev: 500000, techRev: 310000, mktgRev: 170000 },
          { month: 'Jun', monthFull: 'June', revenue: 960000, expenses: 650000, loss: 30000, employees: 52, salesRev: 490000, techRev: 300000, mktgRev: 170000 },
          { month: 'Jul', monthFull: 'July', revenue: 1020000, expenses: 670000, loss: 22000, employees: 55, salesRev: 520000, techRev: 320000, mktgRev: 180000 },
          { month: 'Aug', monthFull: 'August', revenue: 1060000, expenses: 690000, loss: 19000, employees: 58, salesRev: 540000, techRev: 330000, mktgRev: 190000 },
          { month: 'Sep', monthFull: 'September', revenue: 1040000, expenses: 685000, loss: 25000, employees: 60, salesRev: 530000, techRev: 320000, mktgRev: 190000 },
          { month: 'Oct', monthFull: 'October', revenue: 1100000, expenses: 710000, loss: 28000, employees: 62, salesRev: 560000, techRev: 340000, mktgRev: 200000 },
          { month: 'Nov', monthFull: 'November', revenue: 1150000, expenses: 730000, loss: 30000, employees: 64, salesRev: 580000, techRev: 350000, mktgRev: 220000 },
          { month: 'Dec', monthFull: 'December', revenue: 1200000, expenses: 750000, loss: 35000, employees: 65, salesRev: 600000, techRev: 370000, mktgRev: 230000 }
        ];

        const stmt = db.prepare(`
          INSERT INTO monthly_financials (user_id, month, month_full, revenue, expenses, loss, employees_count, sales_rev, tech_rev, mktg_rev)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        sampleMonthly.forEach(d => {
          stmt.run(userId, d.month, d.monthFull, d.revenue, d.expenses, d.loss, d.employees, d.salesRev, d.techRev, d.mktgRev);
        });
        stmt.finalize();

        const token = jwt.sign({ id: userId, email, name }, JWT_SECRET, { expiresIn: '7d' });
        res.json({
          message: 'Account created successfully',
          token,
          user: { id: userId, name, email, role: role || 'Executive Director', company: company || 'Enterprise Corp', avatar, currency: 'INR', theme: 'light' }
        });
      }
    );
  });
});

// 2. Login Endpoint
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
    if (err) return res.status(500).json({ error: 'Database query error' });
    if (!user) return res.status(401).json({ error: 'Invalid email or password' });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(401).json({ error: 'Invalid email or password' });

    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        company: user.company,
        avatar: user.avatar,
        currency: user.currency,
        theme: user.theme
      }
    });
  });
});

// 3. Current User Session Endpoint
app.get('/api/auth/me', authenticateToken, (req, res) => {
  db.get('SELECT id, name, email, role, company, avatar, currency, theme FROM users WHERE id = ?', [req.user.id], (err, user) => {
    if (err || !user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  });
});

// 4. Fetch User Database Financials & Employees
app.get('/api/data', authenticateToken, (req, res) => {
  const userId = req.user.id;

  db.all('SELECT * FROM monthly_financials WHERE user_id = ? ORDER BY id ASC', [userId], (err, financials) => {
    if (err) return res.status(500).json({ error: 'Failed to query financials' });

    db.all('SELECT * FROM employees WHERE user_id = ? ORDER BY id DESC', [userId], (err, employees) => {
      if (err) return res.status(500).json({ error: 'Failed to query employees' });

      res.json({
        financials: financials.map(f => ({
          month: f.month,
          monthFull: f.month_full,
          revenue: f.revenue,
          expenses: f.expenses,
          loss: f.loss,
          employees: f.employees_count,
          salesRev: f.sales_rev,
          techRev: f.tech_rev,
          mktgRev: f.mktg_rev
        })),
        employees: employees.map(e => ({
          id: `EMP-${e.id}`,
          dbId: e.id,
          empCode: e.emp_code,
          name: e.name,
          department: e.department,
          position: e.position,
          joinDate: e.join_date,
          status: e.status,
          score: e.score
        }))
      });
    });
  });
});

// 5. Add Employee to DB
app.post('/api/employees', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const { name, department, position, joinDate, score } = req.body;

  const empCode = `EMP-${Math.floor(100 + Math.random() * 900)}`;

  db.run(
    `INSERT INTO employees (user_id, emp_code, name, department, position, join_date, status, score) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [userId, empCode, name, department, position, joinDate || new Date().toISOString().split('T')[0], 'Active', parseInt(score || 88, 10)],
    function (err) {
      if (err) return res.status(500).json({ error: 'Failed to insert employee into DB' });
      res.json({
        message: 'Employee record inserted into database',
        employee: { id: `EMP-${this.lastID}`, dbId: this.lastID, empCode, name, department, position, joinDate, status: 'Active', score: parseInt(score || 88, 10) }
      });
    }
  );
});

// 6. Delete Employee from DB
app.delete('/api/employees/:id', authenticateToken, (req, res) => {
  const userId = req.user.id;
  const dbId = req.params.id.replace('EMP-', '');

  db.run('DELETE FROM employees WHERE id = ? AND user_id = ?', [dbId, userId], function (err) {
    if (err) return res.status(500).json({ error: 'Failed to delete employee' });
    res.json({ message: 'Employee deleted from database' });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 BizInsight Express & SQLite Database Server listening on port ${PORT}`);
});
