import { useState, useEffect, useMemo } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import { useTheme } from 'styled-components/native';
import { FlowLayer } from './AerodynamicSandFlow.styles';

const BATCH_COUNT = 8;
const GRAINS_PER_BATCH = 9;
const STEP_COUNT = 9;
const INPUT_RANGE = Array.from({ length: STEP_COUNT }, (_, idx) => idx / (STEP_COUNT - 1));
const WEB_AERO_STYLE_ID = 'checkly-aero-sand-keyframes';

const WEB_AERO_CSS = `
@keyframes checklyAeroSand {
    0% {
        transform: translate3d(var(--x0), var(--y0), 0);
        opacity: 0;
    }
    12.5% {
        transform: translate3d(var(--x1), var(--y1), 0);
        opacity: var(--op);
    }
    25% {
        transform: translate3d(var(--x2), var(--y2), 0);
        opacity: var(--op);
    }
    37.5% {
        transform: translate3d(var(--x3), var(--y3), 0);
        opacity: var(--op);
    }
    50% {
        transform: translate3d(var(--x4), var(--y4), 0);
        opacity: var(--op);
    }
    62.5% {
        transform: translate3d(var(--x5), var(--y5), 0);
        opacity: var(--opMid);
    }
    75% {
        transform: translate3d(var(--x6), var(--y6), 0);
        opacity: var(--opSoft);
    }
    87.5% {
        transform: translate3d(var(--x7), var(--y7), 0);
        opacity: var(--opFade);
    }
    100% {
        transform: translate3d(var(--x8), var(--y8), 0);
        opacity: 0;
    }
}
`;

const ensureWebAeroKeyframes = () => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') {
        return;
    }
    if (document.getElementById(WEB_AERO_STYLE_ID)) {
        return;
    }
    const styleEl = document.createElement('style');
    styleEl.id = WEB_AERO_STYLE_ID;
    styleEl.textContent = WEB_AERO_CSS;
    document.head.appendChild(styleEl);
};

const buildAeroBatches = () => {
    const batches = [];

    for (let b = 0; b < BATCH_COUNT; b += 1) {
        const duration = 3800 + b * 420;
        const phase = (b / BATCH_COUNT + ((b * 13) % 11) * 0.011) % 1;
        const grains = [];

        for (let j = 0; j < GRAINS_PER_BATCH; j += 1) {
            const i = b * GRAINS_PER_BATCH + j;
            const n1 = ((i * 37 + 11) % 97) / 97;
            const n2 = ((i * 53 + 23) % 89) / 89;
            const n3 = ((i * 71 + 7) % 83) / 83;
            const n4 = ((i * 29 + 17) % 79) / 79;

            const isUpper = j % 2 === 0;
            const laneDepth = Math.floor(j / 2) / Math.max(1, Math.floor((GRAINS_PER_BATCH - 1) / 2));

            const tone =
                i % 7 === 0
                    ? 'accent'
                    : i % 3 === 0
                      ? 'grayDark'
                      : i % 2 === 0
                        ? 'gray'
                        : 'grayLight';

            grains.push({
                id: `aero-${i}`,
                isUpper,
                laneDepth,
                entryShift: n1,
                exitRatio: 0.72 + n2 * 0.28,
                size: Math.round((1.15 + n3 * 0.85) * 10) / 10,
                stretch: i % 5 === 0 ? 1.55 : 1,
                opacity: Math.round((0.3 + n4 * 0.36) * 100) / 100,
                wakeWave: (n2 - 0.5) * 5,
                tone,
            });
        }

        batches.push({
            id: `aero-batch-${b}`,
            duration,
            phase,
            grains,
        });
    }

    return batches;
};

const AERO_BATCHES = buildAeroBatches();

const computeStreamlineWaypoints = (grain, width, height, obstacle) => {
    const obsLeft = obstacle ? obstacle.x : 18;
    const obsWidth = obstacle ? obstacle.width : 112;
    const obsHeight = obstacle ? obstacle.height : 44;

    const obsCenterX = obsLeft + obsWidth * 0.5;
    const obsCenterY = height * 0.5;
    const rx = obsWidth * 0.5 + 14;
    const ry = obsHeight * 0.5 + 4;

    const sign = grain.isUpper ? -1 : 1;
    const startX = Math.max(0, Math.round(obsLeft - 16 + grain.entryShift * 8));
    const endX = Math.max(obsLeft + obsWidth + 70, Math.round(width * grain.exitRatio));

    const entryY = obsCenterY + sign * (2 + grain.laneDepth * (obsHeight * 0.34));
    const crestY = Math.min(
        height - 3,
        Math.max(3, obsCenterY + sign * (ry + 2 + grain.laneDepth * 10)),
    );
    const wakeY = obsCenterY + sign * (3 + grain.laneDepth * (obsHeight * 0.24)) + grain.wakeWave;

    const xs = [];
    const ys = [];

    for (let k = 0; k < STEP_COUNT; k += 1) {
        const t = k / (STEP_COUNT - 1);
        const venturiSkew = t + 0.03 * Math.sin(t * Math.PI * 2);
        const clampedT = Math.min(1, Math.max(0, venturiSkew));
        const x = startX + (endX - startX) * clampedT;

        const u = (x - obsCenterX) / Math.max(rx, 24);
        const envelope = Math.exp(-Math.pow(Math.abs(u), 2.3) * 1.15);
        const baseY = entryY + (wakeY - entryY) * t;
        const y = baseY + (crestY - baseY) * envelope;

        xs.push(Math.round(x * 10) / 10);
        ys.push(Math.round(Math.min(height - 2, Math.max(2, y)) * 10) / 10);
    }

    return { xs, ys };
};

const WebAeroGrains = ({ width, height, obstacle, colors }) => {
    useEffect(() => {
        ensureWebAeroKeyframes();
    }, []);

    const items = useMemo(() => {
        const list = [];
        for (const batch of AERO_BATCHES) {
            const delayMs = -Math.round(batch.duration * batch.phase);
            for (const grain of batch.grains) {
                const { xs, ys } = computeStreamlineWaypoints(grain, width, height, obstacle);
                const grainWidth = Math.round(grain.size * grain.stretch * 10) / 10;

                const cssVars = {
                    '--op': grain.opacity,
                    '--opMid': Math.round(grain.opacity * 0.8 * 100) / 100,
                    '--opSoft': Math.round(grain.opacity * 0.52 * 100) / 100,
                    '--opFade': Math.round(grain.opacity * 0.24 * 100) / 100,
                };
                for (let k = 0; k < STEP_COUNT; k += 1) {
                    cssVars[`--x${k}`] = `${xs[k]}px`;
                    cssVars[`--y${k}`] = `${ys[k]}px`;
                }

                list.push({
                    id: grain.id,
                    tone: grain.tone,
                    style: {
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: grainWidth,
                        height: grain.size,
                        borderRadius: grain.size / 2,
                        willChange: 'transform, opacity',
                        animationName: 'checklyAeroSand',
                        animationDuration: `${batch.duration}ms`,
                        animationTimingFunction: 'linear',
                        animationIterationCount: 'infinite',
                        animationDelay: `${delayMs}ms`,
                        ...cssVars,
                    },
                });
            }
        }
        return list;
    }, [width, height, obstacle]);

    return (
        <>
            {items.map((item) => (
                <div
                    key={item.id}
                    style={{
                        ...item.style,
                        backgroundColor: colors[item.tone],
                    }}
                />
            ))}
        </>
    );
};

const NativeAeroBatch = ({ batch, width, height, obstacle, colors }) => {
    const [progress] = useState(() => new Animated.Value(batch.phase));

    useEffect(() => {
        let loopAnim = null;
        let stopped = false;

        const firstRun = Animated.timing(progress, {
            toValue: 1,
            duration: Math.max(120, Math.round(batch.duration * (1 - batch.phase))),
            easing: Easing.linear,
            useNativeDriver: true,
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
                    useNativeDriver: true,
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
                const { xs, ys } = computeStreamlineWaypoints(grain, width, height, obstacle);

                const translateX = progress.interpolate({
                    inputRange: INPUT_RANGE,
                    outputRange: xs,
                });

                const translateY = progress.interpolate({
                    inputRange: INPUT_RANGE,
                    outputRange: ys,
                });

                const opacity = progress.interpolate({
                    inputRange: [0, 0.125, 0.5, 0.75, 0.875, 1],
                    outputRange: [
                        0,
                        grain.opacity,
                        grain.opacity,
                        grain.opacity * 0.52,
                        grain.opacity * 0.24,
                        0,
                    ],
                });

                const grainWidth = Math.round(grain.size * grain.stretch * 10) / 10;

                return (
                    <Animated.View
                        key={grain.id}
                        style={{
                            position: 'absolute',
                            left: 0,
                            top: 0,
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

export const AerodynamicSandFlow = ({ obstacle = null }) => {
    const theme = useTheme();
    const [box, setBox] = useState({ width: 360, height: 78 });

    const isDark = theme.mode === 'dark';
    const colors = {
        grayDark: isDark ? '#B2B2C0' : '#7E7E8F',
        gray: isDark ? '#888896' : '#9C9CAB',
        grayLight: isDark ? '#646472' : '#BABAC7',
        accent: isDark ? '#918AF0' : '#6A62DA',
    };

    const handleLayout = (event) => {
        const nextW = Math.round(event.nativeEvent.layout.width);
        const nextH = Math.round(event.nativeEvent.layout.height);
        if (nextW > 0 && nextH > 0 && (Math.abs(nextW - box.width) > 4 || Math.abs(nextH - box.height) > 3)) {
            setBox({ width: nextW, height: nextH });
        }
    };

    return (
        <FlowLayer pointerEvents="none" onLayout={handleLayout}>
            {Platform.OS === 'web' ? (
                <WebAeroGrains
                    width={box.width}
                    height={box.height}
                    obstacle={obstacle}
                    colors={colors}
                />
            ) : (
                AERO_BATCHES.map((batch) => (
                    <NativeAeroBatch
                        key={batch.id}
                        batch={batch}
                        width={box.width}
                        height={box.height}
                        obstacle={obstacle}
                        colors={colors}
                    />
                ))
            )}
        </FlowLayer>
    );
};
