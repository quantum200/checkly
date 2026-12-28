import { createAsyncThunk } from '@reduxjs/toolkit';
import { supabase } from '../../services/supabaseClient';
import { saveLanguage } from '../../services/storageService';
import { buildMerchantKey, normalizeMerchant } from '../../utils/merchantUtils';
import { translate } from '../../utils/i18n';

const getLang = (getState) => getState().language?.code || 'uk';

export const loadBudgetData = createAsyncThunk(
    'budget/loadData',
    async (_, { getState, rejectWithValue }) => {
        const { user } = getState().auth;
        const lang = getLang(getState);
        if (!user) {
            return rejectWithValue(translate(lang, 'budgetErrors.notAuthorized'));
        }

        try {
            const [profileRes, receiptsRes, subsRes, aliasesRes, incomesRes] = await Promise.all([
                supabase.from('profiles').select('*').eq('id', user.id).maybeSingle(),
                supabase
                    .from('receipts')
                    .select('*')
                    .order('spent_at', { ascending: false })
                    .limit(500),
                supabase
                    .from('subscriptions')
                    .select('*')
                    .order('billing_day', { ascending: true }),
                supabase
                    .from('merchant_aliases')
                    .select('*')
                    .order('created_at', { ascending: false }),
                supabase
                    .from('incomes')
                    .select('*')
                    .order('received_at', { ascending: false })
                    .limit(300),
            ]);

            if (receiptsRes.error) {
                throw receiptsRes.error;
            }
            if (subsRes.error) {
                throw subsRes.error;
            }
            if (aliasesRes.error) {
                throw aliasesRes.error;
            }
            if (incomesRes.error) {
                console.error('Could not load incomes:', incomesRes.error);
            }

            let profile = profileRes.data;
            if (!profile) {
                const { data: createdProfile, error: upsertError } = await supabase
                    .from('profiles')
                    .upsert({
                        id: user.id,
                        first_name: '',
                        last_name: '',
                        display_name: user.email?.split('@')[0] || '',
                        monthly_budget: 20000,
                        fixed_expenses: 0,
                        currency: 'UAH',
                        language: lang,
                    })
                    .select()
                    .single();
                if (upsertError) {
                    throw upsertError;
                }
                profile = createdProfile;
            }

            if (profile?.language === 'uk' || profile?.language === 'en') {
                await saveLanguage(profile.language);
            }

            return {
                profile,
                receipts: receiptsRes.data || [],
                subscriptions: subsRes.data || [],
                aliases: aliasesRes.data || [],
                incomes: incomesRes.data || [],
            };
        } catch (error) {
            return rejectWithValue(error?.message || translate(lang, 'budgetErrors.loadFailed'));
        }
    },
);

export const addReceipt = createAsyncThunk(
    'budget/addReceipt',
    async (receiptInput, { getState, rejectWithValue }) => {
        const { user } = getState().auth;
        const { aliases } = getState().budget;

        const normalized = normalizeMerchant(
            receiptInput.merchant_name || receiptInput.raw_merchant_name,
            aliases,
        );

        const payload = {
            merchant_name: (receiptInput.merchant_name || normalized.merchantName).trim(),
            merchant_key:
                receiptInput.merchant_key ||
                buildMerchantKey(receiptInput.merchant_name || normalized.merchantName) ||
                normalized.merchantKey,
            raw_merchant_name: (
                receiptInput.raw_merchant_name ||
                receiptInput.merchant_name ||
                ''
            ).trim(),
            amount: Number(receiptInput.amount),
            currency: receiptInput.currency || 'UAH',
            category: receiptInput.category || normalized.suggestedCategory || 'other',
            spent_at: receiptInput.spent_at || new Date().toISOString(),
            items: Array.isArray(receiptInput.items) ? receiptInput.items : [],
            note: (receiptInput.note || '').trim(),
            source: receiptInput.source || 'screenshot',
        };

        try {
            const { data, error } = await supabase
                .from('receipts')
                .insert({ ...payload, user_id: user.id })
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.saveReceiptFailed'),
            );
        }
    },
);

export const updateReceipt = createAsyncThunk(
    'budget/updateReceipt',
    async ({ id, updates }, { getState, rejectWithValue }) => {
        const merchantName = updates.merchant_name ? updates.merchant_name.trim() : undefined;
        const payload = {
            ...updates,
            ...(merchantName
                ? {
                      merchant_name: merchantName,
                      merchant_key: buildMerchantKey(merchantName) || merchantName.toLowerCase(),
                  }
                : {}),
            ...(updates.amount !== undefined ? { amount: Number(updates.amount) } : {}),
        };

        try {
            const { data, error } = await supabase
                .from('receipts')
                .update(payload)
                .eq('id', id)
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.updateReceiptFailed'),
            );
        }
    },
);

export const deleteReceipt = createAsyncThunk(
    'budget/deleteReceipt',
    async (id, { getState, rejectWithValue }) => {
        try {
            const { error } = await supabase.from('receipts').delete().eq('id', id);
            if (error) {
                throw error;
            }
            return id;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.deleteReceiptFailed'),
            );
        }
    },
);

export const addIncome = createAsyncThunk(
    'budget/addIncome',
    async (incomeInput, { getState, rejectWithValue }) => {
        const { user } = getState().auth;
        const isRecurring = Boolean(incomeInput.is_recurring);
        const dayVal = Number(incomeInput.day_of_month);
        const payload = {
            title: String(incomeInput.title || '').trim(),
            amount: Number(incomeInput.amount),
            currency: incomeInput.currency || 'UAH',
            is_recurring: isRecurring,
            day_of_month:
                isRecurring && Number.isFinite(dayVal) && dayVal >= 1 && dayVal <= 31
                    ? Math.round(dayVal)
                    : null,
            is_active: incomeInput.is_active !== false,
            received_at: incomeInput.received_at || new Date().toISOString(),
            note: String(incomeInput.note || '').trim(),
        };

        try {
            const { data, error } = await supabase
                .from('incomes')
                .insert({ ...payload, user_id: user.id })
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.addIncomeFailed'),
            );
        }
    },
);

export const updateIncome = createAsyncThunk(
    'budget/updateIncome',
    async ({ id, updates }, { getState, rejectWithValue }) => {
        const payload = {
            ...updates,
            ...(updates.title !== undefined ? { title: String(updates.title).trim() } : {}),
            ...(updates.amount !== undefined ? { amount: Number(updates.amount) } : {}),
            ...(updates.note !== undefined ? { note: String(updates.note).trim() } : {}),
        };

        if (payload.is_recurring === false) {
            payload.day_of_month = null;
        } else if (payload.day_of_month !== undefined && payload.day_of_month !== null) {
            const dayVal = Number(payload.day_of_month);
            payload.day_of_month =
                Number.isFinite(dayVal) && dayVal >= 1 && dayVal <= 31
                    ? Math.round(dayVal)
                    : null;
        }

        try {
            const { data, error } = await supabase
                .from('incomes')
                .update(payload)
                .eq('id', id)
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.updateIncomeFailed'),
            );
        }
    },
);

export const deleteIncome = createAsyncThunk(
    'budget/deleteIncome',
    async (id, { getState, rejectWithValue }) => {
        try {
            const { error } = await supabase.from('incomes').delete().eq('id', id);
            if (error) {
                throw error;
            }
            return id;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.deleteIncomeFailed'),
            );
        }
    },
);

export const addSubscription = createAsyncThunk(
    'budget/addSubscription',
    async (subInput, { getState, rejectWithValue }) => {
        const { user } = getState().auth;
        const payload = {
            name: subInput.name.trim(),
            amount: Number(subInput.amount),
            currency: subInput.currency || 'UAH',
            billing_cycle: subInput.billing_cycle || 'monthly',
            billing_day: Math.min(31, Math.max(1, Number(subInput.billing_day) || 1)),
            is_active: subInput.is_active !== false,
            note: (subInput.note || '').trim(),
        };

        try {
            const { data, error } = await supabase
                .from('subscriptions')
                .insert({ ...payload, user_id: user.id })
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.addSubFailed'),
            );
        }
    },
);

export const updateSubscription = createAsyncThunk(
    'budget/updateSubscription',
    async ({ id, updates }, { getState, rejectWithValue }) => {
        const payload = {
            ...updates,
            ...(updates.name !== undefined ? { name: updates.name.trim() } : {}),
            ...(updates.amount !== undefined ? { amount: Number(updates.amount) } : {}),
            ...(updates.billing_day !== undefined
                ? { billing_day: Math.min(31, Math.max(1, Number(updates.billing_day) || 1)) }
                : {}),
        };

        try {
            const { data, error } = await supabase
                .from('subscriptions')
                .update(payload)
                .eq('id', id)
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.updateSubFailed'),
            );
        }
    },
);

export const deleteSubscription = createAsyncThunk(
    'budget/deleteSubscription',
    async (id, { getState, rejectWithValue }) => {
        try {
            const { error } = await supabase.from('subscriptions').delete().eq('id', id);
            if (error) {
                throw error;
            }
            return id;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.deleteSubFailed'),
            );
        }
    },
);

export const updateProfile = createAsyncThunk(
    'budget/updateProfile',
    async (updates, { getState, rejectWithValue }) => {
        const { user } = getState().auth;
        const currentProfile = getState().budget.profile || {};
        const hasNameParts =
            updates.first_name !== undefined || updates.last_name !== undefined;
        const nextFirst =
            updates.first_name !== undefined
                ? updates.first_name.trim()
                : (currentProfile.first_name || '').trim();
        const nextLast =
            updates.last_name !== undefined
                ? updates.last_name.trim()
                : (currentProfile.last_name || '').trim();
        const derivedDisplayName = [nextFirst, nextLast].filter(Boolean).join(' ');

        const payload = {
            ...(updates.first_name !== undefined ? { first_name: nextFirst } : {}),
            ...(updates.last_name !== undefined ? { last_name: nextLast } : {}),
            ...(hasNameParts
                ? { display_name: derivedDisplayName }
                : updates.display_name !== undefined
                  ? { display_name: updates.display_name.trim() }
                  : {}),
            ...(updates.monthly_budget !== undefined
                ? { monthly_budget: Math.max(0, Number(updates.monthly_budget) || 0) }
                : {}),
            ...(updates.fixed_expenses !== undefined
                ? { fixed_expenses: Math.max(0, Number(updates.fixed_expenses) || 0) }
                : {}),
            ...(updates.currency !== undefined ? { currency: updates.currency } : {}),
            ...(updates.language === 'uk' || updates.language === 'en'
                ? { language: updates.language }
                : {}),
        };

        try {
            const { data, error } = await supabase
                .from('profiles')
                .update(payload)
                .eq('id', user.id)
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.updateProfileFailed'),
            );
        }
    },
);

export const addMerchantAlias = createAsyncThunk(
    'budget/addAlias',
    async (aliasInput, { getState, rejectWithValue }) => {
        const { user } = getState().auth;
        const normalizedName = aliasInput.normalized_name.trim();
        const payload = {
            raw_pattern: aliasInput.raw_pattern.trim().toLowerCase(),
            normalized_name: normalizedName,
            merchant_key: buildMerchantKey(normalizedName) || normalizedName.toLowerCase(),
            default_category: aliasInput.default_category || null,
        };

        try {
            const { data, error } = await supabase
                .from('merchant_aliases')
                .upsert(
                    { ...payload, user_id: user.id },
                    { onConflict: 'user_id,raw_pattern' },
                )
                .select()
                .single();
            if (error) {
                throw error;
            }
            return data;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.saveAliasFailed'),
            );
        }
    },
);

export const deleteMerchantAlias = createAsyncThunk(
    'budget/deleteAlias',
    async (id, { getState, rejectWithValue }) => {
        try {
            const { error } = await supabase.from('merchant_aliases').delete().eq('id', id);
            if (error) {
                throw error;
            }
            return id;
        } catch (error) {
            return rejectWithValue(
                error?.message || translate(getLang(getState), 'budgetErrors.deleteAliasFailed'),
            );
        }
    },
);
