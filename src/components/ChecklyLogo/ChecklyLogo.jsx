import Svg, { Rect, Path, Circle } from 'react-native-svg';
import { useTheme } from 'styled-components/native';

export const ChecklyLogo = ({ size = 56 }) => {
    const theme = useTheme();
    const isDark = theme.mode === 'dark';
    const tileFill = isDark ? '#1A1A20' : '#111114';
    const tileStroke = isDark ? '#2E2E38' : 'none';
    const dotAccent = isDark ? '#7B7BF0' : '#6E6EE8';

    return (
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <Rect
                x="0.5"
                y="0.5"
                width="63"
                height="63"
                rx="17.5"
                fill={tileFill}
                stroke={tileStroke}
                strokeWidth={isDark ? '1' : '0'}
            />
            <Path
                d="M42.87 19.63A17.5 17.5 0 1 0 42.87 44.37L37.22 38.72A9.5 9.5 0 1 1 37.22 25.28Z"
                fill="#FFFFFF"
            />
            <Circle cx="39.2" cy="32" r="1.95" fill="#FFFFFF" />
            <Circle cx="43.8" cy="27" r="1.95" fill="#FFFFFF" />
            <Circle cx="43.8" cy="37" r="1.95" fill="#FFFFFF" />
            <Circle cx="49.4" cy="27" r="1.55" fill={dotAccent} />
            <Circle cx="49.4" cy="37" r="1.55" fill={dotAccent} />
        </Svg>
    );
};
