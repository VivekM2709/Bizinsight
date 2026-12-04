// Currency and Number formatting utilities

export const CURRENCY_MAP = {
  INR: { symbol: '₹', rate: 1, label: 'INR (₹)', locale: 'en-IN' },
  USD: { symbol: '$', rate: 0.012, label: 'USD ($)', locale: 'en-US' },
  EUR: { symbol: '€', rate: 0.011, label: 'EUR (€)', locale: 'de-DE' },
  GBP: { symbol: '£', rate: 0.0095, label: 'GBP (£)', locale: 'en-GB' }
};

export const formatCurrency = (amount, currencyCode = 'INR') => {
  const config = CURRENCY_MAP[currencyCode] || CURRENCY_MAP['INR'];
  const convertedAmount = amount * config.rate;

  if (currencyCode === 'INR') {
    // Standard Indian Number Formatting (Lakhs / Crores)
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(convertedAmount);
  }

  return new Intl.NumberFormat(config.locale, {
    style: 'currency',
    currency: currencyCode,
    maximumFractionDigits: 0
  }).format(convertedAmount);
};

export const formatCompactNumber = (number, currencyCode = 'INR') => {
  const config = CURRENCY_MAP[currencyCode] || CURRENCY_MAP['INR'];
  const val = number * config.rate;

  if (currencyCode === 'INR') {
    if (val >= 10000000) return `${config.symbol}${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `${config.symbol}${(val / 100000).toFixed(2)} L`;
    if (val >= 1000) return `${config.symbol}${(val / 1000).toFixed(1)} K`;
    return `${config.symbol}${val.toLocaleString('en-IN')}`;
  }

  if (val >= 1000000) return `${config.symbol}${(val / 1000000).toFixed(2)} M`;
  if (val >= 1000) return `${config.symbol}${(val / 1000).toFixed(1)} K`;
  return `${config.symbol}${val.toFixed(0)}`;
};

export const formatPercent = (val) => {
  const num = parseFloat(val);
  if (isNaN(num)) return '0%';
  const prefix = num > 0 ? '+' : '';
  return `${prefix}${num.toFixed(1)}%`;
};
