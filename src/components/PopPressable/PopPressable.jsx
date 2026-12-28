import { useState } from 'react';
import { Animated, Pressable, Platform } from 'react-native';
import { triggerLightHaptic } from '../../utils/haptics';

export const PopPressable = ({
    children,
    onPress,
    disabled = false,
    scaleTo = 1.035,
    haptic = false,
    style,
    containerStyle,
    accessibilityLabel,
    accessibilityRole,
}) => {
    const [scale] = useState(() => new Animated.Value(1));
    const useNativeDriver = Platform.OS !== 'web';

    const handlePressIn = () => {
        if (disabled) {
            return;
        }
        Animated.spring(scale, {
            toValue: scaleTo,
            speed: 36,
            bounciness: 6,
            useNativeDriver,
        }).start();
    };

    const handlePressOut = () => {
        Animated.spring(scale, {
            toValue: 1,
            speed: 32,
            bounciness: 4,
            useNativeDriver,
        }).start();
    };

    const handlePress = (event) => {
        if (disabled) {
            return;
        }
        if (haptic) {
            triggerLightHaptic();
        }
        if (onPress) {
            onPress(event);
        }
    };

    return (
        <Animated.View style={[containerStyle, { transform: [{ scale }] }]}>
            <Pressable
                onPress={handlePress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                disabled={disabled}
                style={style}
                accessibilityLabel={accessibilityLabel}
                accessibilityRole={accessibilityRole}
            >
                {children}
            </Pressable>
        </Animated.View>
    );
};
