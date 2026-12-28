import { ActivityIndicator, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useSelector } from 'react-redux';
import { useTheme } from 'styled-components/native';
import { ChecklyLogo } from '../components/ChecklyLogo/ChecklyLogo';

export default function IndexScreen() {
    const theme = useTheme();
    const { user, isInitialized } = useSelector((state) => state.auth);

    if (!isInitialized) {
        return (
            <View
                style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: theme.colors.bg,
                    gap: 16,
                }}
            >
                <ChecklyLogo size={56} />
                <ActivityIndicator size="small" color={theme.colors.accent} />
            </View>
        );
    }

    if (user) {
        return <Redirect href="/(tabs)" />;
    }

    return <Redirect href="/(auth)/welcome" />;
}
