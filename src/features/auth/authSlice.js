import { createSlice } from '@reduxjs/toolkit';
import {
    initAuth,
    signInWithEmail,
    signUpWithEmail,
    enterDemoMode,
    updateAccountCredentials,
    signOutUser,
} from './authThunks';

const initialState = {
    user: null,
    isDemo: false,
    isInitialized: false,
    loading: false,
    error: null,
    notice: null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        clearAuthFeedback(state) {
            state.error = null;
            state.notice = null;
        },
        setAuthSession(state, action) {
            state.user = action.payload.user;
            state.isDemo = Boolean(action.payload.isDemo);
            state.isInitialized = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(initAuth.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.isDemo = action.payload.isDemo;
                state.isInitialized = true;
                state.error = null;
            })
            .addCase(initAuth.rejected, (state) => {
                state.user = null;
                state.isDemo = false;
                state.isInitialized = true;
            })
            .addCase(signInWithEmail.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.notice = null;
            })
            .addCase(signInWithEmail.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.isDemo = false;
                state.error = null;
            })
            .addCase(signInWithEmail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Sign in failed';
            })
            .addCase(signUpWithEmail.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.notice = null;
            })
            .addCase(signUpWithEmail.fulfilled, (state, action) => {
                state.loading = false;
                if (action.payload.needsEmailConfirmation) {
                    state.notice = action.payload.notice || null;
                    return;
                }
                state.user = action.payload.user;
                state.isDemo = false;
            })
            .addCase(signUpWithEmail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Sign up failed';
            })
            .addCase(enterDemoMode.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.isDemo = true;
                state.error = null;
                state.notice = null;
            })
            .addCase(updateAccountCredentials.fulfilled, (state, action) => {
                if (state.user && action.payload.email) {
                    state.user = {
                        ...state.user,
                        email: action.payload.email,
                    };
                }
            })
            .addCase(signOutUser.fulfilled, (state) => {
                state.user = null;
                state.isDemo = false;
                state.loading = false;
                state.error = null;
                state.notice = null;
            });
    },
});

export const { clearAuthFeedback, setAuthSession } = authSlice.actions;
export default authSlice.reducer;
