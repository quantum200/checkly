import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { formatMonthLabel, shiftMonthKey } from '../../utils/dateUtils';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../PopPressable/PopPressable';
import { SwitcherRow, NavButton, MonthText } from './MonthSwitcher.styles';

export const MonthSwitcher = ({ monthKey, onChange }) => {
    const theme = useTheme();
    const { lang, t } = useTranslation();

    const handlePrev = () => {
        triggerSelectionHaptic();
        onChange(shiftMonthKey(monthKey, -1));
    };

    const handleNext = () => {
        triggerSelectionHaptic();
        onChange(shiftMonthKey(monthKey, 1));
    };

    return (
        <SwitcherRow>
            <PopPressable
                scaleTo={1.12}
                onPress={handlePrev}
                accessibilityLabel={t('common.prevMonth')}
            >
                <NavButton>
                    <Feather name="chevron-left" size={15} color={theme.colors.text} />
                </NavButton>
            </PopPressable>
            <MonthText>{formatMonthLabel(monthKey, lang)}</MonthText>
            <PopPressable
                scaleTo={1.12}
                onPress={handleNext}
                accessibilityLabel={t('common.nextMonth')}
            >
                <NavButton>
                    <Feather name="chevron-right" size={15} color={theme.colors.text} />
                </NavButton>
            </PopPressable>
        </SwitcherRow>
    );
};
