import { useState, useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { useTheme } from 'styled-components/native';
import { BurstLayer } from './SandBurst.styles';

const buildParticles = (mode) => {
    if (mode === 'scatter') {
        return Array.from({ length: 12 }, (_, i) => {
            const n1 = ((i * 37 + 11) % 97) / 97;
            const n2 = ((i * 53 + 5) % 89) / 89;
            const driftRight = i >= 9;
            return {
                id: `sc-${i}`,
                startX: driftRight ? 6 + n1 * 8 : -2 + n1 * 12,
                startY: (n2 - 0.5) * 14,
                endX: driftRight ? 10 + n1 * 10 : -(16 + n1 * 26),
                endY: (n2 - 0.5) * 32 - 2,
                size: 1.8 + (i % 3) * 0.7,
                tone: i % 3 === 0 ? 'accent' : i % 2 === 0 ? 'grayDark' : 'gray',
            };
        });
    }

    if (mode === 'gather') {
        return Array.from({ length: 12 }, (_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const radius = 20 + (i % 3) * 6;
            const rawX = Math.cos(angle) * radius;
            return {
                id: `gt-${i}`,
                startX: rawX > 14 ? 14 : rawX - 4,
                startY: Math.sin(angle) * (radius * 0.78),
                endX: Math.cos(angle) * 3,
                endY: Math.sin(angle) * 2,
                size: 1.8 + (i % 3) * 0.65,
                tone: i % 2 === 0 ? 'accent' : 'grayDark',
            };
        });
    }

    if (mode === 'radial') {
        return Array.from({ length: 18 }, (_, i) => {
            const angle = (i / 18) * Math.PI * 2 + (i % 2) * 0.08;
            const rx = 56 + (i % 3) * 22;
            const ry = 22 + (i % 3) * 9;
            return {
                id: `rd-${i}`,
                startX: Math.cos(angle) * 20,
                startY: Math.sin(angle) * 8,
                endX: Math.cos(angle) * rx,
                endY: Math.sin(angle) * ry,
                size: 2.0 + (i % 3) * 0.65,
                tone: i % 2 === 0 ? 'accent' : i % 3 === 0 ? 'accentLight' : 'gray',
            };
        });
    }

    if (mode === 'themeDark' || mode === 'themeLight') {
        return Array.from({ length: 10 }, (_, i) => {
            const angle = (i / 10) * Math.PI * 2 - Math.PI / 5;
            const rx = 24 + (i % 3) * 10;
            const ry = 16 + (i % 3) * 6;
            return {
                id: `th-${i}`,
                startX: Math.cos(angle) * 8,
                startY: Math.sin(angle) * 5,
                endX: Math.cos(angle) * rx,
                endY: Math.sin(angle) * ry,
                size: 1.7 + (i % 3) * 0.65,
                tone: mode === 'themeLight' ? 'warm' : 'star',
            };
        });
    }

    return Array.from({ length: 8 }, (_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const rx = 22 + (i % 2) * 10;
        const ry = 13 + (i % 3) * 4;
        return {
            id: `rp-${i}`,
            startX: Math.cos(angle) * 6,
            startY: Math.sin(angle) * 4,
            endX: Math.cos(angle) * rx,
            endY: Math.sin(angle) * ry,
            size: 1.7 + (i % 2) * 0.6,
            tone: i % 2 === 0 ? 'accent' : 'gray',
        };
    });
};

const PARTICLES_BY_MODE = {
    scatter: buildParticles('scatter'),
    gather: buildParticles('gather'),
    radial: buildParticles('radial'),
    themeDark: buildParticles('themeDark'),
    themeLight: buildParticles('themeLight'),
    ripple: buildParticles('ripple'),
};

export const SandBurst = ({ triggerKey = 0, mode = 'scatter', duration = 420 }) => {
    const theme = useTheme();
    const [progress] = useState(() => new Animated.Value(0));
    const lastTriggerRef = useRef(0);
    const useNativeDriver = Platform.OS !== 'web';

    useEffect(() => {
        if (!triggerKey || triggerKey === lastTriggerRef.current) {
            return undefined;
        }
        lastTriggerRef.current = triggerKey;

        progress.setValue(0);
        const anim = Animated.timing(progress, {
            toValue: 1,
            duration,
            easing: mode === 'gather' ? Easing.inOut(Easing.cubic) : Easing.out(Easing.cubic),
            useNativeDriver,
        });
        anim.start();

        return () => anim.stop();
    }, [triggerKey, mode, duration, progress, useNativeDriver]);

    const isDark = theme.mode === 'dark';
    const colors = {
        accent: theme.colors.accent,
        accentLight: theme.colors.accentSecondary,
        grayDark: isDark ? '#B2B2C0' : '#858594',
        gray: isDark ? '#7E7E8C' : '#A2A2B0',
        warm: isDark ? '#F0B663' : '#D98E32',
        star: isDark ? '#E4E2FF' : '#7A72E0',
    };

    const particles = PARTICLES_BY_MODE[mode] || PARTICLES_BY_MODE.scatter;
    const isGather = mode === 'gather';

    return (
        <BurstLayer pointerEvents="none">
            {particles.map((particle) => {
                const translateX = progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [particle.startX, particle.endX],
                });

                const translateY = progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [particle.startY, particle.endY],
                });

                const opacity = progress.interpolate({
                    inputRange: isGather ? [0, 0.22, 0.78, 1] : [0, 0.14, 0.65, 1],
                    outputRange: isGather ? [0, 0.85, 0.65, 0] : [0, 0.9, 0.45, 0],
                });

                const scale = progress.interpolate({
                    inputRange: [0, 0.2, 1],
                    outputRange: isGather ? [0.6, 1.15, 0.35] : [0.4, 1.15, 0.45],
                });

                return (
                    <Animated.View
                        key={particle.id}
                        style={{
                            position: 'absolute',
                            width: particle.size,
                            height: particle.size,
                            borderRadius: particle.size / 2,
                            backgroundColor: colors[particle.tone],
                            opacity,
                            transform: [{ translateX }, { translateY }, { scale }],
                        }}
                    />
                );
            })}
        </BurstLayer>
    );
};
