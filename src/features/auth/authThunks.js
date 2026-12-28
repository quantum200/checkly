import { createAsyncThunk } from '@reduxjs/toolkit';
import { supabase, isSupabaseConfigured } from '../../services/supabaseClient';
import {
    loadDemoFlag,
    saveDemoFlag,
    clearDemoData,
} from '../../services/storageService';
import { translate } from '../../utils/i18n';

const getLang = (getState) => getState().language?.code || 'uk';

const formatAuthError = (error, fallbackKey, lang) => {
    const raw = error?.message || '';
    if (raw.includes('Invalid login credentials')) {
        return translate(lang, 'authErrors.invalidCredentials');
    }
    if (raw.includes('User already registered')) {
        return translate(lang, 'authErrors.alreadyRegistered');
    }
    if (raw.includes('Email not confirmed')) {
        return translate(lang, 'authErrors.emailNotConfirmed');
    }
    if (raw.includes('Password should be at least')) {
        return translate(lang, 'authErrors.passwordTooShort');
    }
    return raw || translate(lang, fallbackKey);
};

export const initAuth = createAsyncThunk(
    'auth/init',
    async (_, { getState, rejectWithValue }) => {
        const lang = getLang(getState);
        try {
            if (isSupabaseConfigured && supabase) {
                const { data, error } = await supabase.auth.getSession();
                if (!error && data?.session?.user) {
                    await saveDemoFlag(false);
                    return {
                        user: {
                            id: data.session.user.id,
                            email: data.session.user.email,
                        },
                        isDemo: false,
                    };
                }
            }

            const isDemo = await loadDemoFlag();
            if (isDemo) {
                return {
                    user: { id: 'demo-user', email: 'demo@checkly.app' },
                    isDemo: true,
                };
            }

            return { user: null, isDemo: false };
        } catch (error) {
            return rejectWithValue(formatAuthError(error, 'authErrors.restoreFailed', lang));
        }
    },
);

export const signInWithEmail = createAsyncThunk(
    'auth/signIn',
    async ({ email, password }, { getState, rejectWithValue }) => {
        const lang = getLang(getState);
        if (!isSupabaseConfigured || !supabase) {
            return rejectWithValue(translate(lang, 'authErrors.supabaseNotConfigured'));
        }
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email: email.trim().toLowerCase(),
                password,
            });
            if (error) {
                return rejectWithValue(formatAuthError(error, 'authErrors.signInFailed', lang));
            }
            await saveDemoFlag(false);
            return {
                user: {
                    id: data.user.id,
                    email: data.user.email,
                },
                isDemo: false,
            };
        } catch (error) {
            return rejectWithValue(formatAuthError(error, 'authErrors.signInNetwork', lang));
        }
    },
);

export const signUpWithEmail = createAsyncThunk(
    'auth/signUp',
    async ({ email, password, displayName }, { getState, rejectWithValue }) => {
        const lang = getLang(getState);
        if (!isSupabaseConfigured || !supabase) {
            return rejectWithValue(translate(lang, 'authErrors.supabaseNotConfigured'));
        }
        try {
            const { data, error } = await supabase.auth.signUp({
                email: email.trim().toLowerCase(),
                password,
                options: {
                    data: {
                        display_name: (displayName || '').trim(),
                        language: lang,
                    },
                },
            });
            if (error) {
                return rejectWithValue(formatAuthError(error, 'authErrors.signUpFailed', lang));
            }

            if (!data.session) {
                return {
                    user: null,
                    isDemo: false,
                    needsEmailConfirmation: true,
                    notice: translate(lang, 'welcome.confirmEmailNotice'),
                };
            }

            await saveDemoFlag(false);
            return {
                user: {
                    id: data.user.id,
                    email: data.user.email,
                },
                isDemo: false,
                needsEmailConfirmation: false,
            };
        } catch (error) {
            return rejectWithValue(formatAuthError(error, 'authErrors.signUpNetwork', lang));
        }
    },
);

export const enterDemoMode = createAsyncThunk('auth/enterDemo', async () => {
    await saveDemoFlag(true);
    return {
        user: { id: 'demo-user', email: 'demo@checkly.app' },
        isDemo: true,
    };
});

export const updateAccountCredentials = createAsyncThunk(
    'auth/updateAccountCredentials',
    async ({ email, currentPassword, newPassword }, { getState, rejectWithValue }) => {
        const { user, isDemo } = getState().auth;
        const lang = getLang(getState);
        const normalizedEmail = (email || '').trim().toLowerCase();
        const currentEmail = (user?.email || '').trim().toLowerCase();
        const wantsEmailChange = Boolean(normalizedEmail && normalizedEmail !== currentEmail);
        const wantsPasswordChange = Boolean(newPassword);

        if (wantsEmailChange && !normalizedEmail.includes('@')) {
            return rejectWithValue(translate(lang, 'profile.invalidEmail'));
        }

        if (isDemo) {
            return {
                email: wantsEmailChange ? normalizedEmail : currentEmail,
                emailConfirmationSent: false,
            };
        }

        if (!isSupabaseConfigured || !supabase || !user) {
            return rejectWithValue(translate(lang, 'authErrors.supabaseNotConfigured'));
        }

        if (wantsPasswordChange) {
            if (!currentPassword) {
                return rejectWithValue(translate(lang, 'profile.currentPasswordRequired'));
            }
            if (newPassword.length < 6) {
                return rejectWithValue(translate(lang, 'profile.newPasswordTooShort'));
            }
            if (newPassword === currentPassword) {
                return rejectWithValue(translate(lang, 'profile.samePasswordError'));
            }
        }

        try {
            if (wantsPasswordChange) {
                const { error: verifyError } = await supabase.auth.signInWithPassword({
                    email: currentEmail,
                    password: currentPassword,
                });
                if (verifyError) {
                    return rejectWithValue(translate(lang, 'profile.wrongCurrentPassword'));
                }
            }

            const updatePayload = {};
            if (wantsEmailChange) {
                updatePayload.email = normalizedEmail;
            }
            if (wantsPasswordChange) {
                updatePayload.password = newPassword;
            }

            if (Object.keys(updatePayload).length === 0) {
                return { email: currentEmail, emailConfirmationSent: false };
            }

            const { data, error } = await supabase.auth.updateUser(updatePayload);
            if (error) {
                return rejectWithValue(
                    formatAuthError(error, 'profile.updateAccountFailed', lang),
                );
            }

            const updatedEmail = data?.user?.email || currentEmail;
            const pendingNewEmail = data?.user?.new_email || null;
            const emailConfirmationSent = Boolean(
                wantsEmailChange && pendingNewEmail && pendingNewEmail !== updatedEmail,
            );

            return {
                email: updatedEmail,
                emailConfirmationSent,
            };
        } catch (error) {
            return rejectWithValue(
                formatAuthError(error, 'profile.updateAccountFailed', lang),
            );
        }
    },
);

export const signOutUser = createAsyncThunk('auth/signOut', async (_, { getState }) => {
    const { isDemo } = getState().auth;
    if (isDemo) {
        await clearDemoData();
        return true;
    }
    if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut().catch(() => {});
    }
    await saveDemoFlag(false);
    return true;
});
