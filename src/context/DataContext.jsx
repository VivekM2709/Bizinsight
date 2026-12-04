import React, { createContext, useContext, useState, useMemo } from 'react';
import { 
  INITIAL_MONTHLY_DATA, 
  EXPENSE_CATEGORIES, 
  INITIAL_DEPARTMENTS, 
  INITIAL_EMPLOYEES, 
  INITIAL_NOTIFICATIONS, 
  USER_PROFILE 
} from '../data/initialData';
import { calculatePeriodMetrics, generatePredictions, generateDynamicInsights } from '../utils/calculations';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [monthlyData, setMonthlyData] = useState(INITIAL_MONTHLY_DATA);
  const [expenseCategories, setExpenseCategories] = useState(EXPENSE_CATEGORIES);
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [userProfile, setUserProfile] = useState(USER_PROFILE);
  const [dateRange, setDateRange] = useState('lastYear'); // default 12 months full view
  const [forecastScenario, setForecastScenario] = useState('realistic');
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  // Live period metrics based on selected date filter
  const metrics = useMemo(() => {
    return calculatePeriodMetrics(monthlyData, dateRange);
  }, [monthlyData, dateRange]);

  // Live predictions
  const predictions = useMemo(() => {
    return generatePredictions(monthlyData, forecastScenario);
  }, [monthlyData, forecastScenario]);

  // Dynamic Insights
  const insights = useMemo(() => {
    return generateDynamicInsights(monthlyData, employees, departments);
  }, [monthlyData, employees, departments]);

  // Employee management handlers
  const addEmployee = (newEmp) => {
    const created = {
      id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
      name: newEmp.name,
      department: newEmp.department,
      position: newEmp.position,
      joinDate: newEmp.joinDate || new Date().toISOString().split('T')[0],
      status: 'Active',
      score: parseInt(newEmp.score || 88, 10)
    };
    setEmployees(prev => [created, ...prev]);

    // Update department employee counts
    setDepartments(prev => prev.map(d => {
      if (d.name === newEmp.department || d.id === newEmp.department.toLowerCase()) {
        return { ...d, employees: d.employees + 1 };
      }
      return d;
    }));
  };

  const deleteEmployee = (id) => {
    setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <DataContext.Provider value={{
      monthlyData,
      expenseCategories,
      departments,
      employees,
      notifications,
      userProfile,
      setUserProfile,
      dateRange,
      setDateRange,
      forecastScenario,
      setForecastScenario,
      globalSearchQuery,
      setGlobalSearchQuery,
      metrics,
      predictions,
      insights,
      addEmployee,
      deleteEmployee,
      markNotificationRead,
      clearAllNotifications
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
