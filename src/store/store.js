import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import budgetReducer from '../features/budget/budgetSlice';
import themeReducer from '../features/theme/themeSlice';
import languageReducer from '../features/language/languageSlice';
import { syncDemoStorageMiddleware } from '../features/budget/budgetThunks';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        budget: budgetReducer,
        theme: themeReducer,
        language: languageReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(syncDemoStorageMiddleware),
});
