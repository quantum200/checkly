import { createSlice } from '@reduxjs/toolkit';
import { getMonthKey } from '../../utils/dateUtils';
import { signOutUser } from '../auth/authThunks';
import {
    loadBudgetData,
    addReceipt,
    updateReceipt,
    deleteReceipt,
    addIncome,
    updateIncome,
    deleteIncome,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    updateProfile,
    addMerchantAlias,
    deleteMerchantAlias,
} from './budgetThunks';

const initialState = {
    profile: {
        first_name: '',
        last_name: '',
        display_name: '',
        monthly_budget: 20000,
        fixed_expenses: 0,
        currency: 'UAH',
        language: 'uk',
    },
    receipts: [],
    subscriptions: [],
    aliases: [],
    incomes: [],
    selectedMonth: getMonthKey(),
    loading: false,
    saving: false,
    error: null,
};

const sortBySpentAtDesc = (list) => {
    return [...list].sort((a, b) => new Date(b.spent_at) - new Date(a.spent_at));
};

const sortByReceivedAtDesc = (list) => {
    return [...list].sort((a, b) => new Date(b.received_at) - new Date(a.received_at));
};

const budgetSlice = createSlice({
    name: 'budget',
    initialState,
    reducers: {
        setSelectedMonth(state, action) {
            state.selectedMonth = action.payload;
        },
        clearBudgetError(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadBudgetData.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loadBudgetData.fulfilled, (state, action) => {
                state.loading = false;
                state.profile = action.payload.profile;
                state.receipts = sortBySpentAtDesc(action.payload.receipts || []);
                state.subscriptions = action.payload.subscriptions || [];
                state.aliases = action.payload.aliases || [];
                state.incomes = sortByReceivedAtDesc(action.payload.incomes || []);
            })
            .addCase(loadBudgetData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Could not load data';
            })
            .addCase(addReceipt.pending, (state) => {
                state.saving = true;
                state.error = null;
            })
            .addCase(addReceipt.fulfilled, (state, action) => {
                state.saving = false;
                state.receipts = sortBySpentAtDesc([action.payload, ...state.receipts]);
            })
            .addCase(addReceipt.rejected, (state, action) => {
                state.saving = false;
                state.error = action.payload || 'Could not save receipt';
            })
            .addCase(updateReceipt.fulfilled, (state, action) => {
                state.receipts = sortBySpentAtDesc(
                    state.receipts.map((item) =>
                        item.id === action.payload.id ? { ...item, ...action.payload } : item,
                    ),
                );
            })
            .addCase(deleteReceipt.fulfilled, (state, action) => {
                state.receipts = state.receipts.filter((item) => item.id !== action.payload);
            })
            .addCase(addIncome.fulfilled, (state, action) => {
                state.incomes = sortByReceivedAtDesc([action.payload, ...state.incomes]);
            })
            .addCase(updateIncome.fulfilled, (state, action) => {
                state.incomes = sortByReceivedAtDesc(
                    state.incomes.map((item) =>
                        item.id === action.payload.id ? { ...item, ...action.payload } : item,
                    ),
                );
            })
            .addCase(deleteIncome.fulfilled, (state, action) => {
                state.incomes = state.incomes.filter((item) => item.id !== action.payload);
            })
            .addCase(addSubscription.fulfilled, (state, action) => {
                state.subscriptions = [...state.subscriptions, action.payload].sort(
                    (a, b) => a.billing_day - b.billing_day,
                );
            })
            .addCase(updateSubscription.fulfilled, (state, action) => {
                state.subscriptions = state.subscriptions
                    .map((sub) =>
                        sub.id === action.payload.id ? { ...sub, ...action.payload } : sub,
                    )
                    .sort((a, b) => a.billing_day - b.billing_day);
            })
            .addCase(deleteSubscription.fulfilled, (state, action) => {
                state.subscriptions = state.subscriptions.filter((sub) => sub.id !== action.payload);
            })
            .addCase(updateProfile.fulfilled, (state, action) => {
                state.profile = { ...state.profile, ...action.payload };
            })
            .addCase(addMerchantAlias.fulfilled, (state, action) => {
                const existsIndex = state.aliases.findIndex(
                    (item) =>
                        item.id === action.payload.id ||
                        item.raw_pattern === action.payload.raw_pattern,
                );
                if (existsIndex >= 0) {
                    state.aliases[existsIndex] = action.payload;
                } else {
                    state.aliases.unshift(action.payload);
                }
            })
            .addCase(deleteMerchantAlias.fulfilled, (state, action) => {
                state.aliases = state.aliases.filter((item) => item.id !== action.payload);
            })
            .addCase(signOutUser.fulfilled, () => initialState);
    },
});

export const { setSelectedMonth, clearBudgetError } = budgetSlice.actions;
export default budgetSlice.reducer;
