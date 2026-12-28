import { translate } from './i18n';

export const CATEGORIES = [
    {
        id: 'groceries',
        label: 'Продукти',
        shortLabel: 'Продукти',
        icon: 'shopping-bag',
        colorLight: '#2F7D5B',
        bgLight: '#EAF5F0',
        colorDark: '#69C29A',
        bgDark: '#172C23',
    },
    {
        id: 'cafe',
        label: 'Кафе та доставка',
        shortLabel: 'Кафе',
        icon: 'coffee',
        colorLight: '#9C6625',
        bgLight: '#FBF2E6',
        colorDark: '#DBA058',
        bgDark: '#2C2216',
    },
    {
        id: 'entertainment',
        label: 'Розваги',
        shortLabel: 'Розваги',
        icon: 'play-circle',
        colorLight: '#5B5BD6',
        bgLight: '#EFEFFD',
        colorDark: '#8C8CF0',
        bgDark: '#1E1E3B',
    },
    {
        id: 'everyday',
        label: 'Побут і місто',
        shortLabel: 'Побут',
        icon: 'navigation',
        colorLight: '#475569',
        bgLight: '#EEF1F6',
        colorDark: '#94A3B8',
        bgDark: '#20252E',
    },
    {
        id: 'other',
        label: 'Інше',
        shortLabel: 'Інше',
        icon: 'grid',
        colorLight: '#6E6E73',
        bgLight: '#F1F1F3',
        colorDark: '#98989F',
        bgDark: '#242427',
    },
];

export const CATEGORY_MAP = CATEGORIES.reduce((acc, category) => {
    acc[category.id] = category;
    return acc;
}, {});

export const getCategoryMeta = (categoryId, mode = 'light', lang = 'uk') => {
    const base = CATEGORY_MAP[categoryId] || CATEGORY_MAP.other;
    const isDark = mode === 'dark';
    return {
        ...base,
        label: translate(lang, `categories.${base.id}.label`),
        shortLabel: translate(lang, `categories.${base.id}.short`),
        color: isDark ? base.colorDark : base.colorLight,
        bgColor: isDark ? base.bgDark : base.bgLight,
    };
};

export const getLocalizedCategories = (lang = 'uk') => {
    return CATEGORIES.map((cat) => ({
        ...cat,
        label: translate(lang, `categories.${cat.id}.label`),
        shortLabel: translate(lang, `categories.${cat.id}.short`),
    }));
};
