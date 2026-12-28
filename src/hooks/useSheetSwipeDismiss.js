import { useState, useMemo } from 'react';
import { Animated, PanResponder, Platform, Keyboard } from 'react-native';
import { triggerSelectionHaptic } from '../utils/haptics';

const DISMISS_DISTANCE = 76;
const DISMISS_VELOCITY = 0.5;
const EXIT_OFFSET = 620;

const createSheetResponder = ({ translateY, useNativeDriver, onClose, captureOnStart }) => {
    let isClosing = false;

    return PanResponder.create({
        onStartShouldSetPanResponder: () => captureOnStart && !isClosing,
        onStartShouldSetPanResponderCapture: () => captureOnStart && !isClosing,
        onMoveShouldSetPanResponder: (_evt, gesture) => {
            if (isClosing) {
                return false;
            }
            if (captureOnStart) {
                return true;
            }
            return gesture.dy > 4 && Math.abs(gesture.dy) > Math.abs(gesture.dx);
        },
        onMoveShouldSetPanResponderCapture: (_evt, gesture) => {
            if (isClosing) {
                return false;
            }
            if (captureOnStart) {
                return true;
            }
            return gesture.dy > 6 && Math.abs(gesture.dy) > Math.abs(gesture.dx) * 1.2;
        },
        onPanResponderTerminationRequest: () => false,
        onPanResponderGrant: () => {
            Keyboard.dismiss();
        },
        onPanResponderMove: (_evt, gesture) => {
            if (isClosing) {
                return;
            }
            const nextY = gesture.dy >= 0 ? gesture.dy : gesture.dy * 0.14;
            translateY.setValue(Math.max(-12, nextY));
        },
        onPanResponderRelease: (_evt, gesture) => {
            if (isClosing) {
                return;
            }
            const shouldClose =
                gesture.dy > DISMISS_DISTANCE ||
                (gesture.dy > 24 && gesture.vy > DISMISS_VELOCITY);

            if (shouldClose) {
                isClosing = true;
                triggerSelectionHaptic();
                Animated.timing(translateY, {
                    toValue: EXIT_OFFSET,
                    duration: 185,
                    useNativeDriver,
                }).start(() => {
                    if (onClose) {
                        onClose();
                    }
                });
                return;
            }

            Animated.spring(translateY, {
                toValue: 0,
                tension: 210,
                friction: 22,
                useNativeDriver,
            }).start();
        },
        onPanResponderTerminate: () => {
            if (isClosing) {
                return;
            }
            Animated.spring(translateY, {
                toValue: 0,
                tension: 210,
                friction: 22,
                useNativeDriver,
            }).start();
        },
    });
};

export const useSheetSwipeDismiss = (onClose) => {
    const [translateY] = useState(() => new Animated.Value(0));
    const useNativeDriver = Platform.OS !== 'web';

    const handleResponder = useMemo(
        () =>
            createSheetResponder({
                translateY,
                useNativeDriver,
                onClose,
                captureOnStart: true,
            }),
        [translateY, useNativeDriver, onClose],
    );

    const headerResponder = useMemo(
        () =>
            createSheetResponder({
                translateY,
                useNativeDriver,
                onClose,
                captureOnStart: false,
            }),
        [translateY, useNativeDriver, onClose],
    );

    const backdropOpacity = translateY.interpolate({
        inputRange: [0, 300],
        outputRange: [1, 0.12],
        extrapolate: 'clamp',
    });

    return {
        handlePanHandlers: handleResponder.panHandlers,
        headerPanHandlers: headerResponder.panHandlers,
        sheetAnimatedStyle: {
            transform: [{ translateY }],
        },
        backdropOpacity,
    };
};
