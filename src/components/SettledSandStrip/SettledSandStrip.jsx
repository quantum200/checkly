import { useState, useEffect } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { useTheme } from 'styled-components/native';
import { StripLayer } from './SettledSandStrip.styles';

const SETTLED_GROUPS = Array.from({ length: 3 }, (_, g) => ({
    id: `sg-${g}`,
    duration: 2400 + g * 650,
    grains: Array.from({ length: 4 }, (_, j) => {
        const i = g * 4 + j;
        const n1 = ((i * 43 + 7) % 97) / 97;
        const n2 = ((i * 61 + 13) % 89) / 89;
        return {
            id: `settled-${i}`,
            xRatio: 0.04 + (i / 12) * 0.88 + n1 * 0.04,
            bottomOffset: 2 + n2 * 10,
            size: 1.4 + (i % 3) * 0.55,
            minOpacity: 0.16 + n1 * 0.12,
            maxOpacity: 0.52 + n2 * 0.28,
            tone: i % 2 === 0 ? 'accent' : i % 3 === 0 ? 'accentLight' : 'muted',
        };
    }),
}));

const SettledGroup = ({ group, width, colors }) => {
    const [phase] = useState(() => new Animated.Value(0));
    const useNativeDriver = Platform.OS !== 'web';

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.timing(phase, {
                    toValue: 1,
                    duration: group.duration,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver,
                }),
                Animated.timing(phase, {
                    toValue: 0,
                    duration: group.duration,
                    easing: Easing.inOut(Easing.sin),
                    useNativeDriver,
                }),
            ]),
        );
        loop.start();
        return () => loop.stop();
    }, [phase, group.duration, useNativeDriver]);

    return (
        <>
            {group.grains.map((grain) => {
                const translateY = phase.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -2.2],
                });
                const opacity = phase.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [grain.minOpacity, grain.maxOpacity, grain.minOpacity],
                });

                return (
                    <Animated.View
                        key={grain.id}
                        style={{
                            position: 'absolute',
                            left: Math.round(width * grain.xRatio),
                            bottom: grain.bottomOffset,
                            width: grain.size,
                            height: grain.size,
                            borderRadius: grain.size / 2,
                            backgroundColor: colors[grain.tone],
                            opacity,
                            transform: [{ translateY }],
                        }}
                    />
                );
            })}
        </>
    );
};

export const SettledSandStrip = ({ fillPercent = 100 }) => {
    const theme = useTheme();
    const [width, setWidth] = useState(280);

    const handleLayout = (event) => {
        const nextWidth = Math.round(event.nativeEvent.layout.width);
        if (nextWidth > 0 && Math.abs(nextWidth - width) > 4) {
            setWidth(nextWidth);
        }
    };

    const isDark = theme.mode === 'dark';
    const colors = {
        accent: theme.colors.accent,
        accentLight: theme.colors.accentSecondary,
        muted: isDark ? '#8E8EB6' : '#8A87C8',
    };

    const activeSpan = Math.max(
        60,
        Math.round(width * Math.min(1, Math.max(0.32, fillPercent / 100))),
    );

    return (
        <StripLayer pointerEvents="none" onLayout={handleLayout}>
            {SETTLED_GROUPS.map((group) => (
                <SettledGroup
                    key={group.id}
                    group={group}
                    width={activeSpan}
                    colors={colors}
                />
            ))}
        </StripLayer>
    );
};
