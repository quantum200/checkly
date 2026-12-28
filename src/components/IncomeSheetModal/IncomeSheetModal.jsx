import { Animated, View, Modal, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { useSheetSwipeDismiss } from '../../hooks/useSheetSwipeDismiss';
import { useTranslation } from '../../hooks/useTranslation';
import { IncomeForm } from '../IncomeForm/IncomeForm';
import {
    ModalBackdrop,
    BackdropDismiss,
    SheetHandle,
    SheetHeader,
    SheetTitle,
    CloseButton,
} from './IncomeSheetModal.styles';

const IncomeSheetContent = ({
    income,
    defaultCurrency = 'UAH',
    onClose,
    onSave,
    onDelete,
}) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const {
        handlePanHandlers,
        headerPanHandlers,
        sheetAnimatedStyle,
        backdropOpacity,
    } = useSheetSwipeDismiss(onClose);

    const handleSave = async (payload) => {
        await onSave(payload);
        onClose();
    };

    const handleDelete = async (id) => {
        if (!onDelete) {
            return;
        }
        await onDelete(id);
        onClose();
    };

    return (
        <ModalBackdrop>
            <Animated.View
                pointerEvents="none"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: theme.colors.overlay,
                    opacity: backdropOpacity,
                }}
            />
            <BackdropDismiss onPress={onClose} />

            <Animated.View
                style={[
                    {
                        width: '100%',
                        maxWidth: 440,
                        maxHeight: '92%',
                        backgroundColor: theme.colors.bg,
                        borderTopLeftRadius: 28,
                        borderTopRightRadius: 28,
                        paddingLeft: 20,
                        paddingRight: 20,
                        paddingBottom: 28,
                    },
                    sheetAnimatedStyle,
                ]}
            >
                <View
                    collapsable={false}
                    {...handlePanHandlers}
                    style={{
                        width: '100%',
                        alignItems: 'center',
                        paddingTop: 10,
                        paddingBottom: 14,
                    }}
                >
                    <SheetHandle />
                </View>

                <View collapsable={false} {...headerPanHandlers}>
                    <SheetHeader>
                        <SheetTitle>
                            {income ? t('incomes.editTitle') : t('incomes.newTitle')}
                        </SheetTitle>
                        <CloseButton onPress={onClose} accessibilityLabel={t('common.close')}>
                            <Feather name="x" size={18} color={theme.colors.text} />
                        </CloseButton>
                    </SheetHeader>
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <IncomeForm
                        key={income?.id || 'new'}
                        initialIncome={income}
                        defaultCurrency={defaultCurrency}
                        onSave={handleSave}
                        onDelete={income ? handleDelete : null}
                    />
                </ScrollView>
            </Animated.View>
        </ModalBackdrop>
    );
};

export const IncomeSheetModal = ({
    visible,
    income = null,
    defaultCurrency = 'UAH',
    onClose,
    onSave,
    onDelete,
}) => {
    if (!visible) {
        return null;
    }

    return (
        <Modal visible animationType="slide" transparent onRequestClose={onClose}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <IncomeSheetContent
                    income={income}
                    defaultCurrency={defaultCurrency}
                    onClose={onClose}
                    onSave={onSave}
                    onDelete={onDelete}
                />
            </KeyboardAvoidingView>
        </Modal>
    );
};
