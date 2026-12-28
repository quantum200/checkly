import { useState, useMemo } from 'react';
import { Animated, View, Modal, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { CURRENCIES } from '../../utils/currency';
import { useSheetSwipeDismiss } from '../../hooks/useSheetSwipeDismiss';
import { useTranslation } from '../../hooks/useTranslation';
import {
    ModalBackdrop,
    BackdropDismiss,
    SheetHandle,
    HeaderRow,
    Title,
    CloseBtn,
    Label,
    Input,
    Row,
    Col,
    ChipsRow,
    Chip,
    ChipText,
    FooterRow,
    DeleteBtn,
    DeleteBtnText,
    SaveBtn,
    SaveBtnText,
} from './SubscriptionModal.styles';

const SubscriptionForm = ({
    subscription,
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
    const [name, setName] = useState(subscription?.name || '');
    const [amount, setAmount] = useState(subscription?.amount ? String(subscription.amount) : '');
    const [currency, setCurrency] = useState(subscription?.currency || defaultCurrency);
    const [billingCycle, setBillingCycle] = useState(subscription?.billing_cycle || 'monthly');
    const [billingDay, setBillingDay] = useState(
        subscription?.billing_day ? String(subscription.billing_day) : String(new Date().getDate()),
    );
    const [note, setNote] = useState(subscription?.note || '');
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [busy, setBusy] = useState(false);

    const presets = useMemo(
        () => [
            { name: 'ChatGPT Plus', amount: '20', currency: 'USD', billingCycle: 'monthly' },
            { name: 'iCloud+ 200 GB', amount: '3', currency: 'USD', billingCycle: 'monthly' },
            { name: 'Spotify Premium', amount: '5', currency: 'USD', billingCycle: 'monthly' },
            { name: 'YouTube Premium', amount: '99', currency: 'UAH', billingCycle: 'monthly' },
            { name: 'Telegram Premium', amount: '160', currency: 'UAH', billingCycle: 'monthly' },
            { name: 'Netflix', amount: '5', currency: 'EUR', billingCycle: 'monthly' },
            { name: 'Megogo', amount: '199', currency: 'UAH', billingCycle: 'monthly' },
            {
                name: t('subscriptionModal.presetInternet'),
                amount: '350',
                currency: 'UAH',
                billingCycle: 'monthly',
            },
            {
                name: t('subscriptionModal.presetMobile'),
                amount: '250',
                currency: 'UAH',
                billingCycle: 'monthly',
            },
        ],
        [t],
    );

    const isEditing = Boolean(subscription);
    const numericAmount = Number(String(amount).replace(',', '.'));
    const canSave = Boolean(name.trim() && Number.isFinite(numericAmount) && numericAmount > 0);

    const handleApplyPreset = (preset) => {
        setName(preset.name);
        setAmount(preset.amount);
        setCurrency(preset.currency);
        setBillingCycle(preset.billingCycle);
    };

    const handleSave = async () => {
        if (!canSave || busy) {
            return;
        }
        setBusy(true);
        try {
            await onSave({
                id: subscription?.id,
                name: name.trim(),
                amount: numericAmount,
                currency,
                billing_cycle: billingCycle,
                billing_day: Math.min(31, Math.max(1, Number(billingDay) || 1)),
                is_active: subscription ? subscription.is_active : true,
                note: note.trim(),
            });
            onClose();
        } finally {
            setBusy(false);
        }
    };

    const handleDelete = async () => {
        if (!subscription || busy) {
            return;
        }
        if (!confirmDelete) {
            setConfirmDelete(true);
            return;
        }
        setBusy(true);
        try {
            await onDelete(subscription.id);
            onClose();
        } finally {
            setBusy(false);
        }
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
                        maxHeight: '90%',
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
                    <HeaderRow>
                        <Title>
                            {isEditing
                                ? t('subscriptionModal.editTitle')
                                : t('subscriptionModal.newTitle')}
                        </Title>
                        <CloseBtn onPress={onClose} accessibilityLabel={t('common.close')}>
                            <Feather name="x" size={18} color={theme.colors.text} />
                        </CloseBtn>
                    </HeaderRow>
                </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {!isEditing && (
                    <>
                        <Label>{t('subscriptionModal.popularServices')}</Label>
                        <ChipsRow>
                            {presets.map((preset) => (
                                <Chip
                                    key={preset.name}
                                    $active={name === preset.name}
                                    onPress={() => handleApplyPreset(preset)}
                                >
                                    <ChipText $active={name === preset.name}>
                                        {preset.name}
                                    </ChipText>
                                </Chip>
                            ))}
                        </ChipsRow>
                    </>
                )}

                <Label>{t('subscriptionModal.nameLabel')}</Label>
                <Input
                    value={name}
                    onChangeText={(val) => {
                        setName(val);
                        setConfirmDelete(false);
                    }}
                    placeholder={t('subscriptionModal.namePlaceholder')}
                    placeholderTextColor={theme.colors.textMuted}
                />

                <Row>
                    <Col>
                        <Label>{t('subscriptionModal.amountLabel')}</Label>
                        <Input
                            value={amount}
                            onChangeText={(val) => {
                                setAmount(val);
                                setConfirmDelete(false);
                            }}
                            keyboardType="decimal-pad"
                            placeholder="0"
                            placeholderTextColor={theme.colors.textMuted}
                        />
                    </Col>
                    <Col>
                        <Label>{t('subscriptionModal.billingDayLabel')}</Label>
                        <Input
                            value={billingDay}
                            onChangeText={(val) => {
                                setBillingDay(val);
                                setConfirmDelete(false);
                            }}
                            keyboardType="number-pad"
                            placeholder="15"
                            placeholderTextColor={theme.colors.textMuted}
                        />
                    </Col>
                </Row>

                <Label>{t('subscriptionModal.currencyLabel')}</Label>
                <ChipsRow>
                    {CURRENCIES.map((item) => (
                        <Chip
                            key={item.code}
                            $active={currency === item.code}
                            onPress={() => setCurrency(item.code)}
                        >
                            <ChipText $active={currency === item.code}>
                                {`${item.code} ${item.symbol}`}
                            </ChipText>
                        </Chip>
                    ))}
                </ChipsRow>

                <Label>{t('subscriptionModal.cycleLabel')}</Label>
                <ChipsRow>
                    <Chip
                        $active={billingCycle === 'monthly'}
                        onPress={() => setBillingCycle('monthly')}
                    >
                        <ChipText $active={billingCycle === 'monthly'}>
                            {t('subscriptionModal.monthly')}
                        </ChipText>
                    </Chip>
                    <Chip
                        $active={billingCycle === 'yearly'}
                        onPress={() => setBillingCycle('yearly')}
                    >
                        <ChipText $active={billingCycle === 'yearly'}>
                            {t('subscriptionModal.yearly')}
                        </ChipText>
                    </Chip>
                </ChipsRow>

                <Label>{t('subscriptionModal.noteLabel')}</Label>
                <Input
                    value={note}
                    onChangeText={setNote}
                    placeholder={t('subscriptionModal.notePlaceholder')}
                    placeholderTextColor={theme.colors.textMuted}
                />

                <FooterRow>
                    {isEditing && (
                        <DeleteBtn
                            $confirm={confirmDelete}
                            onPress={handleDelete}
                            disabled={busy}
                        >
                            <Feather
                                name="trash-2"
                                size={15}
                                color={confirmDelete ? '#FFFFFF' : theme.colors.danger}
                            />
                            <DeleteBtnText $confirm={confirmDelete}>
                                {confirmDelete
                                    ? t('common.confirmDelete')
                                    : t('common.delete')}
                            </DeleteBtnText>
                        </DeleteBtn>
                    )}
                    <SaveBtn
                        onPress={handleSave}
                        disabled={!canSave || busy}
                        $disabled={!canSave || busy}
                    >
                        <SaveBtnText>
                            {busy ? t('common.saving') : t('common.save')}
                        </SaveBtnText>
                    </SaveBtn>
                </FooterRow>
            </ScrollView>
            </Animated.View>
        </ModalBackdrop>
    );
};

export const SubscriptionModal = ({
    visible,
    subscription,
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
                <SubscriptionForm
                    key={subscription ? subscription.id : 'new'}
                    subscription={subscription}
                    defaultCurrency={defaultCurrency}
                    onClose={onClose}
                    onSave={onSave}
                    onDelete={onDelete}
                />
            </KeyboardAvoidingView>
        </Modal>
    );
};
