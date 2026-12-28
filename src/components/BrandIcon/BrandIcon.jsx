import Svg, { Path } from 'react-native-svg';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { findBrandIcon, getBrandTint } from '../../utils/brandIcons';
import { getCategoryMeta } from '../../utils/categories';
import { IconContainer, FallbackLetter } from './BrandIcon.styles';

export const BrandIcon = ({
    name = '',
    merchantKey = '',
    category = 'other',
    size = 38,
    useBrandTint = false,
    inactive = false,
    fallbackLetter = '',
    customBgColor = null,
    customIconColor = null,
}) => {
    const theme = useTheme();
    const brand = findBrandIcon(name, merchantKey);

    if (brand) {
        const tint = useBrandTint ? getBrandTint(brand, theme.mode) : null;
        const bgColor =
            customBgColor ||
            (inactive
                ? theme.colors.surface
                : tint
                  ? tint.bgColor
                  : theme.colors.accentSoft);
        const iconColor =
            customIconColor ||
            (inactive
                ? theme.colors.textMuted
                : tint
                  ? tint.color
                  : theme.colors.accent);

        const widthScale = brand.widthScale || (brand.wide ? 0.64 : 0.48);
        const heightScale = brand.heightScale || (brand.wide ? 0.42 : 0.48);
        const svgWidth = Math.round(size * widthScale);
        const svgHeight = Math.round(size * heightScale);

        return (
            <IconContainer $size={size} $bgColor={bgColor}>
                <Svg
                    width={svgWidth}
                    height={svgHeight}
                    viewBox={brand.viewBox}
                    preserveAspectRatio="xMidYMid meet"
                    fill="none"
                >
                    {brand.paths.map((d, idx) => (
                        <Path key={`${brand.id}-${idx}`} d={d} fill={iconColor} />
                    ))}
                </Svg>
            </IconContainer>
        );
    }

    if (fallbackLetter) {
        const bgColor = customBgColor || (inactive ? theme.colors.surface : theme.colors.accentSoft);
        const letterColor =
            customIconColor || (inactive ? theme.colors.textMuted : theme.colors.accent);
        return (
            <IconContainer $size={size} $bgColor={bgColor}>
                <FallbackLetter $size={size} $color={letterColor}>
                    {fallbackLetter.charAt(0).toUpperCase()}
                </FallbackLetter>
            </IconContainer>
        );
    }

    const catMeta = getCategoryMeta(category, theme.mode);
    const bgColor = customBgColor || (inactive ? theme.colors.surface : catMeta.bgColor);
    const iconColor = customIconColor || (inactive ? theme.colors.textMuted : catMeta.color);

    return (
        <IconContainer $size={size} $bgColor={bgColor}>
            <Feather name={catMeta.icon} size={Math.round(size * 0.42)} color={iconColor} />
        </IconContainer>
    );
};
