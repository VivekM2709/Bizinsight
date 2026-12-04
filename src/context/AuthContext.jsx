import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('bizinsight_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('bizinsight_token') || null;
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token && !user) {
      api.getCurrentUser(token).then(u => {
        if (u) {
          setUser(u);
          localStorage.setItem('bizinsight_user', JSON.stringify(u));
        } else {
          logout();
        }
      });
    }
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await api.login(email, password);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('bizinsight_token', data.token);
      localStorage.setItem('bizinsight_user', JSON.stringify(data.user));
      setLoading(false);
      return { success: true };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  const register = async (name, email, password, company, role) => {
    setLoading(true);
    try {
      const data = await api.register(name, email, password, company, role);
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('bizinsight_token', data.token);
      localStorage.setItem('bizinsight_user', JSON.stringify(data.user));
      setLoading(false);
      return { success: true };
    } catch (err) {
      setLoading(false);
      return { success: false, error: err.message };
    }
  };

  // Quick 1-Click Demo Login for instant user convenience
  const quickDemoLogin = async () => {
    return await login('vivek@bizinsight.ai', 'password123');
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('bizinsight_token');
    localStorage.removeItem('bizinsight_user');
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated: !!user,
      loading,
      login,
      register,
      quickDemoLogin,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
