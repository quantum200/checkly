import { useState, useEffect, useRef } from 'react';
import { Animated, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { SandBurst } from '../SandBurst/SandBurst';
import { Track, OptionBtn, OptionText } from './SegmentedPillSwitch.styles';

export const SegmentedPillSwitch = ({
    options,
    value,
    onChange,
    burstStyle = 'ripple',
    fullWidth = false,
    variant = 'accent',
}) => {
    const theme = useTheme();
    const [layouts, setLayouts] = useState({});
    const [burstState, setBurstState] = useState({ key: 0, value: null, mode: 'ripple' });
    const [slideX] = useState(() => new Animated.Value(0));
    const [pillWidth] = useState(() => new Animated.Value(0));
    const hasMeasuredRef = useRef(false);

    const activeLayout = layouts[value];
    const isSurfaceVariant = variant === 'surface';

    useEffect(() => {
        if (!activeLayout) {
            return;
        }

        if (!hasMeasuredRef.current) {
            hasMeasuredRef.current = true;
            slideX.setValue(activeLayout.x);
            pillWidth.setValue(activeLayout.width);
            return;
        }

        Animated.parallel([
            Animated.spring(slideX, {
                toValue: activeLayout.x,
                tension: 250,
                friction: 24,
                useNativeDriver: false,
            }),
            Animated.spring(pillWidth, {
                toValue: activeLayout.width,
                tension: 250,
                friction: 24,
                useNativeDriver: false,
            }),
        ]).start();
    }, [activeLayout, slideX, pillWidth]);

    const handleOptionLayout = (optionValue, event) => {
        const { x, width } = event.nativeEvent.layout;
        const roundedX = Math.round(x * 10) / 10;
        const roundedW = Math.round(width * 10) / 10;

        setLayouts((prev) => {
            const current = prev[optionValue];
            if (
                current &&
                Math.abs(current.x - roundedX) < 0.5 &&
                Math.abs(current.width - roundedW) < 0.5
            ) {
                return prev;
            }
            return {
                ...prev,
                [optionValue]: { x: roundedX, width: roundedW },
            };
        });
    };

    const handlePress = (optionValue) => {
        if (optionValue === value) {
            return;
        }
        triggerSelectionHaptic();
        if (burstStyle !== 'none') {
            const nextMode =
                burstStyle === 'theme'
                    ? optionValue === 'dark'
                        ? 'themeDark'
                        : 'themeLight'
                    : 'ripple';
            setBurstState((prev) => ({
                key: prev.key + 1,
                value: optionValue,
                mode: nextMode,
            }));
        }
        if (onChange) {
            onChange(optionValue);
        }
    };

    const pillShadow =
        isSurfaceVariant && theme.mode === 'light'
            ? Platform.OS === 'web'
                ? { boxShadow: '0px 1px 3px rgba(13, 13, 13, 0.08)' }
                : {
                      shadowColor: '#000000',
                      shadowOffset: { width: 0, height: 1 },
                      shadowOpacity: 0.08,
                      shadowRadius: 2,
                      elevation: 1,
                  }
            : null;

    return (
        <Track $fullWidth={fullWidth}>
            {activeLayout && (
                <Animated.View
                    pointerEvents="none"
                    style={[
                        {
                            position: 'absolute',
                            top: 3,
                            bottom: 3,
                            left: 0,
                            borderRadius: theme.radii.pill,
                            backgroundColor: isSurfaceVariant
                                ? theme.colors.surfaceElevated
                                : theme.colors.accent,
                            width: pillWidth,
                            transform: [{ translateX: slideX }],
                        },
                        pillShadow,
                    ]}
                />
            )}

            {options.map((option) => {
                const isActive = option.value === value;
                const isBurstTarget =
                    burstStyle !== 'none' &&
                    burstState.value === option.value &&
                    burstState.key > 0;
                const activeIconColor = isSurfaceVariant
                    ? theme.colors.text
                    : theme.colors.accentText;
                return (
                    <OptionBtn
                        key={option.value}
                        $fullWidth={fullWidth}
                        onLayout={(event) => handleOptionLayout(option.value, event)}
                        onPress={() => handlePress(option.value)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: isActive }}
                    >
                        {option.icon && (
                            <Feather
                                name={option.icon}
                                size={13}
                                color={isActive ? activeIconColor : theme.colors.textSecondary}
                            />
                        )}
                        <OptionText
                            $active={isActive}
                            $fullWidth={fullWidth}
                            $variant={variant}
                        >
                            {option.label}
                        </OptionText>
                        {isBurstTarget && (
                            <SandBurst
                                triggerKey={burstState.key}
                                mode={burstState.mode}
                                duration={460}
                            />
                        )}
                    </OptionBtn>
                );
            })}
        </Track>
    );
};
