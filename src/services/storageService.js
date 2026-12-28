import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

const DEMO_STORAGE_KEY = 'checkly_demo_state_v1';
const DEMO_MODE_KEY = 'checkly_demo_active_v1';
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

export const loadDemoFlag = async () => {
    try {
        const value = await AsyncStorage.getItem(DEMO_MODE_KEY);
        return value === 'true';
    } catch {
        return false;
    }
};

export const saveDemoFlag = async (isActive) => {
    try {
        if (isActive) {
            await AsyncStorage.setItem(DEMO_MODE_KEY, 'true');
        } else {
            await AsyncStorage.removeItem(DEMO_MODE_KEY);
        }
    } catch {
        return;
    }
};

export const loadDemoData = async () => {
    try {
        const raw = await AsyncStorage.getItem(DEMO_STORAGE_KEY);
        if (!raw) {
            return null;
        }
        return JSON.parse(raw);
    } catch {
        return null;
    }
};

export const saveDemoData = async (data) => {
    try {
        await AsyncStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(data));
    } catch {
        return;
    }
};

export const clearDemoData = async () => {
    try {
        await AsyncStorage.removeItem(DEMO_STORAGE_KEY);
        await AsyncStorage.removeItem(DEMO_MODE_KEY);
    } catch {
        return;
    }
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
