import { useState, useEffect } from 'react';
import { Animated, Platform } from 'react-native';
import { useTheme } from 'styled-components/native';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { SandBurst } from '../SandBurst/SandBurst';
import { SwitchHitArea } from './CustomSwitch.styles';

const TRACK_WIDTH = 44;
const TRACK_HEIGHT = 26;
const THUMB_SIZE = 22;
const PADDING = 2;
const TRAVEL = TRACK_WIDTH - THUMB_SIZE - PADDING * 2;

export const CustomSwitch = ({
    value,
    onValueChange,
    accessibilityLabel,
    enableSandBurst = false,
}) => {
    const theme = useTheme();
    const [anim] = useState(() => new Animated.Value(value ? 1 : 0));
    const [burst, setBurst] = useState({ key: 0, mode: 'scatter' });

    useEffect(() => {
        Animated.timing(anim, {
            toValue: value ? 1 : 0,
            duration: 180,
            useNativeDriver: false,
        }).start();
    }, [value, anim]);

    const translateX = anim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, TRAVEL],
    });

    const trackBg = anim.interpolate({
        inputRange: [0, 1],
        outputRange: [theme.colors.switchTrackOff, theme.colors.accent],
    });

    const thumbShadowStyle =
        Platform.OS === 'web'
            ? { boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.22)' }
            : {
                  shadowColor: '#000000',
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.22,
                  shadowRadius: 2,
                  elevation: 2,
              };

    const handlePress = () => {
        const nextValue = !value;
        triggerSelectionHaptic();
        if (enableSandBurst) {
            setBurst((prev) => ({
                key: prev.key + 1,
                mode: nextValue ? 'gather' : 'scatter',
            }));
        }
        if (onValueChange) {
            onValueChange(nextValue);
        }
    };

    return (
        <SwitchHitArea
            onPress={handlePress}
            accessibilityRole="switch"
            accessibilityState={{ checked: Boolean(value) }}
            accessibilityLabel={accessibilityLabel}
        >
            <Animated.View
                style={{
                    width: TRACK_WIDTH,
                    height: TRACK_HEIGHT,
                    borderRadius: TRACK_HEIGHT / 2,
                    padding: PADDING,
                    justifyContent: 'center',
                    backgroundColor: trackBg,
                }}
            >
                <Animated.View
                    style={[
                        {
                            width: THUMB_SIZE,
                            height: THUMB_SIZE,
                            borderRadius: THUMB_SIZE / 2,
                            backgroundColor: '#FFFFFF',
                            transform: [{ translateX }],
                        },
                        thumbShadowStyle,
                    ]}
                />
            </Animated.View>

            {enableSandBurst && (
                <SandBurst triggerKey={burst.key} mode={burst.mode} duration={360} />
            )}
        </SwitchHitArea>
    );
};
