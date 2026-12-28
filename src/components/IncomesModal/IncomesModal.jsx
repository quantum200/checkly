import { useState, useMemo } from 'react';
import { Animated, View, Modal, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { getMonthIncomes } from '../../utils/budgetMath';
import { convertCurrency, formatMoney } from '../../utils/currency';
import { formatShortDate } from '../../utils/dateUtils';
import { useSheetSwipeDismiss } from '../../hooks/useSheetSwipeDismiss';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../PopPressable/PopPressable';
import { CustomSwitch } from '../CustomSwitch/CustomSwitch';
import { IncomeForm } from '../IncomeForm/IncomeForm';
import {
    ModalBackdrop,
    BackdropDismiss,
    SheetHandle,
    SheetHeader,
    HeaderLeft,
    BackBtn,
    SheetTitle,
    CloseButton,
    BreakdownCard,
    BreakdownRow,
    BreakdownLabelRow,
    BreakdownLabel,
    BreakdownValue,
    EditBudgetPill,
    EditBudgetPillText,
    BreakdownDivider,
    BreakdownTotalLabel,
    BreakdownTotalValue,
    AddIncomeBtn,
    AddIncomeBtnText,
    SectionLabel,
    ListStack,
    IncomeRow,
    IncomeIconWrap,
    IncomeInfo,
    IncomeTitle,
    IncomeMeta,
    IncomeAmountCol,
    IncomeAmount,
    IncomeConverted,
    EmptyHint,
    EmptyHintText,
} from './IncomesModal.styles';

const formatExactMoney = (amount, currency) => {
    const hasDecimals = !Number.isInteger(Number(amount));
    return formatMoney(amount, currency, { showDecimals: hasDecimals });
};

const IncomesModalContent = ({
    onClose,
    summary,
    incomes,
    monthKey,
    onAddIncome,
    onUpdateIncome,
    onDeleteIncome,
    onOpenBudgetSettings,
}) => {
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const {
        handlePanHandlers,
        headerPanHandlers,
        sheetAnimatedStyle,
        backdropOpacity,
    } = useSheetSwipeDismiss(onClose);

    const [view, setView] = useState('list');
    const [editingIncome, setEditingIncome] = useState(null);

    const baseCurrency = summary.baseCurrency || 'UAH';

    const grouped = useMemo(() => {
        return getMonthIncomes(incomes, monthKey, baseCurrency);
    }, [incomes, monthKey, baseCurrency]);

    const handleOpenNew = () => {
        setEditingIncome(null);
        setView('form');
    };

    const handleOpenEdit = (item) => {
        setEditingIncome(item);
        setView('form');
    };

    const handleBackToList = () => {
        setEditingIncome(null);
        setView('list');
    };

    const handleSaveForm = async (payload) => {
        if (payload.id) {
            const { id, ...updates } = payload;
            await onUpdateIncome(id, updates);
        } else {
            await onAddIncome(payload);
        }
        handleBackToList();
    };

    const handleDeleteForm = async (id) => {
        await onDeleteIncome(id);
        handleBackToList();
    };

    const handleToggleRecurring = (item, nextActive) => {
        onUpdateIncome(item.id, { is_active: nextActive });
    };

    const hasAnyIncomes =
        grouped.recurringAll.length > 0 || grouped.monthOneTime.length > 0;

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
                        <HeaderLeft>
                            {view === 'form' && (
                                <BackBtn
                                    onPress={handleBackToList}
                                    accessibilityLabel={t('incomes.backToList')}
                                >
                                    <Feather
                                        name="chevron-left"
                                        size={17}
                                        color={theme.colors.text}
                                    />
                                </BackBtn>
                            )}
                            <SheetTitle>
                                {view === 'form'
                                    ? editingIncome
                                        ? t('incomes.editTitle')
                                        : t('incomes.newTitle')
                                    : t('incomes.modalTitle')}
                            </SheetTitle>
                        </HeaderLeft>
                        <CloseButton onPress={onClose} accessibilityLabel={t('common.close')}>
                            <Feather name="x" size={18} color={theme.colors.text} />
                        </CloseButton>
                    </SheetHeader>
                </View>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    {view === 'form' ? (
                        <IncomeForm
                            key={editingIncome?.id || 'new'}
                            initialIncome={editingIncome}
                            defaultCurrency={baseCurrency}
                            onSave={handleSaveForm}
                            onDelete={editingIncome ? handleDeleteForm : null}
                        />
                    ) : (
                        <>
                            <BreakdownCard>
                                <BreakdownRow>
                                    <BreakdownLabelRow>
                                        <BreakdownLabel>{t('incomes.baseBudget')}</BreakdownLabel>
                                        {onOpenBudgetSettings && (
                                            <EditBudgetPill onPress={onOpenBudgetSettings}>
                                                <Feather
                                                    name="edit-2"
                                                    size={10}
                                                    color={theme.colors.accent}
                                                />
                                                <EditBudgetPillText>
                                                    {t('incomes.editBudgetLink')}
                                                </EditBudgetPillText>
                                            </EditBudgetPill>
                                        )}
                                    </BreakdownLabelRow>
                                    <BreakdownValue>
                                        {formatMoney(summary.monthlyBudget, baseCurrency)}
                                    </BreakdownValue>
                                </BreakdownRow>

                                <BreakdownRow>
                                    <BreakdownLabel>{t('incomes.monthIncomes')}</BreakdownLabel>
                                    <BreakdownValue
                                        $tone={summary.incomesTotal > 0 ? 'positive' : 'muted'}
                                    >
                                        {`${summary.incomesTotal > 0 ? '+' : ''}${formatMoney(
                                            summary.incomesTotal,
                                            baseCurrency,
                                        )}`}
                                    </BreakdownValue>
                                </BreakdownRow>

                                {summary.fixedExpenses > 0 && (
                                    <BreakdownRow>
                                        <BreakdownLabel>
                                            {t('incomes.fixedExpenses')}
                                        </BreakdownLabel>
                                        <BreakdownValue $tone="muted">
                                            {`-${formatMoney(summary.fixedExpenses, baseCurrency)}`}
                                        </BreakdownValue>
                                    </BreakdownRow>
                                )}

                                {summary.subscriptionsTotal > 0 && (
                                    <BreakdownRow>
                                        <BreakdownLabel>
                                            {t('incomes.subscriptions')}
                                        </BreakdownLabel>
                                        <BreakdownValue $tone="muted">
                                            {`-${formatMoney(
                                                summary.subscriptionsTotal,
                                                baseCurrency,
                                            )}`}
                                        </BreakdownValue>
                                    </BreakdownRow>
                                )}

                                <BreakdownDivider />

                                <BreakdownRow>
                                    <BreakdownTotalLabel>
                                        {t('incomes.availableTotal')}
                                    </BreakdownTotalLabel>
                                    <BreakdownTotalValue>
                                        {formatMoney(summary.spendableBudget, baseCurrency)}
                                    </BreakdownTotalValue>
                                </BreakdownRow>
                            </BreakdownCard>

                            <PopPressable scaleTo={1.03} haptic onPress={handleOpenNew}>
                                <AddIncomeBtn>
                                    <Feather
                                        name="plus"
                                        size={15}
                                        color={theme.colors.accentText}
                                    />
                                    <AddIncomeBtnText>{t('incomes.addIncomeBtn')}</AddIncomeBtnText>
                                </AddIncomeBtn>
                            </PopPressable>

                            {!hasAnyIncomes ? (
                                <EmptyHint>
                                    <EmptyHintText>{t('incomes.emptyText')}</EmptyHintText>
                                </EmptyHint>
                            ) : (
                                <>
                                    {grouped.recurringAll.length > 0 && (
                                        <>
                                            <SectionLabel>
                                                {t('incomes.sectionRecurring')}
                                            </SectionLabel>
                                            <ListStack>
                                                {grouped.recurringAll.map((item) => {
                                                    const inactive = item.is_active === false;
                                                    const isForeign =
                                                        item.currency !== baseCurrency;
                                                    const converted = convertCurrency(
                                                        item.amount,
                                                        item.currency,
                                                        baseCurrency,
                                                    );
                                                    const metaText = inactive
                                                        ? t('incomes.pausedMeta')
                                                        : item.day_of_month
                                                          ? `${t('incomes.recurringMeta')} · ${t(
                                                                'common.dayOfMonth',
                                                                { day: item.day_of_month },
                                                            )}`
                                                          : t('incomes.recurringMeta');
                                                    return (
                                                        <IncomeRow
                                                            key={item.id}
                                                            $inactive={inactive}
                                                            onPress={() => handleOpenEdit(item)}
                                                        >
                                                            <IncomeIconWrap $inactive={inactive}>
                                                                <Feather
                                                                    name="repeat"
                                                                    size={15}
                                                                    color={
                                                                        inactive
                                                                            ? theme.colors.textMuted
                                                                            : theme.colors.positive
                                                                    }
                                                                />
                                                            </IncomeIconWrap>
                                                            <IncomeInfo>
                                                                <IncomeTitle numberOfLines={1}>
                                                                    {item.title}
                                                                </IncomeTitle>
                                                                <IncomeMeta numberOfLines={1}>
                                                                    {metaText}
                                                                </IncomeMeta>
                                                            </IncomeInfo>
                                                            <IncomeAmountCol>
                                                                <IncomeAmount $inactive={inactive}>
                                                                    {`+${formatExactMoney(
                                                                        item.amount,
                                                                        item.currency,
                                                                    )}`}
                                                                </IncomeAmount>
                                                                {isForeign && (
                                                                    <IncomeConverted>
                                                                        {`≈ ${formatMoney(
                                                                            converted,
                                                                            baseCurrency,
                                                                        )}`}
                                                                    </IncomeConverted>
                                                                )}
                                                            </IncomeAmountCol>
                                                            <CustomSwitch
                                                                value={!inactive}
                                                                enableSandBurst
                                                                onValueChange={(nextVal) =>
                                                                    handleToggleRecurring(
                                                                        item,
                                                                        nextVal,
                                                                    )
                                                                }
                                                                accessibilityLabel={t(
                                                                    'incomes.toggleA11y',
                                                                    { name: item.title },
                                                                )}
                                                            />
                                                        </IncomeRow>
                                                    );
                                                })}
                                            </ListStack>
                                        </>
                                    )}

                                    {grouped.monthOneTime.length > 0 && (
                                        <>
                                            <SectionLabel>
                                                {t('incomes.sectionOneTime')}
                                            </SectionLabel>
                                            <ListStack>
                                                {grouped.monthOneTime.map((item) => {
                                                    const isForeign =
                                                        item.currency !== baseCurrency;
                                                    const converted = convertCurrency(
                                                        item.amount,
                                                        item.currency,
                                                        baseCurrency,
                                                    );
                                                    return (
                                                        <IncomeRow
                                                            key={item.id}
                                                            onPress={() => handleOpenEdit(item)}
                                                        >
                                                            <IncomeIconWrap>
                                                                <Feather
                                                                    name="arrow-down-left"
                                                                    size={15}
                                                                    color={theme.colors.positive}
                                                                />
                                                            </IncomeIconWrap>
                                                            <IncomeInfo>
                                                                <IncomeTitle numberOfLines={1}>
                                                                    {item.title}
                                                                </IncomeTitle>
                                                                <IncomeMeta numberOfLines={1}>
                                                                    {formatShortDate(
                                                                        item.received_at,
                                                                        lang,
                                                                    )}
                                                                </IncomeMeta>
                                                            </IncomeInfo>
                                                            <IncomeAmountCol>
                                                                <IncomeAmount>
                                                                    {`+${formatExactMoney(
                                                                        item.amount,
                                                                        item.currency,
                                                                    )}`}
                                                                </IncomeAmount>
                                                                {isForeign && (
                                                                    <IncomeConverted>
                                                                        {`≈ ${formatMoney(
                                                                            converted,
                                                                            baseCurrency,
                                                                        )}`}
                                                                    </IncomeConverted>
                                                                )}
                                                            </IncomeAmountCol>
                                                        </IncomeRow>
                                                    );
                                                })}
                                            </ListStack>
                                        </>
                                    )}
                                </>
                            )}
                        </>
                    )}
                </ScrollView>
            </Animated.View>
        </ModalBackdrop>
    );
};

export const IncomesModal = ({
    visible,
    onClose,
    summary,
    incomes,
    monthKey,
    onAddIncome,
    onUpdateIncome,
    onDeleteIncome,
    onOpenBudgetSettings,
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
                <IncomesModalContent
                    onClose={onClose}
                    summary={summary}
                    incomes={incomes}
                    monthKey={monthKey}
                    onAddIncome={onAddIncome}
                    onUpdateIncome={onUpdateIncome}
                    onDeleteIncome={onDeleteIncome}
                    onOpenBudgetSettings={onOpenBudgetSettings}
                />
            </KeyboardAvoidingView>
        </Modal>
    );
};
