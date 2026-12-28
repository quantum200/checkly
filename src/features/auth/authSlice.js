import { createSlice } from '@reduxjs/toolkit';
import {
    initAuth,
    signInWithEmail,
    signUpWithEmail,
    updateAccountCredentials,
    signOutUser,
} from './authThunks';

const initialState = {
    user: null,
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
            const nextUser = action.payload?.user || null;
            const isSameUser =
                (!state.user && !nextUser) ||
                (Boolean(state.user && nextUser) &&
                    state.user.id === nextUser.id &&
                    state.user.email === nextUser.email);

            if (!isSameUser) {
                state.user = nextUser;
            }
            state.isInitialized = true;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(initAuth.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.isInitialized = true;
                state.error = null;
            })
            .addCase(initAuth.rejected, (state) => {
                state.user = null;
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
            })
            .addCase(signUpWithEmail.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Sign up failed';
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
                state.loading = false;
                state.error = null;
                state.notice = null;
            });
    },
});

export const { clearAuthFeedback, setAuthSession } = authSlice.actions;
export default authSlice.reducer;
