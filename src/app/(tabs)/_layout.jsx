import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { useTranslation } from '../../hooks/useTranslation';

export default function TabsLayout() {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarLabelPosition: 'below-icon',
                tabBarActiveTintColor: theme.colors.accent,
                tabBarInactiveTintColor: theme.colors.textMuted,
                tabBarStyle: {
                    backgroundColor: theme.colors.tabBarBg,
                    borderTopColor: theme.colors.divider,
                    borderTopWidth: 1,
                    height: 64,
                    paddingBottom: 6,
                    paddingTop: 4,
                },
                tabBarIconStyle: {
                    height: 24,
                    marginBottom: 2,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    lineHeight: 14,
                    fontWeight: '600',
                    fontFamily: theme.fontFamily,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: t('tabs.home'),
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="home" size={size - 3} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="spending"
                options={{
                    title: t('tabs.spending'),
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="list" size={size - 3} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="subscriptions"
                options={{
                    title: t('tabs.subscriptions'),
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="repeat" size={size - 3} color={color} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: t('tabs.profile'),
                    tabBarIcon: ({ color, size }) => (
                        <Feather name="sliders" size={size - 3} color={color} />
                    ),
                }}
            />
        </Tabs>
    );
}
