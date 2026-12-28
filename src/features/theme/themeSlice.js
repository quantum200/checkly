import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { loadThemeMode, saveThemeMode } from '../../services/storageService';

export const initTheme = createAsyncThunk('theme/init', async () => {
    return await loadThemeMode();
});

export const setThemeModeAsync = createAsyncThunk('theme/setMode', async (mode) => {
    const normalized = mode === 'dark' ? 'dark' : 'light';
    await saveThemeMode(normalized);
    return normalized;
});

export const toggleThemeModeAsync = createAsyncThunk(
    'theme/toggle',
    async (_, { getState }) => {
        const nextMode = getState().theme.mode === 'dark' ? 'light' : 'dark';
        await saveThemeMode(nextMode);
        return nextMode;
    },
);

const themeSlice = createSlice({
    name: 'theme',
    initialState: {
        mode: 'light',
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(initTheme.fulfilled, (state, action) => {
                state.mode = action.payload;
            })
            .addCase(setThemeModeAsync.fulfilled, (state, action) => {
                state.mode = action.payload;
            })
            .addCase(toggleThemeModeAsync.fulfilled, (state, action) => {
                state.mode = action.payload;
            });
    },
});

export default themeSlice.reducer;
