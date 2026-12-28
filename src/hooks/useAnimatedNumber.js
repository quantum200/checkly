import { useState, useEffect, useRef } from 'react';

const formatNumberOnly = (amount) => {
    const rounded = Math.round(Number(amount) || 0).toString();
    return rounded.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
};

export const useAnimatedNumber = (targetValue, duration = 320) => {
    const safeTarget = Number(targetValue) || 0;
    const [displayValue, setDisplayValue] = useState(safeTarget);
    const currentRef = useRef(safeTarget);

    useEffect(() => {
        const from = currentRef.current;
        const to = safeTarget;

        if (Math.abs(to - from) < 0.5) {
            currentRef.current = to;
            return undefined;
        }

        const startTime = Date.now();
        let rafId = null;

        const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const nextValue = from + (to - from) * eased;

            currentRef.current = nextValue;
            setDisplayValue(nextValue);

            if (progress < 1) {
                rafId = requestAnimationFrame(tick);
            } else {
                currentRef.current = to;
                setDisplayValue(to);
            }
        };

        rafId = requestAnimationFrame(tick);

        return () => {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
            }
        };
    }, [safeTarget, duration]);

    return formatNumberOnly(displayValue);
};
