// API Service connecting Frontend to Backend Express & SQLite Database

const API_BASE_URL = 'http://localhost:5000/api';

export const api = {
  async register(name, email, password, company, role) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, company, role })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      return data;
    } catch (err) {
      console.warn('API fetch warning:', err.message);
      throw err;
    }
  },

  async login(email, password) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      return data;
    } catch (err) {
      console.warn('API fetch warning:', err.message);
      throw err;
    }
  },

  async getCurrentUser(token) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Session expired');
      return data.user;
    } catch (err) {
      return null;
    }
  },

  async fetchUserData(token) {
    try {
      const res = await fetch(`${API_BASE_URL}/data`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async addEmployee(token, employeeData) {
    try {
      const res = await fetch(`${API_BASE_URL}/employees`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(employeeData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save to database');
      return data.employee;
    } catch (err) {
      console.warn('Add employee API warning:', err.message);
      return null;
    }
  },

  async deleteEmployee(token, id) {
    try {
      await fetch(`${API_BASE_URL}/employees/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
    } catch (err) {
      console.warn('Delete employee API warning:', err.message);
    }
  }
};
