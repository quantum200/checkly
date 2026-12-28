const MONTHS_BY_LANG = {
    uk: [
        'Січень',
        'Лютий',
        'Березень',
        'Квітень',
        'Травень',
        'Червень',
        'Липень',
        'Серпень',
        'Вересень',
        'Жовтень',
        'Листопад',
        'Грудень',
    ],
    en: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ],
};

const MONTHS_GENITIVE_UK = [
    'січня',
    'лютого',
    'березня',
    'квітня',
    'травня',
    'червня',
    'липня',
    'серпня',
    'вересня',
    'жовтня',
    'листопада',
    'грудня',
];

const MONTHS_SHORT_EN = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
];

export const getMonthKey = (dateInput = new Date()) => {
    const date = new Date(dateInput);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
};

export const shiftMonthKey = (monthKey, delta) => {
    const [yearStr, monthStr] = monthKey.split('-');
    const date = new Date(Number(yearStr), Number(monthStr) - 1 + delta, 1);
    return getMonthKey(date);
};

export const getPreviousMonthKey = (monthKey) => {
    return shiftMonthKey(monthKey, -1);
};

export const formatMonthLabel = (monthKey, lang = 'uk') => {
    const [yearStr, monthStr] = monthKey.split('-');
    const monthIndex = Number(monthStr) - 1;
    const months = MONTHS_BY_LANG[lang] || MONTHS_BY_LANG.uk;
    const monthName = months[monthIndex] || '';
    return `${monthName} ${yearStr}`;
};

export const getDaysInMonth = (monthKey) => {
    const [yearStr, monthStr] = monthKey.split('-');
    return new Date(Number(yearStr), Number(monthStr), 0).getDate();
};

export const getRemainingDaysInMonth = (monthKey, now = new Date()) => {
    const currentKey = getMonthKey(now);
    const totalDays = getDaysInMonth(monthKey);

    if (monthKey === currentKey) {
        return Math.max(1, totalDays - now.getDate() + 1);
    }
    if (monthKey > currentKey) {
        return totalDays;
    }
    return 1;
};

export const isSameDay = (dateA, dateB) => {
    const a = new Date(dateA);
    const b = new Date(dateB);
    return (
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
};

export const formatShortDate = (dateInput, lang = 'uk', now = new Date()) => {
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) {
        return '';
    }

    if (isSameDay(date, now)) {
        return lang === 'en' ? 'Today' : 'Сьогодні';
    }

    const yesterday = new Date(now);
    yesterday.setDate(now.getDate() - 1);
    if (isSameDay(date, yesterday)) {
        return lang === 'en' ? 'Yesterday' : 'Вчора';
    }

    if (lang === 'en') {
        return `${MONTHS_SHORT_EN[date.getMonth()]} ${date.getDate()}`;
    }

    return `${date.getDate()} ${MONTHS_GENITIVE_UK[date.getMonth()]}`;
};

export const formatTime = (dateInput) => {
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) {
        return '';
    }
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
};

export const formatDateForInput = (dateInput = new Date()) => {
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) {
        return formatDateForInput(new Date());
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

export const formatDateForDisplayInput = (dateInput = new Date()) => {
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) {
        return formatDateForDisplayInput(new Date());
    }
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};

export const parseDisplayDateInput = (value = '', fallbackIso = null) => {
    const trimmed = String(value || '').trim();
    const fallbackDate = fallbackIso ? new Date(fallbackIso) : new Date();
    const hours = Number.isNaN(fallbackDate.getTime()) ? 12 : fallbackDate.getHours();
    const minutes = Number.isNaN(fallbackDate.getTime()) ? 0 : fallbackDate.getMinutes();

    let year;
    let month;
    let day;

    const dmyMatch = trimmed.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
    const ymdMatch = trimmed.match(/^(\d{4})[./-](\d{1,2})[./-](\d{1,2})$/);

    if (dmyMatch) {
        day = Number(dmyMatch[1]);
        month = Number(dmyMatch[2]);
        year = Number(dmyMatch[3]);
    } else if (ymdMatch) {
        year = Number(ymdMatch[1]);
        month = Number(ymdMatch[2]);
        day = Number(ymdMatch[3]);
    } else {
        return Number.isNaN(fallbackDate.getTime())
            ? new Date().toISOString()
            : fallbackDate.toISOString();
    }

    if (month < 1 || month > 12 || day < 1 || day > 31) {
        return Number.isNaN(fallbackDate.getTime())
            ? new Date().toISOString()
            : fallbackDate.toISOString();
    }

    const parsed = new Date(year, month - 1, day, hours, minutes, 0);
    if (
        Number.isNaN(parsed.getTime()) ||
        parsed.getFullYear() !== year ||
        parsed.getMonth() !== month - 1 ||
        parsed.getDate() !== day
    ) {
        return Number.isNaN(fallbackDate.getTime())
            ? new Date().toISOString()
            : fallbackDate.toISOString();
    }

    return parsed.toISOString();
};

export const getDaysUntilBillingDay = (billingDay, now = new Date()) => {
    const day = Math.min(31, Math.max(1, Number(billingDay) || 1));
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const daysThisMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const targetThisMonth = new Date(now.getFullYear(), now.getMonth(), Math.min(day, daysThisMonth));

    if (targetThisMonth >= today) {
        return Math.round((targetThisMonth - today) / (1000 * 60 * 60 * 24));
    }

    const daysNextMonth = new Date(now.getFullYear(), now.getMonth() + 2, 0).getDate();
    const targetNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, Math.min(day, daysNextMonth));
    return Math.round((targetNextMonth - today) / (1000 * 60 * 60 * 24));
};

export const formatDaysUntilLabel = (days, lang = 'uk') => {
    if (lang === 'en') {
        if (days === 0) {
            return 'Today';
        }
        if (days === 1) {
            return 'Tomorrow';
        }
        return `In ${days} days`;
    }

    if (days === 0) {
        return 'Сьогодні';
    }
    if (days === 1) {
        return 'Завтра';
    }
    const mod10 = days % 10;
    const mod100 = days % 100;
    if (mod10 === 1 && mod100 !== 11) {
        return `Через ${days} день`;
    }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return `Через ${days} дні`;
    }
    return `Через ${days} днів`;
};
