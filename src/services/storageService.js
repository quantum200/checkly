import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const THEME_MODE_KEY = 'checkly_theme_mode_v1';
const LANGUAGE_KEY = 'checkly_language_v1';

const isWeb = Platform.OS === 'web';

export const authStorageAdapter = {
    getItem: async (key) => {
        if (isWeb) {
            if (typeof window === 'undefined' || !window.localStorage) {
                return null;
            }
            return window.localStorage.getItem(key);
        }
        try {
            return await SecureStore.getItemAsync(key);
        } catch {
            return await AsyncStorage.getItem(key);
        }
    },
    setItem: async (key, value) => {
        if (isWeb) {
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.setItem(key, value);
            }
            return;
        }
        try {
            await SecureStore.setItemAsync(key, value);
        } catch {
            await AsyncStorage.setItem(key, value);
        }
    },
    removeItem: async (key) => {
        if (isWeb) {
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.removeItem(key);
            }
            return;
        }
        try {
            await SecureStore.deleteItemAsync(key);
        } catch {
            await AsyncStorage.removeItem(key);
        }
    },
};

export const loadThemeMode = async () => {
    try {
        const value = await AsyncStorage.getItem(THEME_MODE_KEY);
        return value === 'dark' ? 'dark' : 'light';
    } catch {
        return 'light';
    }
};

export const saveThemeMode = async (mode) => {
    try {
        await AsyncStorage.setItem(THEME_MODE_KEY, mode === 'dark' ? 'dark' : 'light');
    } catch {
        return;
    }
};

export const loadLanguage = async () => {
    try {
        const value = await AsyncStorage.getItem(LANGUAGE_KEY);
        return value === 'en' ? 'en' : 'uk';
    } catch {
        return 'uk';
    }
};

export const saveLanguage = async (lang) => {
    try {
        await AsyncStorage.setItem(LANGUAGE_KEY, lang === 'en' ? 'en' : 'uk');
    } catch {
        return;
    }
};
