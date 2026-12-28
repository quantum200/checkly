import { GoogleGenAI, Type } from '@google/genai';

const ALLOWED_MIME_TYPES = new Set([
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
    'image/heic',
    'image/heif',
]);

const ALLOWED_CATEGORIES = new Set([
    'groceries',
    'cafe',
    'entertainment',
    'everyday',
    'other',
]);

const ALLOWED_CURRENCIES = new Set(['UAH', 'USD', 'EUR']);

const MAX_BASE64_LENGTH = 4_200_000;

const CORS_HEADERS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-store',
};

const RECEIPT_SCHEMA = {
    type: Type.OBJECT,
    properties: {
        merchantName: {
            type: Type.STRING,
            description: 'Clean short merchant or store name, e.g. Сільпо, АТБ, Steam, Aroma Kava, Bolt, Glovo',
        },
        rawMerchantName: {
            type: Type.STRING,
            description: 'Exact raw merchant title visible on the receipt or bank screenshot',
        },
        amount: {
            type: Type.NUMBER,
            description: 'Final total amount spent as a positive number',
        },
        currency: {
            type: Type.STRING,
            enum: ['UAH', 'USD', 'EUR'],
            description: 'Currency code of the payment',
        },
        category: {
            type: Type.STRING,
            enum: ['groceries', 'cafe', 'entertainment', 'everyday', 'other'],
            description: 'groceries = supermarkets/food stores, cafe = cafes/coffee/restaurants/food delivery, entertainment = Steam/games/cinema/events/bars, everyday = taxi/transport/pharmacy/post/clothes/home/electronics/fuel/haircut, other = everything else',
        },
        spentAt: {
            type: Type.STRING,
            description: 'ISO 8601 date-time string if date or time is shown on the screenshot, or empty string if not visible',
        },
        items: {
            type: Type.ARRAY,
            description: 'Line items purchased if shown on receipt, otherwise empty array',
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING },
                    price: { type: Type.NUMBER },
                    qty: { type: Type.NUMBER },
                },
                required: ['name', 'price'],
            },
        },
        note: {
            type: Type.STRING,
            description: 'Short optional note if useful, otherwise empty string',
        },
    },
    required: ['merchantName', 'rawMerchantName', 'amount', 'currency', 'category', 'items'],
};

const buildPrompt = (defaultCurrency) => {
    const todayIso = new Date().toISOString();
    return [
        'Analyze this payment screenshot, banking app receipt, or paper receipt photo.',
        'Extract the merchant name, total amount spent, currency, category, date/time (if visible), and individual line items (if present).',
        'For Ukrainian and Russian receipts or Monobank/Privat24/Apple Pay screenshots, keep well-known local brand names clean (for example: Сільпо, АТБ, Нова Пошта, Aroma Kava, Glovo, Bolt, Steam, Rozetka).',
        `If currency is unclear, default to ${defaultCurrency}.`,
        `Current reference date is ${todayIso}. If only day and month appear without year, assume the current year.`,
        'Return only valid JSON matching the requested schema.',
    ].join(' ');
};

const API_MESSAGES = {
    uk: {
        noKey: 'На сервері не налаштовано GEMINI_API_KEY',
        noImage: 'Скріншот не передано',
        tooLarge: 'Файл занадто великий. Спробуй інший скріншот.',
        badMime: 'Підтримуються лише зображення (JPEG, PNG, WebP)',
        badAmount: 'Не вдалося розпізнати суму на скріншоті',
        emptyModel: 'Порожня відповідь від моделі розпізнавання',
        quota: 'Перевищено ліміт запитів до ШІ. Спробуй за хвилину або введи чек вручну.',
        fallback: 'Не вдалося розпізнати чек. Введи дані вручну.',
        defaultMerchant: 'Покупка',
    },
    en: {
        noKey: 'GEMINI_API_KEY is not configured on the server',
        noImage: 'No screenshot provided',
        tooLarge: 'File is too large. Try another screenshot.',
        badMime: 'Only image files are supported (JPEG, PNG, WebP)',
        badAmount: 'Could not recognize the total amount on the screenshot',
        emptyModel: 'Empty response from recognition model',
        quota: 'AI rate limit reached. Try again in a minute or enter manually.',
        fallback: 'Could not parse the receipt. Please enter details manually.',
        defaultMerchant: 'Purchase',
    },
};

const sanitizeParsedReceipt = (raw, defaultCurrency, msg) => {
    const amount = Number(raw?.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
        throw new Error(msg.badAmount);
    }

    const currency = ALLOWED_CURRENCIES.has(raw?.currency) ? raw.currency : defaultCurrency;
    const category = ALLOWED_CATEGORIES.has(raw?.category) ? raw.category : 'other';
    const merchantName = String(raw?.merchantName || raw?.rawMerchantName || msg.defaultMerchant).trim();
    const rawMerchantName = String(raw?.rawMerchantName || merchantName).trim();

    let spentAt = new Date().toISOString();
    if (raw?.spentAt) {
        const parsedDate = new Date(raw.spentAt);
        if (!Number.isNaN(parsedDate.getTime())) {
            spentAt = parsedDate.toISOString();
        }
    }

    const items = Array.isArray(raw?.items)
        ? raw.items
              .filter((item) => item && item.name && Number(item.price) > 0)
              .slice(0, 40)
              .map((item) => ({
                  name: String(item.name).trim(),
                  price: Number(item.price),
                  qty: Number(item.qty) > 0 ? Number(item.qty) : 1,
              }))
        : [];

    return {
        merchantName,
        rawMerchantName,
        amount: Math.round(amount * 100) / 100,
        currency,
        category,
        spentAt,
        items,
        note: String(raw?.note || '').trim(),
    };
};

const callGeminiVision = async ({ ai, model, imageBase64, mimeType, defaultCurrency, msg }) => {
    const response = await ai.models.generateContent({
        model,
        contents: [
            {
                inlineData: {
                    data: imageBase64,
                    mimeType,
                },
            },
            buildPrompt(defaultCurrency),
        ],
        config: {
            responseMimeType: 'application/json',
            responseSchema: RECEIPT_SCHEMA,
            temperature: 0.1,
        },
    });

    const text = response.text || '';
    if (!text) {
        throw new Error(msg.emptyModel);
    }

    return JSON.parse(text);
};

export async function OPTIONS() {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request) {
    let msg = API_MESSAGES.uk;
    try {
        const body = await request.json();
        msg = body?.lang === 'en' ? API_MESSAGES.en : API_MESSAGES.uk;

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return Response.json(
                { error: msg.noKey },
                { status: 500, headers: CORS_HEADERS },
            );
        }

        const imageBase64 = String(body?.imageBase64 || '').trim();
        const mimeType = String(body?.mimeType || 'image/jpeg').toLowerCase();
        const defaultCurrency = ALLOWED_CURRENCIES.has(body?.defaultCurrency)
            ? body.defaultCurrency
            : 'UAH';

        if (!imageBase64) {
            return Response.json(
                { error: msg.noImage },
                { status: 400, headers: CORS_HEADERS },
            );
        }

        if (imageBase64.length > MAX_BASE64_LENGTH) {
            return Response.json(
                { error: msg.tooLarge },
                { status: 413, headers: CORS_HEADERS },
            );
        }

        if (!ALLOWED_MIME_TYPES.has(mimeType)) {
            return Response.json(
                { error: msg.badMime },
                { status: 400, headers: CORS_HEADERS },
            );
        }

        const ai = new GoogleGenAI({ apiKey });
        const primaryModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
        const fallbackModel = process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.5-flash';

        let parsedJson;
        try {
            parsedJson = await callGeminiVision({
                ai,
                model: primaryModel,
                imageBase64,
                mimeType,
                defaultCurrency,
                msg,
            });
        } catch (primaryError) {
            if (primaryModel === fallbackModel) {
                throw primaryError;
            }
            console.error('Primary Gemini model failed, trying fallback:', primaryError?.message);
            parsedJson = await callGeminiVision({
                ai,
                model: fallbackModel,
                imageBase64,
                mimeType,
                defaultCurrency,
                msg,
            });
        }

        const receipt = sanitizeParsedReceipt(parsedJson, defaultCurrency, msg);
        return Response.json({ receipt }, { status: 200, headers: CORS_HEADERS });
    } catch (error) {
        console.error('Receipt parsing error:', error);
        const rawMessage = String(error?.message || '');
        const isQuotaError = rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED');
        const userMessage = isQuotaError
            ? msg.quota
            : rawMessage && !rawMessage.trim().startsWith('{')
              ? rawMessage
              : msg.fallback;

        return Response.json(
            {
                error: userMessage,
            },
            { status: 500, headers: CORS_HEADERS },
        );
    }
}
