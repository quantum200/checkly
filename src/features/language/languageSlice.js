import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loadLanguage, saveLanguage } from '../../services/storageService';
import { loadBudgetData, updateProfile } from '../budget/budgetThunks';

const normalizeLang = (code) => (code === 'en' ? 'en' : 'uk');

export const initLanguage = createAsyncThunk('language/init', async () => {
    return await loadLanguage();
});

export const setLanguageAsync = createAsyncThunk(
    'language/set',
    async (nextLang, { getState, dispatch }) => {
        const normalized = normalizeLang(nextLang);
        await saveLanguage(normalized);

        const { user } = getState().auth;
        if (user) {
            dispatch(updateProfile({ language: normalized })).catch(() => {});
        }

        return normalized;
    },
);

const languageSlice = createSlice({
    name: 'language',
    initialState: {
        code: 'uk',
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(initLanguage.fulfilled, (state, action) => {
                state.code = normalizeLang(action.payload);
            })
            .addCase(setLanguageAsync.fulfilled, (state, action) => {
                state.code = normalizeLang(action.payload);
            })
            .addCase(loadBudgetData.fulfilled, (state, action) => {
                const profileLang = action.payload?.profile?.language;
                if (profileLang === 'uk' || profileLang === 'en') {
                    state.code = profileLang;
                }
            });
    },
});

export default languageSlice.reducer;
