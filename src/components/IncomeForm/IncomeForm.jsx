import { useState, useMemo } from 'react';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { CURRENCIES } from '../../utils/currency';
import {
    formatDateForDisplayInput,
    parseDisplayDateInput,
} from '../../utils/dateUtils';
import { triggerSelectionHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { CustomSwitch } from '../CustomSwitch/CustomSwitch';
import {
    PresetsRow,
    PresetChip,
    PresetChipText,
    FormGroup,
    FieldLabel,
    TextField,
    TwoColRow,
    ColHalf,
    ChipsRow,
    ChipButton,
    ChipLabel,
    ToggleCard,
    ToggleTextCol,
    ToggleTitle,
    ToggleSubtitle,
    ErrorBox,
    ErrorText,
    ActionRow,
    DeleteBtn,
    DeleteBtnText,
    PrimaryBtn,
    PrimaryBtnText,
} from './IncomeForm.styles';

const INCOME_PRESETS = [
    { id: 'salary', key: 'incomes.presetSalary', icon: 'briefcase', recurring: true },
    { id: 'scholarship', key: 'incomes.presetScholarship', icon: 'book-open', recurring: true },
    { id: 'benefits', key: 'incomes.presetBenefits', icon: 'shield', recurring: true },
    { id: 'card', key: 'incomes.presetCard', icon: 'credit-card', recurring: false },
    { id: 'cash', key: 'incomes.presetCash', icon: 'dollar-sign', recurring: false },
    { id: 'other', key: 'incomes.presetOther', icon: 'plus-circle', recurring: false },
];

export const IncomeForm = ({
    initialIncome = null,
    defaultCurrency = 'UAH',
    onSave,
    onDelete,
}) => {
    const theme = useTheme();
    const { t } = useTranslation();

    const [title, setTitle] = useState(initialIncome?.title || '');
    const [amount, setAmount] = useState(
        initialIncome?.amount ? String(initialIncome.amount) : '',
    );
    const [currency, setCurrency] = useState(initialIncome?.currency || defaultCurrency);
    const [dateStr, setDateStr] = useState(
        formatDateForDisplayInput(initialIncome?.received_at || new Date()),
    );
    const [isRecurring, setIsRecurring] = useState(Boolean(initialIncome?.is_recurring));
    const [dayOfMonth, setDayOfMonth] = useState(
        initialIncome?.day_of_month ? String(initialIncome.day_of_month) : '',
    );
    const [note, setNote] = useState(initialIncome?.note || '');
    const [saving, setSaving] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [error, setError] = useState('');

    const presets = useMemo(
        () =>
            INCOME_PRESETS.map((item) => ({
                ...item,
                label: t(item.key),
            })),
        [t],
    );

    const parsedAmount = Number(String(amount).replace(',', '.'));
    const canSave = Boolean(
        title.trim() && Number.isFinite(parsedAmount) && parsedAmount > 0,
    );

    const handleSelectPreset = (preset) => {
        triggerSelectionHaptic();
        setTitle(preset.label);
        setIsRecurring(preset.recurring);
    };

    const handleSubmit = async () => {
        if (!canSave || saving) {
            return;
        }
        setSaving(true);
        setError('');
        try {
            const receivedAt = parseDisplayDateInput(
                dateStr,
                initialIncome?.received_at || new Date().toISOString(),
            );
            const parsedDay = Number(dayOfMonth);
            const payload = {
                ...(initialIncome?.id ? { id: initialIncome.id } : {}),
                title: title.trim(),
                amount: parsedAmount,
                currency,
                is_recurring: isRecurring,
                day_of_month:
                    isRecurring && Number.isFinite(parsedDay) && parsedDay >= 1 && parsedDay <= 31
                        ? Math.round(parsedDay)
                        : null,
                is_active: initialIncome ? initialIncome.is_active !== false : true,
                received_at: receivedAt,
                note: note.trim(),
            };
            await onSave(payload);
        } catch (err) {
            setError(err?.message || t('incomes.saveError'));
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!initialIncome?.id || !onDelete || saving) {
            return;
        }
        if (!confirmDelete) {
            setConfirmDelete(true);
            return;
        }
        setSaving(true);
        try {
            await onDelete(initialIncome.id);
        } catch (err) {
            setError(err?.message || t('budgetErrors.deleteIncomeFailed'));
            setSaving(false);
            setConfirmDelete(false);
        }
    };

    return (
        <>
            {Boolean(error) && (
                <ErrorBox>
                    <ErrorText>{error}</ErrorText>
                </ErrorBox>
            )}

            <FieldLabel>{t('incomes.presetsLabel')}</FieldLabel>
            <PresetsRow>
                {presets.map((preset) => {
                    const active = title.trim().toLowerCase() === preset.label.toLowerCase();
                    return (
                        <PresetChip
                            key={preset.id}
                            $active={active}
                            onPress={() => handleSelectPreset(preset)}
                        >
                            <Feather
                                name={preset.icon}
                                size={12}
                                color={active ? theme.colors.positive : theme.colors.textMuted}
                            />
                            <PresetChipText $active={active}>{preset.label}</PresetChipText>
                        </PresetChip>
                    );
                })}
            </PresetsRow>

            <FormGroup>
                <FieldLabel>{t('incomes.titleLabel')}</FieldLabel>
                <TextField
                    value={title}
                    onChangeText={setTitle}
                    placeholder={t('incomes.titlePlaceholder')}
                    placeholderTextColor={theme.colors.textMuted}
                />
            </FormGroup>

            <TwoColRow>
                <ColHalf>
                    <FormGroup>
                        <FieldLabel>{t('incomes.amountLabel')}</FieldLabel>
                        <TextField
                            value={amount}
                            onChangeText={setAmount}
                            keyboardType="decimal-pad"
                            placeholder="0"
                            placeholderTextColor={theme.colors.textMuted}
                        />
                    </FormGroup>
                </ColHalf>
                <ColHalf>
                    <FormGroup>
                        <FieldLabel>{t('incomes.dateLabel')}</FieldLabel>
                        <TextField
                            value={dateStr}
                            onChangeText={setDateStr}
                            placeholder="01.01.2027"
                            placeholderTextColor={theme.colors.textMuted}
                        />
                    </FormGroup>
                </ColHalf>
            </TwoColRow>

            <FormGroup>
                <FieldLabel>{t('scanner.currencyLabel')}</FieldLabel>
                <ChipsRow>
                    {CURRENCIES.map((item) => (
                        <ChipButton
                            key={item.code}
                            $active={currency === item.code}
                            onPress={() => setCurrency(item.code)}
                        >
                            <ChipLabel $active={currency === item.code}>
                                {`${item.code} ${item.symbol}`}
                            </ChipLabel>
                        </ChipButton>
                    ))}
                </ChipsRow>
            </FormGroup>

            <ToggleCard>
                <ToggleTextCol>
                    <ToggleTitle>{t('incomes.recurringLabel')}</ToggleTitle>
                    <ToggleSubtitle>{t('incomes.recurringHint')}</ToggleSubtitle>
                </ToggleTextCol>
                <CustomSwitch
                    value={isRecurring}
                    enableSandBurst
                    onValueChange={setIsRecurring}
                    accessibilityLabel={t('incomes.recurringLabel')}
                />
            </ToggleCard>

            {isRecurring && (
                <FormGroup>
                    <FieldLabel>{t('incomes.dayOfMonthLabel')}</FieldLabel>
                    <TextField
                        value={dayOfMonth}
                        onChangeText={setDayOfMonth}
                        keyboardType="number-pad"
                        placeholder={t('incomes.dayOfMonthPlaceholder')}
                        placeholderTextColor={theme.colors.textMuted}
                    />
                </FormGroup>
            )}

            <FormGroup>
                <FieldLabel>{t('incomes.noteLabel')}</FieldLabel>
                <TextField
                    value={note}
                    onChangeText={setNote}
                    placeholder={t('incomes.notePlaceholder')}
                    placeholderTextColor={theme.colors.textMuted}
                />
            </FormGroup>

            <ActionRow>
                {Boolean(initialIncome?.id && onDelete) && (
                    <DeleteBtn
                        $confirm={confirmDelete}
                        onPress={handleDelete}
                        disabled={saving}
                    >
                        <Feather
                            name="trash-2"
                            size={15}
                            color={confirmDelete ? '#FFFFFF' : theme.colors.danger}
                        />
                        <DeleteBtnText $confirm={confirmDelete}>
                            {confirmDelete ? t('common.confirmDelete') : t('common.delete')}
                        </DeleteBtnText>
                    </DeleteBtn>
                )}
                <PrimaryBtn
                    onPress={handleSubmit}
                    disabled={!canSave || saving}
                    $disabled={!canSave || saving}
                >
                    <PrimaryBtnText>
                        {saving
                            ? t('common.saving')
                            : initialIncome?.id
                              ? t('common.save')
                              : t('incomes.saveIncome')}
                    </PrimaryBtnText>
                </PrimaryBtn>
            </ActionRow>
        </>
    );
};
