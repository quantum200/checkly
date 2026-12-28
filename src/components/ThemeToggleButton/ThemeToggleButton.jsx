import { Feather } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { useTheme } from 'styled-components/native';
import { toggleThemeModeAsync } from '../../features/theme/themeSlice';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../PopPressable/PopPressable';
import { ToggleButton } from './ThemeToggleButton.styles';

export const ThemeToggleButton = () => {
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.theme.mode);
    const theme = useTheme();
    const { t } = useTranslation();

    const handleToggle = () => {
        triggerSelectionHaptic();
        dispatch(toggleThemeModeAsync());
    };

    return (
        <PopPressable
            scaleTo={1.08}
            onPress={handleToggle}
            accessibilityLabel={
                mode === 'dark' ? t('common.switchToLight') : t('common.switchToDark')
            }
        >
            <ToggleButton>
                <Feather
                    name={mode === 'dark' ? 'sun' : 'moon'}
                    size={15}
                    color={theme.colors.textSecondary}
                />
            </ToggleButton>
        </PopPressable>
    );
};
