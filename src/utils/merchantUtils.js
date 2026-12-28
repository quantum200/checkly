import { getMonthKey, getPreviousMonthKey } from './dateUtils';
import { convertCurrency } from './currency';

const BUILTIN_MERCHANT_RULES = [
    { pattern: /(silpo|сільпо|сильпо)/i, name: 'Сільпо', key: 'silpo', category: 'groceries' },
    { pattern: /(atb|атб)/i, name: 'АТБ', key: 'atb', category: 'groceries' },
    { pattern: /(novus|новус)/i, name: 'Novus', key: 'novus', category: 'groceries' },
    { pattern: /(fora|фора)/i, name: 'Фора', key: 'fora', category: 'groceries' },
    { pattern: /(auchan|ашан)/i, name: 'Auchan', key: 'auchan', category: 'groceries' },
    { pattern: /(varus|варус)/i, name: 'Varus', key: 'varus', category: 'groceries' },
    { pattern: /(metro|метро)/i, name: 'Metro', key: 'metro', category: 'groceries' },
    { pattern: /(aroma\s*kava|арома\s*кава)/i, name: 'Aroma Kava', key: 'aroma kava', category: 'cafe' },
    { pattern: /(glovo|глово)/i, name: 'Glovo', key: 'glovo', category: 'cafe' },
    { pattern: /(bolt\s*food)/i, name: 'Bolt Food', key: 'bolt food', category: 'cafe' },
    { pattern: /(mcdonald|макдональд)/i, name: "McDonald's", key: 'mcdonalds', category: 'cafe' },
    { pattern: /(kfc|кфс)/i, name: 'KFC', key: 'kfc', category: 'cafe' },
    { pattern: /(puzata\s*hata|пузата\s*хата)/i, name: 'Пузата Хата', key: 'puzata hata', category: 'cafe' },
    { pattern: /(lviv\s*croissants|львівські\s*круасани)/i, name: 'Lviv Croissants', key: 'lviv croissants', category: 'cafe' },
    { pattern: /(steam|steampowered|valve)/i, name: 'Steam', key: 'steam', category: 'entertainment' },
    { pattern: /(playstation|ps\s*store|sony\s*interactive)/i, name: 'PlayStation Store', key: 'playstation', category: 'entertainment' },
    { pattern: /(multiplex|мультиплекс)/i, name: 'Multiplex', key: 'multiplex', category: 'entertainment' },
    { pattern: /(planeta\s*kino|планета\s*кіно|планета\s*кино)/i, name: 'Планета Кіно', key: 'planeta kino', category: 'entertainment' },
    { pattern: /(bolt(?!\s*food))/i, name: 'Bolt', key: 'bolt', category: 'everyday' },
    { pattern: /(uklon|уклон)/i, name: 'Uklon', key: 'uklon', category: 'everyday' },
    { pattern: /(uber)/i, name: 'Uber', key: 'uber', category: 'everyday' },
    { pattern: /(nova\s*poshta|нова\s*пошта|новая\s*почта)/i, name: 'Нова Пошта', key: 'nova poshta', category: 'everyday' },
    { pattern: /(rozetka|розетка)/i, name: 'Rozetka', key: 'rozetka', category: 'everyday' },
    { pattern: /(eva\b|єва)/i, name: 'EVA', key: 'eva', category: 'everyday' },
    { pattern: /(watsons|ватсонс)/i, name: 'Watsons', key: 'watsons', category: 'everyday' },
    { pattern: /(apteka|аптека|анц|подорожник|доброго\s*дня)/i, name: 'Аптека', key: 'apteka', category: 'everyday' },
    { pattern: /(okko|окко)/i, name: 'OKKO', key: 'okko', category: 'everyday' },
    { pattern: /(wog|вог)/i, name: 'WOG', key: 'wog', category: 'everyday' },
];

export const buildMerchantKey = (name = '') => {
    return String(name)
        .toLowerCase()
        .replace(/[#№]\s*\d+/g, ' ')
        .replace(/\b(kyiv|kiev|lviv|odesa|odessa|dnipro|kharkiv|ukraine|ua|ooo|tov|fop|тов|фоп)\b/gi, ' ')
        .replace(/[^a-zа-яіїєґ0-9\s]/gi, ' ')
        .replace(/\s+/g, ' ')
        .trim();
};

export const normalizeMerchant = (rawName = '', aliases = []) => {
    const cleanedRaw = String(rawName || '').trim();
    if (!cleanedRaw) {
        return {
            merchantName: 'Без назви',
            merchantKey: 'unknown',
            suggestedCategory: null,
        };
    }

    const lowered = cleanedRaw.toLowerCase();
    for (const alias of aliases) {
        const pattern = String(alias.raw_pattern || '').trim().toLowerCase();
        if (pattern && lowered.includes(pattern)) {
            return {
                merchantName: alias.normalized_name,
                merchantKey: alias.merchant_key || buildMerchantKey(alias.normalized_name),
                suggestedCategory: alias.default_category || null,
            };
        }
    }

    for (const rule of BUILTIN_MERCHANT_RULES) {
        if (rule.pattern.test(cleanedRaw)) {
            return {
                merchantName: rule.name,
                merchantKey: rule.key,
                suggestedCategory: rule.category,
            };
        }
    }

    const compactName = cleanedRaw
        .replace(/[#№]\s*\d+/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    return {
        merchantName: compactName || cleanedRaw,
        merchantKey: buildMerchantKey(compactName || cleanedRaw) || lowered,
        suggestedCategory: null,
    };
};

export const getMerchantInsight = ({
    merchantKey,
    merchantName,
    draftAmount = 0,
    draftCurrency = 'UAH',
    draftDate = new Date(),
    receipts = [],
    baseCurrency = 'UAH',
}) => {
    if (!merchantKey || merchantKey === 'unknown') {
        return null;
    }

    const targetMonth = getMonthKey(draftDate);
    const prevMonth = getPreviousMonthKey(targetMonth);
    const numericDraft = convertCurrency(draftAmount, draftCurrency, baseCurrency);

    const sameMerchantReceipts = receipts.filter((item) => item.merchant_key === merchantKey);
    const thisMonthReceipts = sameMerchantReceipts.filter(
        (item) => getMonthKey(item.spent_at) === targetMonth,
    );
    const prevMonthReceipts = sameMerchantReceipts.filter(
        (item) => getMonthKey(item.spent_at) === prevMonth,
    );

    const thisMonthPriorTotal = thisMonthReceipts.reduce(
        (sum, item) => sum + convertCurrency(item.amount, item.currency, baseCurrency),
        0,
    );
    const prevMonthTotal = prevMonthReceipts.reduce(
        (sum, item) => sum + convertCurrency(item.amount, item.currency, baseCurrency),
        0,
    );

    const nextVisitNumber = thisMonthReceipts.length + 1;
    const projectedMonthTotal = thisMonthPriorTotal + numericDraft;

    let diffPercent = null;
    if (prevMonthTotal > 0) {
        diffPercent = Math.round(((projectedMonthTotal - prevMonthTotal) / prevMonthTotal) * 100);
    }

    const draftTimestamp = new Date(draftDate).getTime();
    const possibleDuplicate = sameMerchantReceipts.find((item) => {
        const sameAmount = Math.abs(Number(item.amount) - Number(draftAmount)) < 0.5;
        const itemTimestamp = new Date(item.spent_at).getTime();
        const closeInTime = Math.abs(itemTimestamp - draftTimestamp) <= 24 * 60 * 60 * 1000;
        return sameAmount && closeInTime;
    });

    return {
        merchantName,
        merchantKey,
        priorVisitsThisMonth: thisMonthReceipts.length,
        nextVisitNumber,
        thisMonthPriorTotal,
        projectedMonthTotal,
        prevMonthTotal,
        diffPercent,
        isNewThisMonth: thisMonthReceipts.length === 0,
        possibleDuplicate: possibleDuplicate || null,
    };
};
