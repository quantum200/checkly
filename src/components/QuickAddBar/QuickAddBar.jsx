import { Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../PopPressable/PopPressable';
import {
    ComposerWrap,
    ComposerPill,
    LeftIconBadge,
    TriggerLabel,
    RightActionBadge,
} from './QuickAddBar.styles';

export const QuickAddBar = ({ onOpenScanner }) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const isDark = theme.mode === 'dark';

    const shadowStyle =
        Platform.OS === 'web'
            ? {
                  boxShadow: isDark
                      ? '0px 4px 14px rgba(0, 0, 0, 0.36)'
                      : '0px 4px 14px rgba(13, 13, 13, 0.07)',
              }
            : {
                  shadowColor: '#000000',
                  shadowOffset: { width: 0, height: 3 },
                  shadowOpacity: isDark ? 0.32 : 0.08,
                  shadowRadius: 10,
                  elevation: 3,
              };

    return (
        <ComposerWrap>
            <PopPressable
                onPress={onOpenScanner}
                scaleTo={1.03}
                haptic
                accessibilityRole="button"
                accessibilityLabel={t('home.quickAddA11y')}
            >
                <ComposerPill style={shadowStyle}>
                    <LeftIconBadge>
                        <Feather name="image" size={17} color={theme.colors.accent} />
                    </LeftIconBadge>

                    <TriggerLabel numberOfLines={1}>
                        {t('home.quickAddLabel')}
                    </TriggerLabel>

                    <RightActionBadge>
                        <Feather name="plus" size={18} color={theme.colors.accentText} />
                    </RightActionBadge>
                </ComposerPill>
            </PopPressable>
        </ComposerWrap>
    );
};
