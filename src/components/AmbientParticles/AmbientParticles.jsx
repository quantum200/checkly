import { useState, useEffect } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { useTheme } from 'styled-components/native';
import { ParticlesLayer } from './AmbientParticles.styles';

const BATCH_COUNT = 10;
const GRAINS_PER_BATCH = 10;

const buildGrainBatches = () => {
    const batches = [];

    for (let b = 0; b < BATCH_COUNT; b += 1) {
        const duration = 3900 + b * 390;
        const phase = (b / BATCH_COUNT + ((b * 17) % 13) * 0.008) % 1;
        const grains = [];

        for (let j = 0; j < GRAINS_PER_BATCH; j += 1) {
            const i = b * GRAINS_PER_BATCH + j;
            const n1 = ((i * 37 + 11) % 97) / 97;
            const n2 = ((i * 53 + 23) % 89) / 89;
            const n3 = ((i * 71 + 7) % 83) / 83;
            const n4 = ((i * 29 + 17) % 79) / 79;

            let y;
            let size;
            let opacity;
            let driftY;

            if (j < 6) {
                y = 14 + n1 * 26;
                size = 1.1 + n2 * 0.9;
                opacity = 0.34 + n4 * 0.34;
                driftY = (n2 - 0.35) * 9;
            } else if (j < 8) {
                y = 3 + n1 * 13;
                size = 1.0 + n2 * 0.65;
                opacity = 0.22 + n4 * 0.26;
                driftY = 4 + n2 * 5;
            } else {
                y = 38 + n1 * 14;
                size = 1.0 + n2 * 0.7;
                opacity = 0.24 + n4 * 0.26;
                driftY = -(2 + n2 * 4.5);
            }

            const fadeInStart = Math.round((0.02 + n3 * 0.08) * 100) / 100;
            const fadeOutEnd = Math.round((0.9 + n4 * 0.08) * 100) / 100;
            const tone =
                i % 9 === 0
                    ? 'accent'
                    : i % 3 === 0
                      ? 'grayDark'
                      : i % 2 === 0
                        ? 'gray'
                        : 'grayLight';

            grains.push({
                id: `g-${i}`,
                y: Math.round(y * 10) / 10,
                size: Math.round(size * 10) / 10,
                stretch: i % 6 === 0 ? 1.5 : 1,
                startRatio: 0.04 + n3 * 0.32,
                endRatio: 0.92 + n1 * 0.14,
                driftY: Math.round(driftY * 10) / 10,
                opacity: Math.round(opacity * 100) / 100,
                fadeInStart,
                fadeOutEnd,
                tone,
            });
        }

        batches.push({
            id: `batch-${b}`,
            duration,
            phase,
            grains,
        });
    }

    return batches;
};

const GRAIN_BATCHES = buildGrainBatches();

const GrainBatch = ({ batch, width, colors }) => {
    const [progress] = useState(() => new Animated.Value(batch.phase));

    useEffect(() => {
        let loopAnim = null;
        let stopped = false;
        const useNativeDriver = Platform.OS !== 'web';

        const firstRun = Animated.timing(progress, {
            toValue: 1,
            duration: Math.max(120, Math.round(batch.duration * (1 - batch.phase))),
            easing: Easing.linear,
            useNativeDriver,
        });

        firstRun.start(({ finished }) => {
            if (!finished || stopped) {
                return;
            }
            progress.setValue(0);
            loopAnim = Animated.loop(
                Animated.timing(progress, {
                    toValue: 1,
                    duration: batch.duration,
                    easing: Easing.linear,
                    useNativeDriver,
                }),
            );
            loopAnim.start();
        });

        return () => {
            stopped = true;
            firstRun.stop();
            if (loopAnim) {
                loopAnim.stop();
            }
        };
    }, [progress, batch.duration, batch.phase]);

    return (
        <>
            {batch.grains.map((grain) => {
                const startX = Math.round(width * grain.startRatio);
                const endX = Math.round(width * grain.endRatio) + 8;

                const translateX = progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [startX, endX],
                });

                const translateY = progress.interpolate({
                    inputRange: [0, 0.25, 0.55, 0.82, 1],
                    outputRange: [
                        0,
                        -grain.driftY * 0.7,
                        -grain.driftY * 0.15,
                        grain.driftY * 0.55,
                        grain.driftY * 0.2,
                    ],
                });

                const peakIn = Math.min(0.24, grain.fadeInStart + 0.14);
                const peakOut = Math.max(0.72, grain.fadeOutEnd - 0.16);

                const opacity = progress.interpolate({
                    inputRange: [0, grain.fadeInStart, peakIn, peakOut, grain.fadeOutEnd, 1],
                    outputRange: [0, 0, grain.opacity, grain.opacity * 0.55, 0, 0],
                });

                const grainWidth = Math.round(grain.size * grain.stretch * 10) / 10;

                return (
                    <Animated.View
                        key={grain.id}
                        style={{
                            position: 'absolute',
                            left: 0,
                            top: grain.y,
                            width: grainWidth,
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

export const AmbientParticles = () => {
    const theme = useTheme();
    const [width, setWidth] = useState(340);

    const isDark = theme.mode === 'dark';
    const colors = {
        grayDark: isDark ? '#B2B2C0' : '#858594',
        gray: isDark ? '#888896' : '#A2A2B0',
        grayLight: isDark ? '#646472' : '#BEBECA',
        accent: isDark ? '#918AF0' : '#7A72E0',
    };

    const handleLayout = (event) => {
        const nextWidth = Math.round(event.nativeEvent.layout.width);
        if (nextWidth > 0 && Math.abs(nextWidth - width) > 4) {
            setWidth(nextWidth);
        }
    };

    return (
        <ParticlesLayer pointerEvents="none" onLayout={handleLayout}>
            {GRAIN_BATCHES.map((batch) => (
                <GrainBatch
                    key={batch.id}
                    batch={batch}
                    width={width}
                    colors={colors}
                />
            ))}
        </ParticlesLayer>
    );
};
