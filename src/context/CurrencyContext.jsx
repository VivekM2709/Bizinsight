import React, { createContext, useContext, useState } from 'react';
import { formatCurrency, formatCompactNumber, CURRENCY_MAP } from '../utils/formatters';

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('bizinsight_currency') || 'INR';
  });

  const changeCurrency = (code) => {
    if (CURRENCY_MAP[code]) {
      setCurrency(code);
      localStorage.setItem('bizinsight_currency', code);
    }
  };

  const fmt = (amount) => formatCurrency(amount, currency);
  const fmtCompact = (amount) => formatCompactNumber(amount, currency);

  return (
    <CurrencyContext.Provider value={{ currency, changeCurrency, fmt, fmtCompact, currencySymbol: CURRENCY_MAP[currency].symbol }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
