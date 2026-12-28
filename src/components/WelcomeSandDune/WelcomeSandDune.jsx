import { useState, useEffect, useMemo } from 'react';
import { Animated, Easing, Platform } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useTheme } from 'styled-components/native';
import { DuneContainer, WarpStreaksLayer } from './WelcomeSandDune.styles';

const DUNE_HEIGHT = 150;
const WEB_DUNE_STYLE_ID = 'checkly-dune-scroll-keyframes';

const WEB_DUNE_KEYFRAMES_CSS = `
@keyframes checklyDuneScroll {
    0% {
        transform: translate3d(-50%, 0px, 0);
    }
    100% {
        transform: translate3d(0%, 0px, 0);
    }
}
`;

const ensureWebDuneKeyframes = () => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') {
        return;
    }
    if (document.getElementById(WEB_DUNE_STYLE_ID)) {
        return;
    }
    const styleEl = document.createElement('style');
    styleEl.id = WEB_DUNE_STYLE_ID;
    styleEl.textContent = WEB_DUNE_KEYFRAMES_CSS;
    document.head.appendChild(styleEl);
};

const LAYER_CONFIGS = [
    {
        id: 'dune-back',
        duration: 21000,
        baseY: 66,
        amp1: 16,
        amp2: 6,
        phase1: 0,
        phase2: 0.9,
        ridgeCount: 38,
        driftCount: 16,
        minR: 0.9,
        maxR: 1.45,
        minOpacity: 0.14,
        maxOpacity: 0.34,
        accentMod: 8,
    },
    {
        id: 'dune-mid',
        duration: 14500,
        baseY: 90,
        amp1: 14,
        amp2: 5.5,
        phase1: 2.1,
        phase2: -0.4,
        ridgeCount: 44,
        driftCount: 18,
        minR: 1.0,
        maxR: 1.65,
        minOpacity: 0.22,
        maxOpacity: 0.48,
        accentMod: 5,
    },
    {
        id: 'dune-front',
        duration: 10000,
        baseY: 114,
        amp1: 11,
        amp2: 4.5,
        phase1: 4.1,
        phase2: 1.5,
        ridgeCount: 42,
        driftCount: 16,
        minR: 1.1,
        maxR: 1.8,
        minOpacity: 0.28,
        maxOpacity: 0.6,
        accentMod: 4,
    },
];

const buildDunePoints = (config, width) => {
    const points = [];
    const total = config.ridgeCount + config.driftCount;

    for (let i = 0; i < total; i += 1) {
        const isDrift = i >= config.ridgeCount;
        const n1 = ((i * 37 + 13) % 97) / 97;
        const n2 = ((i * 53 + 7) % 89) / 89;
        const n3 = ((i * 29 + 19) % 83) / 83;
        const ratio = isDrift
            ? ((i - config.ridgeCount) / config.driftCount + n1 * 0.05) % 1
            : (i / config.ridgeCount + (n1 - 0.5) * 0.015 + 1) % 1;

        const theta = ratio * Math.PI * 2;
        const ridgeY =
            config.baseY +
            Math.sin(theta + config.phase1) * config.amp1 +
            Math.cos(theta * 2 + config.phase2) * config.amp2;

        const yOffset = isDrift ? -(5 + n2 * 15) : (n2 - 0.35) * 16;
        const cy = Math.min(DUNE_HEIGHT - 3, Math.max(8, ridgeY + yOffset));
        const r =
            config.minR + (isDrift ? n3 * 0.5 : n3) * (config.maxR - config.minR);
        const opacity =
            (config.minOpacity + n2 * (config.maxOpacity - config.minOpacity)) *
            (isDrift ? 0.72 : 1);
        const tone =
            i % config.accentMod === 0
                ? 'accent'
                : i % 3 === 0
                  ? 'grayDark'
                  : i % 2 === 0
                    ? 'gray'
                    : 'grayLight';

        const cx = Math.round(ratio * width * 10) / 10;
        const roundedY = Math.round(cy * 10) / 10;
        const roundedR = Math.round(r * 100) / 100;
        const roundedOpacity = Math.round(opacity * 100) / 100;

        points.push({
            id: `${config.id}-a-${i}`,
            cx,
            cy: roundedY,
            r: roundedR,
            opacity: roundedOpacity,
            tone,
        });
        points.push({
            id: `${config.id}-b-${i}`,
            cx: Math.round((cx + width) * 10) / 10,
            cy: roundedY,
            r: roundedR,
            opacity: roundedOpacity,
            tone,
        });
    }

    return points;
};

const WARP_STREAKS = Array.from({ length: 24 }, (_, i) => {
    const n1 = ((i * 41 + 9) % 97) / 97;
    const n2 = ((i * 59 + 17) % 89) / 89;
    return {
        id: `ws-${i}`,
        topRatio: 0.12 + n1 * 0.78,
        startRatio: -0.08 + (i % 5) * 0.14,
        endRatio: 0.75 + n2 * 0.42,
        width: 3 + (i % 4) * 2.5,
        height: 1.6 + (i % 3) * 0.55,
        tone: i % 2 === 0 ? 'accent' : 'grayDark',
    };
});

const DuneRibbon = ({ config, width, colors, opacityBoost }) => {
    const [drift] = useState(() => new Animated.Value(0));
    const isWeb = Platform.OS === 'web';

    useEffect(() => {
        if (isWeb) {
            ensureWebDuneKeyframes();
            return undefined;
        }
        drift.setValue(0);
        const loop = Animated.loop(
            Animated.timing(drift, {
                toValue: 1,
                duration: config.duration,
                easing: Easing.linear,
                useNativeDriver: true,
            }),
        );
        loop.start();
        return () => loop.stop();
    }, [drift, config.duration, isWeb]);

    const points = useMemo(() => buildDunePoints(config, width), [config, width]);

    const svgContent = (
        <Svg width={width * 2} height={DUNE_HEIGHT}>
            {points.map((pt) => (
                <Circle
                    key={pt.id}
                    cx={pt.cx}
                    cy={pt.cy}
                    r={pt.r}
                    fill={colors[pt.tone]}
                    fillOpacity={Math.min(0.88, pt.opacity * opacityBoost)}
                />
            ))}
        </Svg>
    );

    if (isWeb) {
        return (
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: width * 2,
                    height: DUNE_HEIGHT,
                    willChange: 'transform',
                    animation: `checklyDuneScroll ${config.duration}ms linear infinite`,
                }}
            >
                {svgContent}
            </div>
        );
    }

    const translateX = drift.interpolate({
        inputRange: [0, 1],
        outputRange: [-width, 0],
    });

    return (
        <Animated.View
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: width * 2,
                height: DUNE_HEIGHT,
                transform: [{ translateX }],
            }}
        >
            {svgContent}
        </Animated.View>
    );
};

export const WelcomeSandDune = ({ warping = false }) => {
    const theme = useTheme();
    const [box, setBox] = useState({ width: 390, height: 760 });
    const [warpAnim] = useState(() => new Animated.Value(0));
    const useNativeDriver = Platform.OS !== 'web';

    useEffect(() => {
        const anim = warping
            ? Animated.timing(warpAnim, {
                  toValue: 1,
                  duration: 280,
                  easing: Easing.in(Easing.cubic),
                  useNativeDriver,
              })
            : Animated.spring(warpAnim, {
                  toValue: 0,
                  tension: 190,
                  friction: 22,
                  useNativeDriver,
              });

        anim.start();
        return () => anim.stop();
    }, [warping, warpAnim, useNativeDriver]);

    const handleLayout = (event) => {
        const nextW = Math.round(event.nativeEvent.layout.width);
        const nextH = Math.round(event.nativeEvent.layout.height);
        if (nextW > 0 && nextH > 0 && (Math.abs(nextW - box.width) > 4 || Math.abs(nextH - box.height) > 8)) {
            setBox({ width: nextW, height: nextH });
        }
    };

    const isDark = theme.mode === 'dark';
    const opacityBoost = isDark ? 1 : 1.32;
    const colors = {
        grayDark: isDark ? '#B2B2C0' : '#3C3C4A',
        gray: isDark ? '#888896' : '#5E5E70',
        grayLight: isDark ? '#626270' : '#858599',
        accent: isDark ? '#918AF0' : '#4545BE',
    };

    const duneWarpX = warpAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 150],
    });
    const duneWarpOpacity = warpAnim.interpolate({
        inputRange: [0, 0.7, 1],
        outputRange: [1, 0.9, 0.25],
    });

    return (
        <WarpStreaksLayer pointerEvents="none" onLayout={handleLayout}>
            <DuneContainer pointerEvents="none">
                <Animated.View
                    style={{
                        flex: 1,
                        opacity: duneWarpOpacity,
                        transform: [{ translateX: duneWarpX }],
                    }}
                >
                    {LAYER_CONFIGS.map((config) => (
                        <DuneRibbon
                            key={config.id}
                            config={config}
                            width={box.width}
                            colors={colors}
                            opacityBoost={opacityBoost}
                        />
                    ))}
                </Animated.View>
            </DuneContainer>

            {WARP_STREAKS.map((streak) => {
                const translateX = warpAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [
                        Math.round(box.width * streak.startRatio),
                        Math.round(box.width * streak.endRatio),
                    ],
                });
                const opacity = warpAnim.interpolate({
                    inputRange: [0, 0.15, 0.75, 1],
                    outputRange: [0, 0.78, 0.55, 0],
                });

                return (
                    <Animated.View
                        key={streak.id}
                        style={{
                            position: 'absolute',
                            left: 0,
                            top: Math.round(box.height * streak.topRatio),
                            width: streak.width,
                            height: streak.height,
                            borderRadius: streak.height / 2,
                            backgroundColor: colors[streak.tone],
                            opacity,
                            transform: [{ translateX }],
                        }}
                    />
                );
            })}
        </WarpStreaksLayer>
    );
};
