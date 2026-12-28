import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { formatMonthLabel, shiftMonthKey } from '../../utils/dateUtils';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../PopPressable/PopPressable';
import { SwitcherRow, NavButton, MonthText } from './MonthSwitcher.styles';

export const MonthSwitcher = ({
    monthKey,
    onChange,
    minMonth = null,
    maxMonth = null,
}) => {
    const theme = useTheme();
    const { lang, t } = useTranslation();

    const canGoPrev = !minMonth || monthKey > minMonth;
    const canGoNext = !maxMonth || monthKey < maxMonth;

    const handlePrev = () => {
        if (!canGoPrev) {
            return;
        }
        triggerSelectionHaptic();
        onChange(shiftMonthKey(monthKey, -1));
    };

    const handleNext = () => {
        if (!canGoNext) {
            return;
        }
        triggerSelectionHaptic();
        onChange(shiftMonthKey(monthKey, 1));
    };

    return (
        <SwitcherRow>
            <PopPressable
                scaleTo={1.12}
                disabled={!canGoPrev}
                onPress={handlePrev}
                accessibilityLabel={t('common.prevMonth')}
            >
                <NavButton $disabled={!canGoPrev}>
                    <Feather name="chevron-left" size={15} color={theme.colors.text} />
                </NavButton>
            </PopPressable>
            <MonthText>{formatMonthLabel(monthKey, lang)}</MonthText>
            <PopPressable
                scaleTo={1.12}
                disabled={!canGoNext}
                onPress={handleNext}
                accessibilityLabel={t('common.nextMonth')}
            >
                <NavButton $disabled={!canGoNext}>
                    <Feather name="chevron-right" size={15} color={theme.colors.text} />
                </NavButton>
            </PopPressable>
        </SwitcherRow>
    );
};
