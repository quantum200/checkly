import { useState, useEffect, useRef } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from 'styled-components/native';
import { RingWrap, RingLayer } from './OrbitalSandRing.styles';

const buildRingGrains = (count, baseRadius, spread, seedOffset) => {
    const grains = [];
    for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2;
        const n1 = (((i + seedOffset) * 37 + 13) % 97) / 97;
        const n2 = (((i + seedOffset) * 53 + 7) % 89) / 89;
        const n3 = (((i + seedOffset) * 29 + 19) % 83) / 83;
        const radialOffset = (n1 - 0.5) * spread;
        const angleJitter = (n2 - 0.5) * 0.14;
        const r = baseRadius + radialOffset;
        const finalAngle = angle + angleJitter;
        const isLeading = i === 0;
        const isAccent = isLeading || i % 7 === 0;
        const radius = isLeading ? 1.75 : 0.75 + n3 * 0.75;
        const opacity = isLeading ? 0.85 : 0.24 + n2 * 0.44;

        grains.push({
            id: `orb-${seedOffset}-${i}`,
            x: Math.cos(finalAngle) * r,
            y: Math.sin(finalAngle) * r,
            r: Math.round(radius * 100) / 100,
            opacity: Math.round(opacity * 100) / 100,
            tone: isAccent ? 'accent' : i % 3 === 0 ? 'grayDark' : i % 2 === 0 ? 'gray' : 'grayLight',
        });
    }
    return grains;
};

const OUTER_GRAINS = buildRingGrains(34, 29, 4.6, 3);
const INNER_GRAINS = buildRingGrains(18, 18.5, 3.2, 41);

export const OrbitalSandRing = ({ size = 76, activeCount = 0 }) => {
    const theme = useTheme();
    const [outerSpin] = useState(() => new Animated.Value(0));
    const [innerSpin] = useState(() => new Animated.Value(0));
    const [pulseScale] = useState(() => new Animated.Value(1));
    const prevCountRef = useRef(activeCount);

    const hasActive = activeCount > 0;
    const useNativeDriver = Platform.OS !== 'web';

    useEffect(() => {
        outerSpin.setValue(0);
        innerSpin.setValue(0);

        const outerDuration = hasActive ? 26000 : 52000;
        const innerDuration = hasActive ? 38000 : 68000;

        const outerLoop = Animated.loop(
            Animated.timing(outerSpin, {
                toValue: 1,
                duration: outerDuration,
                easing: Easing.linear,
                useNativeDriver,
            }),
        );

        const innerLoop = Animated.loop(
            Animated.timing(innerSpin, {
                toValue: 1,
                duration: innerDuration,
                easing: Easing.linear,
                useNativeDriver,
            }),
        );

        outerLoop.start();
        innerLoop.start();

        return () => {
            outerLoop.stop();
            innerLoop.stop();
        };
    }, [outerSpin, innerSpin, hasActive, useNativeDriver]);

    useEffect(() => {
        if (prevCountRef.current === activeCount) {
            return undefined;
        }
        prevCountRef.current = activeCount;

        const seq = Animated.sequence([
            Animated.spring(pulseScale, {
                toValue: 1.1,
                tension: 220,
                friction: 14,
                useNativeDriver,
            }),
            Animated.spring(pulseScale, {
                toValue: 1,
                tension: 180,
                friction: 16,
                useNativeDriver,
            }),
        ]);

        seq.start();
        return () => seq.stop();
    }, [activeCount, pulseScale, useNativeDriver]);

    const outerRotate = outerSpin.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    const innerRotate = innerSpin.interpolate({
        inputRange: [0, 1],
        outputRange: ['360deg', '0deg'],
    });

    const isDark = theme.mode === 'dark';
    const colors = {
        grayDark: isDark ? '#B2B2C0' : '#7E7E8F',
        gray: isDark ? '#888896' : '#9E9EAD',
        grayLight: isDark ? '#646472' : '#BEBECA',
        accent: isDark ? '#918AF0' : '#5B5BD6',
    };

    const center = size / 2;
    const scaleFactor = size / 76;
    const ringOpacity = hasActive ? 1 : 0.45;

    return (
        <RingWrap $size={size} pointerEvents="none">
            <Animated.View
                style={{
                    width: size,
                    height: size,
                    opacity: ringOpacity,
                    transform: [{ scale: pulseScale }],
                }}
            >
                <RingLayer>
                    <Animated.View
                        style={{
                            width: size,
                            height: size,
                            transform: [{ rotate: outerRotate }],
                        }}
                    >
                        <Svg width={size} height={size}>
                            {OUTER_GRAINS.map((grain) => (
                                <Circle
                                    key={grain.id}
                                    cx={center + grain.x * scaleFactor}
                                    cy={center + grain.y * scaleFactor}
                                    r={grain.r * scaleFactor}
                                    fill={colors[grain.tone]}
                                    fillOpacity={grain.opacity}
                                />
                            ))}
                        </Svg>
                    </Animated.View>
                </RingLayer>

                <RingLayer>
                    <Animated.View
                        style={{
                            width: size,
                            height: size,
                            transform: [{ rotate: innerRotate }],
                        }}
                    >
                        <Svg width={size} height={size}>
                            {INNER_GRAINS.map((grain) => (
                                <Circle
                                    key={grain.id}
                                    cx={center + grain.x * scaleFactor}
                                    cy={center + grain.y * scaleFactor}
                                    r={grain.r * scaleFactor}
                                    fill={colors[grain.tone]}
                                    fillOpacity={grain.opacity * 0.78}
                                />
                            ))}
                        </Svg>
                    </Animated.View>
                </RingLayer>
            </Animated.View>
        </RingWrap>
    );
};
