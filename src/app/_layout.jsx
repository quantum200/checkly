import { useEffect } from 'react';
import { Platform } from 'react-native';
import { Slot, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { ThemeProvider } from 'styled-components/native';
import { store } from '../store/store';
import { getThemeByMode } from '../styles/theme';
import { initAuth } from '../features/auth/authThunks';
import { setAuthSession } from '../features/auth/authSlice';
import { loadBudgetData } from '../features/budget/budgetThunks';
import { initTheme } from '../features/theme/themeSlice';
import { initLanguage } from '../features/language/languageSlice';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';
import { AppShell } from '../components/AppShell/AppShell';

const AppNavigator = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const segments = useSegments();
    const { user, isInitialized } = useSelector((state) => state.auth);
    const themeMode = useSelector((state) => state.theme.mode);
    const lang = useSelector((state) => state.language.code);
    const activeTheme = getThemeByMode(themeMode);
    const userId = user?.id || null;

    useEffect(() => {
        dispatch(initTheme());
        dispatch(initLanguage());
        dispatch(initAuth());

        if (Platform.OS === 'web' && typeof window !== 'undefined' && 'serviceWorker' in navigator) {
            const isLocalhost =
                window.location.hostname === 'localhost' ||
                window.location.hostname === '127.0.0.1';

            if (isLocalhost) {
                navigator.serviceWorker
                    .getRegistrations()
                    .then((regs) => Promise.all(regs.map((reg) => reg.unregister())))
                    .catch(() => {});
                if ('caches' in window) {
                    window.caches
                        .keys()
                        .then((keys) => Promise.all(keys.map((key) => window.caches.delete(key))))
                        .catch(() => {});
                }
            } else {
                navigator.serviceWorker.register('/sw.js').catch(() => {});
            }
        }
    }, [dispatch]);

    useEffect(() => {
        if (Platform.OS !== 'web' || typeof document === 'undefined') {
            return;
        }
        document.documentElement.lang = lang;
        document.documentElement.style.backgroundColor = activeTheme.colors.backdrop;
        document.body.style.backgroundColor = activeTheme.colors.backdrop;
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', activeTheme.colors.bg);
        }
    }, [activeTheme, lang]);

    useEffect(() => {
        if (!isSupabaseConfigured || !supabase) {
            return undefined;
        }
        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((event, session) => {
            if (session?.user) {
                dispatch(
                    setAuthSession({
                        user: { id: session.user.id, email: session.user.email },
                    }),
                );
            } else if (event === 'SIGNED_OUT') {
                dispatch(setAuthSession({ user: null }));
            }
        });

        return () => subscription.unsubscribe();
    }, [dispatch]);

    useEffect(() => {
        if (isInitialized && userId) {
            dispatch(loadBudgetData());
        }
    }, [dispatch, isInitialized, userId]);

    useEffect(() => {
        if (!isInitialized) {
            return;
        }
        const inAuthGroup = segments[0] === '(auth)';
        if (!userId && !inAuthGroup) {
            router.replace('/(auth)/welcome');
        } else if (userId && inAuthGroup) {
            router.replace('/(tabs)');
        }
    }, [userId, isInitialized, segments, router]);

    return (
        <ThemeProvider theme={activeTheme}>
            <SafeAreaView
                style={{ flex: 1, backgroundColor: activeTheme.colors.bg }}
                edges={['top']}
            >
                <StatusBar style={themeMode === 'dark' ? 'light' : 'dark'} />
                <AppShell>
                    <Slot />
                </AppShell>
            </SafeAreaView>
        </ThemeProvider>
    );
};

export default function RootLayout() {
    return (
        <Provider store={store}>
            <SafeAreaProvider>
                <AppNavigator />
            </SafeAreaProvider>
        </Provider>
    );
}
