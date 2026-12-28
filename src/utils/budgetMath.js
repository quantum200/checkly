import { convertCurrency } from './currency';
import {
    getMonthKey,
    getPreviousMonthKey,
    getRemainingDaysInMonth,
    getDaysInMonth,
    isSameDay,
} from './dateUtils';

export const getMonthlySubscriptionCost = (subscription, baseCurrency = 'UAH') => {
    if (!subscription || !subscription.is_active) {
        return 0;
    }
    const rawMonthly =
        subscription.billing_cycle === 'yearly'
            ? Number(subscription.amount) / 12
            : Number(subscription.amount);
    return convertCurrency(rawMonthly, subscription.currency, baseCurrency);
};

export const getSubscriptionsSummary = (subscriptions = [], baseCurrency = 'UAH') => {
    const active = subscriptions.filter((sub) => sub.is_active);
    const monthlyTotal = active.reduce(
        (sum, sub) => sum + getMonthlySubscriptionCost(sub, baseCurrency),
        0,
    );

    return {
        activeCount: active.length,
        pausedCount: subscriptions.length - active.length,
        monthlyTotal,
        yearlyTotal: monthlyTotal * 12,
    };
};

export const getMonthIncomes = (incomes = [], monthKey, baseCurrency = 'UAH') => {
    const recurringAll = [];
    const activeRecurring = [];
    const monthOneTime = [];
    let recurringTotal = 0;
    let oneTimeTotal = 0;

    for (const item of incomes) {
        if (!item) {
            continue;
        }
        const converted = convertCurrency(item.amount, item.currency, baseCurrency);
        if (item.is_recurring) {
            recurringAll.push(item);
            if (item.is_active !== false) {
                const startMonth = item.received_at ? getMonthKey(item.received_at) : monthKey;
                if (!monthKey || startMonth <= monthKey) {
                    activeRecurring.push(item);
                    recurringTotal += converted;
                }
            }
        } else if (!monthKey || getMonthKey(item.received_at) === monthKey) {
            monthOneTime.push(item);
            oneTimeTotal += converted;
        }
    }

    return {
        recurringAll,
        activeRecurring,
        monthOneTime,
        recurringTotal,
        oneTimeTotal,
        total: recurringTotal + oneTimeTotal,
    };
};

export const getAvailableMonthBounds = (receipts = [], incomes = [], now = new Date()) => {
    const currentMonth = getMonthKey(now);
    let earliest = null;

    for (const item of receipts) {
        if (!item?.spent_at) {
            continue;
        }
        const key = getMonthKey(item.spent_at);
        if (key <= currentMonth && (!earliest || key < earliest)) {
            earliest = key;
        }
    }

    for (const item of incomes) {
        if (!item || item.is_recurring || !item.received_at) {
            continue;
        }
        const key = getMonthKey(item.received_at);
        if (key <= currentMonth && (!earliest || key < earliest)) {
            earliest = key;
        }
    }

    return {
        minMonth: earliest || currentMonth,
        maxMonth: currentMonth,
        currentMonth,
    };
};

export const calculateBudgetSummary = ({
    profile,
    receipts = [],
    subscriptions = [],
    incomes = [],
    monthKey,
}) => {
    const baseCurrency = profile?.currency || 'UAH';
    const monthlyBudget = Number(profile?.monthly_budget) || 0;
    const fixedExpenses = Number(profile?.fixed_expenses) || 0;

    const { monthlyTotal: subscriptionsTotal } = getSubscriptionsSummary(
        subscriptions,
        baseCurrency,
    );

    const { total: incomesTotal } = getMonthIncomes(incomes, monthKey, baseCurrency);

    const monthReceipts = receipts.filter((item) => getMonthKey(item.spent_at) === monthKey);
    const prevMonthKey = getPreviousMonthKey(monthKey);
    const prevMonthReceipts = receipts.filter(
        (item) => getMonthKey(item.spent_at) === prevMonthKey,
    );

    const spentThisMonth = monthReceipts.reduce(
        (sum, item) => sum + convertCurrency(item.amount, item.currency, baseCurrency),
        0,
    );

    const now = new Date();
    const currentMonthKey = getMonthKey(now);
    const isCurrentMonth = monthKey === currentMonthKey;
    const totalDays = getDaysInMonth(monthKey);
    const monthElapsedRatio = isCurrentMonth
        ? Math.min(1, Math.max(0, now.getDate() / totalDays))
        : monthKey < currentMonthKey
          ? 1
          : 0;
    const spentToday = isCurrentMonth
        ? monthReceipts
              .filter((item) => isSameDay(item.spent_at, now))
              .reduce(
                  (sum, item) => sum + convertCurrency(item.amount, item.currency, baseCurrency),
                  0,
              )
        : 0;

    const spentPrevMonth = prevMonthReceipts.reduce(
        (sum, item) => sum + convertCurrency(item.amount, item.currency, baseCurrency),
        0,
    );

    const totalBudget = monthlyBudget + incomesTotal;
    const spendableBudget = Math.max(0, totalBudget - fixedExpenses - subscriptionsTotal);
    const remainingBudget = spendableBudget - spentThisMonth;
    const remainingDays = getRemainingDaysInMonth(monthKey);
    const safeDailyLimit = remainingBudget > 0 ? remainingBudget / remainingDays : 0;

    const progressRatio =
        spendableBudget > 0 ? Math.min(1, Math.max(0, spentThisMonth / spendableBudget)) : 0;

    let status = 'healthy';
    if (remainingBudget <= 0) {
        status = 'over';
    } else if (progressRatio >= 0.82) {
        status = 'warning';
    }

    return {
        baseCurrency,
        monthlyBudget,
        incomesTotal,
        totalBudget,
        fixedExpenses,
        subscriptionsTotal,
        spendableBudget,
        spentThisMonth,
        spentToday,
        isCurrentMonth,
        monthElapsedRatio,
        spentPrevMonth,
        remainingBudget,
        remainingDays,
        safeDailyLimit,
        progressRatio,
        status,
        monthReceiptsCount: monthReceipts.length,
    };
};

export const buildMerchantRankings = (receipts = [], monthKey, baseCurrency = 'UAH') => {
    const prevMonthKey = getPreviousMonthKey(monthKey);
    const currentReceipts = receipts.filter((item) => getMonthKey(item.spent_at) === monthKey);
    const prevReceipts = receipts.filter((item) => getMonthKey(item.spent_at) === prevMonthKey);

    const prevTotalsByKey = prevReceipts.reduce((acc, item) => {
        const key = item.merchant_key;
        acc[key] = (acc[key] || 0) + convertCurrency(item.amount, item.currency, baseCurrency);
        return acc;
    }, {});

    const grouped = currentReceipts.reduce((acc, item) => {
        const key = item.merchant_key;
        const converted = convertCurrency(item.amount, item.currency, baseCurrency);

        if (!acc[key]) {
            acc[key] = {
                merchantKey: key,
                merchantName: item.merchant_name,
                category: item.category,
                visits: 0,
                total: 0,
                receipts: [],
            };
        }

        acc[key].visits += 1;
        acc[key].total += converted;
        acc[key].receipts.push(item);
        return acc;
    }, {});

    const grandTotal = Object.values(grouped).reduce((sum, entry) => sum + entry.total, 0);

    return Object.values(grouped)
        .map((entry) => {
            const prevTotal = prevTotalsByKey[entry.merchantKey] || 0;
            const diffPercent =
                prevTotal > 0 ? Math.round(((entry.total - prevTotal) / prevTotal) * 100) : null;

            return {
                ...entry,
                averageCheck: entry.visits > 0 ? entry.total / entry.visits : 0,
                sharePercent: grandTotal > 0 ? Math.round((entry.total / grandTotal) * 100) : 0,
                prevTotal,
                diffPercent,
            };
        })
        .sort((a, b) => b.total - a.total);
};

export const buildCategoryBreakdown = (receipts = [], monthKey, baseCurrency = 'UAH') => {
    const currentReceipts = receipts.filter((item) => getMonthKey(item.spent_at) === monthKey);
    const totals = {};
    let grandTotal = 0;

    for (const item of currentReceipts) {
        const cat = item.category || 'other';
        const converted = convertCurrency(item.amount, item.currency, baseCurrency);
        totals[cat] = (totals[cat] || 0) + converted;
        grandTotal += converted;
    }

    if (grandTotal <= 0) {
        return [];
    }

    return Object.entries(totals)
        .map(([categoryId, total]) => ({
            categoryId,
            total,
            percent: Math.round((total / grandTotal) * 100),
        }))
        .sort((a, b) => b.total - a.total);
};
