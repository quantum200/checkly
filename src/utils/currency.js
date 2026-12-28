import { translate } from './i18n';

export const CURRENCIES = [
    { code: 'UAH', symbol: '₴', label: 'Гривня (₴)' },
    { code: 'USD', symbol: '$', label: 'Долар ($)' },
    { code: 'EUR', symbol: '€', label: 'Євро (€)' },
];

export const getLocalizedCurrencies = (lang = 'uk') => {
    return CURRENCIES.map((item) => ({
        ...item,
        label: translate(lang, `currencies.${item.code}`),
    }));
};

export const CURRENCY_SYMBOLS = {
    UAH: '₴',
    USD: '$',
    EUR: '€',
};

export const APPROX_RATES_TO_UAH = {
    UAH: 1,
    USD: 41.5,
    EUR: 45,
};

export const getCurrencySymbol = (currency = 'UAH') => {
    return CURRENCY_SYMBOLS[currency] || '₴';
};

export const convertCurrency = (amount, fromCurrency = 'UAH', toCurrency = 'UAH') => {
    const numeric = Number(amount) || 0;
    if (fromCurrency === toCurrency) {
        return numeric;
    }
    const fromRate = APPROX_RATES_TO_UAH[fromCurrency] || 1;
    const toRate = APPROX_RATES_TO_UAH[toCurrency] || 1;
    return (numeric * fromRate) / toRate;
};

export const formatMoney = (amount, currency = 'UAH', options = {}) => {
    const { showDecimals = false, compact = false } = options;
    const numeric = Number(amount) || 0;
    const symbol = getCurrencySymbol(currency);

    if (compact && Math.abs(numeric) >= 100000) {
        const shortVal = (numeric / 1000).toFixed(0);
        return `${shortVal}k ${symbol}`;
    }

    const rounded = showDecimals ? numeric.toFixed(2) : Math.round(numeric).toString();
    const parts = rounded.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    const formatted = showDecimals && parts[1] !== '00' ? `${parts[0]}.${parts[1]}` : parts[0];

    return `${formatted} ${symbol}`;
};
