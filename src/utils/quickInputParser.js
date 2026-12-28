import { normalizeMerchant } from './merchantUtils';
import { translate } from './i18n';

const KEYWORD_CATEGORY_RULES = [
    {
        category: 'cafe',
        pattern: /(кофе|кава|coffee|latte|латте|капучино|cappuccino|обед|обід|lunch|dinner|ужин|вечеря|завтрак|сніданок|breakfast|пицца|піца|pizza|суши|суші|sushi|бургер|burger|кафе|cafe|бар|bar|доставка|glovo|шаурма|круасан|croissant)/i,
    },
    {
        category: 'groceries',
        pattern: /(продукт|grocer|молоко|milk|хлеб|хліб|bread|вода|water|яйца|яйця|мясо|мʼясо|овощ|овочі|фрукт|магазин|супермаркет|market|сыр|сир|сильпо|сільпо|атб|фора|новус|varus)/i,
    },
    {
        category: 'entertainment',
        pattern: /(кино|кіно|cinema|movie|steam|игра|ігри|game|билет|квиток|ticket|концерт|concert|боулинг|клуб|ps|xbox)/i,
    },
    {
        category: 'everyday',
        pattern: /(такси|таксі|taxi|uber|bolt|uklon|метро|проезд|проїзд|автобус|бензин|заправка|fuel|аптека|pharmacy|почта|пошта|post|стрижка|барбер|haircut|одежда|одяг|clothes|быт|побут|ремонт)/i,
    },
];

export const parseQuickExpense = (
    inputText = '',
    aliases = [],
    defaultCurrency = 'UAH',
    lang = 'uk',
) => {
    const trimmed = String(inputText || '').trim();
    if (!trimmed) {
        return null;
    }

    const amountMatch = trimmed.match(/(\d+(?:[.,]\d{1,2})?)/);
    if (!amountMatch) {
        return null;
    }

    const amount = Number(amountMatch[1].replace(',', '.'));
    if (!Number.isFinite(amount) || amount <= 0) {
        return null;
    }

    let currency = defaultCurrency;
    if (/(\$|usd)/i.test(trimmed)) {
        currency = 'USD';
    } else if (/(€|eur)/i.test(trimmed)) {
        currency = 'EUR';
    } else if (/(₴|грн|uah)/i.test(trimmed)) {
        currency = 'UAH';
    }

    const rawLabel = trimmed
        .replace(amountMatch[0], '')
        .replace(/(\$|€|₴|\b(?:uah|usd|eur|грн)\b)/gi, '')
        .replace(/\s+/g, ' ')
        .trim();

    const fallbackName = rawLabel
        ? rawLabel.charAt(0).toUpperCase() + rawLabel.slice(1)
        : translate(lang, 'parserErrors.quickFallbackName');

    const normalized = normalizeMerchant(fallbackName, aliases);

    let category = normalized.suggestedCategory || 'other';
    if (!normalized.suggestedCategory) {
        for (const rule of KEYWORD_CATEGORY_RULES) {
            if (rule.pattern.test(trimmed)) {
                category = rule.category;
                break;
            }
        }
    }

    return {
        merchant_name: normalized.merchantName,
        merchant_key: normalized.merchantKey,
        raw_merchant_name: fallbackName,
        amount,
        currency,
        category,
        spent_at: new Date().toISOString(),
        items: [],
        note: '',
        source: 'manual',
    };
};
