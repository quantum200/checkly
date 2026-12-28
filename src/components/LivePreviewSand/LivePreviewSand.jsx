import { useState, useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { useTheme } from 'styled-components/native';
import { SandLayer } from './LivePreviewSand.styles';

const IDLE_GROUPS = Array.from({ length: 4 }, (_, g) => ({
    id: `idle-g-${g}`,
    duration: 3600 + g * 750,
    grains: Array.from({ length: 6 }, (_, j) => {
        const i = g * 6 + j;
        const n1 = ((i * 41 + 9) % 97) / 97;
        const n2 = ((i * 59 + 17) % 89) / 89;
        const n3 = ((i * 31 + 13) % 83) / 83;
        return {
            id: `ig-${i}`,
            xRatio: 0.05 + n1 * 0.9,
            yRatio: 0.16 + n2 * 0.68,
            size: 1.2 + n3 * 0.9,
            driftX: (n2 - 0.5) * 6,
            driftY: (n3 - 0.5) * 5,
            opacity: 0.18 + n1 * 0.24,
            tone: i % 3 === 0 ? 'accent' : i % 2 === 0 ? 'grayDark' : 'gray',
        };
    }),
}));

const WAVE_GRAINS = Array.from({ length: 16 }, (_, i) => {
    const n1 = ((i * 37 + 7) % 97) / 97;
    const n2 = ((i * 53 + 19) % 89) / 89;
    return {
        id: `wg-${i}`,
        yRatio: 0.14 + n1 * 0.72,
        startRatio: -0.05 + (i % 5) * 0.08,
        endRatio: 0.72 + n2 * 0.34,
        driftY: (n2 - 0.5) * 8,
        size: 1.5 + (i % 3) * 0.6,
        stretch: i % 3 === 0 ? 1.6 : 1,
        tone: i % 2 === 0 ? 'accent' : 'accentLight',
    };
});

const IdleGroup = ({ group, width, height, colors }) => {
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
                const translateX = phase.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-grain.driftX, grain.driftX],
                });
                const translateY = phase.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-grain.driftY, grain.driftY],
                });
                const opacity = phase.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [grain.opacity * 0.55, grain.opacity, grain.opacity * 0.6],
                });

                return (
                    <Animated.View
                        key={grain.id}
                        style={{
                            position: 'absolute',
                            left: Math.round(width * grain.xRatio),
                            top: Math.round(height * grain.yRatio),
                            width: grain.size,
                            height: grain.size,
                            borderRadius: grain.size / 2,
                            backgroundColor: colors[grain.tone],
                            opacity,
                            transform: [{ translateX }, { translateY }],
                        }}
                    />
                );
            })}
        </>
    );
};

export const LivePreviewSand = ({ signal, showIdle = true }) => {
    const theme = useTheme();
    const [box, setBox] = useState({ width: 300, height: 42 });
    const [waveProgress] = useState(() => new Animated.Value(0));
    const prevSignalRef = useRef(signal);
    const useNativeDriver = Platform.OS !== 'web';

    useEffect(() => {
        if (prevSignalRef.current === signal) {
            return undefined;
        }
        prevSignalRef.current = signal;

        waveProgress.setValue(0);
        const anim = Animated.timing(waveProgress, {
            toValue: 1,
            duration: 560,
            easing: Easing.out(Easing.cubic),
            useNativeDriver,
        });
        anim.start();

        return () => anim.stop();
    }, [signal, waveProgress, useNativeDriver]);

    const handleLayout = (event) => {
        const nextW = Math.round(event.nativeEvent.layout.width);
        const nextH = Math.round(event.nativeEvent.layout.height);
        if (nextW > 0 && nextH > 0 && (Math.abs(nextW - box.width) > 3 || Math.abs(nextH - box.height) > 2)) {
            setBox({ width: nextW, height: nextH });
        }
    };

    const isDark = theme.mode === 'dark';
    const colors = {
        accent: theme.colors.accent,
        accentLight: theme.colors.accentSecondary,
        grayDark: isDark ? '#9B9BD2' : '#7D7AC6',
        gray: isDark ? '#7070A6' : '#A2A0D8',
    };

    return (
        <SandLayer pointerEvents="none" onLayout={handleLayout}>
            {showIdle &&
                IDLE_GROUPS.map((group) => (
                    <IdleGroup
                        key={group.id}
                        group={group}
                        width={box.width}
                        height={box.height}
                        colors={colors}
                    />
                ))}

            {WAVE_GRAINS.map((grain) => {
                const translateX = waveProgress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [
                        Math.round(box.width * grain.startRatio),
                        Math.round(box.width * grain.endRatio),
                    ],
                });
                const translateY = waveProgress.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [0, grain.driftY, grain.driftY * 0.3],
                });
                const opacity = waveProgress.interpolate({
                    inputRange: [0, 0.16, 0.72, 1],
                    outputRange: [0, 0.78, 0.45, 0],
                });

                return (
                    <Animated.View
                        key={grain.id}
                        style={{
                            position: 'absolute',
                            left: 0,
                            top: Math.round(box.height * grain.yRatio),
                            width: Math.round(grain.size * grain.stretch * 10) / 10,
                            height: grain.size,
                            borderRadius: grain.size / 2,
                            backgroundColor: colors[grain.tone],
                            opacity,
                            transform: [{ translateX }, { translateY }],
                        }}
                    />
                );
            })}
        </SandLayer>
    );
};
