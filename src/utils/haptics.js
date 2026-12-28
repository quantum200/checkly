import { Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export const triggerSelectionHaptic = () => {
    if (Platform.OS === 'web') {
        return;
    }
    Haptics.selectionAsync().catch(() => {});
};

export const triggerLightHaptic = () => {
    if (Platform.OS === 'web') {
        return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
};

export const triggerSuccessHaptic = () => {
    if (Platform.OS === 'web') {
        return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
};
