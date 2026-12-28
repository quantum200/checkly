import Svg, { Path, Rect } from 'react-native-svg';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../PopPressable/PopPressable';
import {
    EmptyCardWrap,
    IllustrationCircle,
    EmptyTitle,
    EmptySubtitle,
    ActionBtn,
    ActionBtnText,
} from './EmptyReceiptsCard.styles';

export const EmptyReceiptsCard = ({ title, subtitle, actionLabel, onAction }) => {
    const theme = useTheme();
    const { t } = useTranslation();

    return (
        <EmptyCardWrap>
            <IllustrationCircle>
                <Svg width={30} height={30} viewBox="0 0 32 32" fill="none">
                    <Path
                        d="M8 5.5C8 4.4 8.9 3.5 10 3.5H22C23.1 3.5 24 4.4 24 5.5V27.2L21.3 25.4L18.6 27.2L16 25.4L13.4 27.2L10.7 25.4L8 27.2V5.5Z"
                        stroke={theme.colors.accent}
                        strokeWidth={2}
                        strokeLinejoin="round"
                    />
                    <Rect
                        x={11.5}
                        y={9.5}
                        width={9}
                        height={2}
                        rx={1}
                        fill={theme.colors.accent}
                    />
                    <Rect
                        x={11.5}
                        y={14}
                        width={6.5}
                        height={2}
                        rx={1}
                        fill={theme.colors.accentSecondary}
                    />
                    <Path
                        d="M12.5 20L15 22.3L19.8 17.5"
                        stroke={theme.colors.accent}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </Svg>
            </IllustrationCircle>

            <EmptyTitle>{title || t('home.emptyTitle')}</EmptyTitle>
            <EmptySubtitle>{subtitle || t('home.emptySubtitle')}</EmptySubtitle>

            {onAction && (
                <PopPressable scaleTo={1.04} haptic onPress={onAction}>
                    <ActionBtn>
                        <Feather name="plus" size={14} color={theme.colors.accentText} />
                        <ActionBtnText>{actionLabel || t('home.emptyAction')}</ActionBtnText>
                    </ActionBtn>
                </PopPressable>
            )}
        </EmptyCardWrap>
    );
};
