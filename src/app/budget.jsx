import { useState, useMemo, useRef, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import {
    updateProfile,
    addIncome,
    updateIncome,
    deleteIncome,
} from '../features/budget/budgetThunks';
import { calculateBudgetSummary, getMonthIncomes } from '../utils/budgetMath';
import {
    convertCurrency,
    formatMoney,
    getCurrencySymbol,
    getLocalizedCurrencies,
} from '../utils/currency';
import { formatMonthLabel, formatShortDate } from '../utils/dateUtils';
import { triggerSelectionHaptic, triggerSuccessHaptic } from '../utils/haptics';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import { useTranslation } from '../hooks/useTranslation';
import { PopPressable } from '../components/PopPressable/PopPressable';
import { CustomSwitch } from '../components/CustomSwitch/CustomSwitch';
import { LivePreviewSand } from '../components/LivePreviewSand/LivePreviewSand';
import { SandBurst } from '../components/SandBurst/SandBurst';
import { IncomeSheetModal } from '../components/IncomeSheetModal/IncomeSheetModal';
import {
    Screen,
    ContentPad,
    HeaderRow,
    HeaderLeft,
    BackCircle,
    ScreenTitle,
    AddPill,
    AddPillText,
    HeroCard,
    HeroTopRow,
    HeroLabel,
    MonthPill,
    MonthPillText,
    HeroAmountRow,
    HeroAmount,
    HeroCurrency,
    LivePreviewBox,
    LivePreviewLabel,
    LivePreviewValue,
    BreakdownList,
    BreakdownRow,
    BreakdownLabel,
    BreakdownValue,
    SectionBlock,
    SectionHeaderRow,
    SectionHeading,
    SectionSubLabel,
    ListStack,
    IncomeRow,
    IncomeIconWrap,
    IncomeInfo,
    IncomeTitle,
    IncomeMeta,
    IncomeAmountCol,
    IncomeAmount,
    IncomeConverted,
    EmptyCard,
    EmptyText,
    EmptyActionPill,
    EmptyActionText,
    SettingsCard,
    CardSubtitle,
    FieldLabel,
    FieldHint,
    Input,
    ChipsRow,
    Chip,
    ChipText,
    SaveActionWrap,
    PrimaryButton,
    PrimaryButtonText,
} from '../styles/screens/budget.styles';

const formatExactMoney = (amount, currency) => {
    const hasDecimals = !Number.isInteger(Number(amount));
    return formatMoney(amount, currency, { showDecimals: hasDecimals });
};

export default function BudgetScreen() {
    const dispatch = useDispatch();
    const router = useRouter();
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const { profile, receipts, subscriptions, incomes, selectedMonth } = useSelector(
        (state) => state.budget,
    );

    const [budgetDraft, setBudgetDraft] = useState(null);
    const [fixedDraft, setFixedDraft] = useState(null);
    const [currencyDraft, setCurrencyDraft] = useState(null);
    const [savedHint, setSavedHint] = useState(false);
    const [saveBurstKey, setSaveBurstKey] = useState(0);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [editingIncome, setEditingIncome] = useState(null);
    const savedTimerRef = useRef(null);

    useEffect(() => {
        return () => {
            if (savedTimerRef.current) {
                clearTimeout(savedTimerRef.current);
            }
        };
    }, []);

    const monthlyBudget = budgetDraft ?? String(profile.monthly_budget ?? 20000);
    const fixedExpenses = fixedDraft ?? String(profile.fixed_expenses ?? 0);
    const currency = currencyDraft ?? (profile.currency || 'UAH');

    const currencies = useMemo(() => getLocalizedCurrencies(lang), [lang]);

    const liveSummary = useMemo(() => {
        return calculateBudgetSummary({
            profile: {
                ...profile,
                monthly_budget: Number(String(monthlyBudget).replace(',', '.')) || 0,
                fixed_expenses: Number(String(fixedExpenses).replace(',', '.')) || 0,
                currency,
            },
            receipts,
            subscriptions,
            incomes,
            monthKey: selectedMonth,
        });
    }, [
        profile,
        monthlyBudget,
        fixedExpenses,
        currency,
        receipts,
        subscriptions,
        incomes,
        selectedMonth,
    ]);

    const grouped = useMemo(() => {
        return getMonthIncomes(incomes, selectedMonth, currency);
    }, [incomes, selectedMonth, currency]);

    const animatedSpendable = useAnimatedNumber(liveSummary.spendableBudget, 300);
    const animatedDailyLimit = useAnimatedNumber(liveSummary.safeDailyLimit, 280);
    const currencySymbol = getCurrencySymbol(currency);
    const previewSignal = `${Math.round(liveSummary.safeDailyLimit)}-${currency}-${Math.round(liveSummary.incomesTotal)}`;
    const hasAnyIncomes =
        grouped.recurringAll.length > 0 || grouped.monthOneTime.length > 0;

    const handleBack = () => {
        triggerSelectionHaptic();
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace('/(tabs)/profile');
        }
    };

    const handleOpenNew = () => {
        setEditingIncome(null);
        setSheetOpen(true);
    };

    const handleOpenEdit = (item) => {
        setEditingIncome(item);
        setSheetOpen(true);
    };

    const handleSaveIncome = async (payload) => {
        if (payload.id) {
            const { id, ...updates } = payload;
            await dispatch(updateIncome({ id, updates })).unwrap();
        } else {
            await dispatch(addIncome(payload)).unwrap();
        }
        triggerSuccessHaptic();
    };

    const handleToggleRecurring = (item, nextActive) => {
        dispatch(updateIncome({ id: item.id, updates: { is_active: nextActive } }));
    };

    const handleDeleteIncome = async (id) => {
        await dispatch(deleteIncome(id)).unwrap();
    };

    const handleSelectCurrency = (nextCode) => {
        if (nextCode === currency) {
            return;
        }
        triggerSelectionHaptic();
        setCurrencyDraft(nextCode);
    };

    const handleSaveBudget = async () => {
        await dispatch(
            updateProfile({
                monthly_budget: Number(String(monthlyBudget).replace(',', '.')) || 0,
                fixed_expenses: Number(String(fixedExpenses).replace(',', '.')) || 0,
                currency,
            }),
        ).unwrap();
        setBudgetDraft(null);
        setFixedDraft(null);
        setCurrencyDraft(null);
        triggerSuccessHaptic();
        setSaveBurstKey((prev) => prev + 1);
        setSavedHint(true);
        if (savedTimerRef.current) {
            clearTimeout(savedTimerRef.current);
        }
        savedTimerRef.current = setTimeout(() => setSavedHint(false), 2200);
    };

    return (
        <Screen>
            <ScrollView
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <ContentPad>
                    <HeaderRow>
                        <HeaderLeft>
                            <PopPressable
                                scaleTo={1.08}
                                onPress={handleBack}
                                accessibilityLabel={t('common.back')}
                            >
                                <BackCircle>
                                    <Feather
                                        name="chevron-left"
                                        size={19}
                                        color={theme.colors.text}
                                    />
                                </BackCircle>
                            </PopPressable>
                            <ScreenTitle numberOfLines={1}>
                                {t('budgetScreen.title')}
                            </ScreenTitle>
                        </HeaderLeft>

                        <PopPressable scaleTo={1.05} haptic onPress={handleOpenNew}>
                            <AddPill>
                                <Feather
                                    name="plus"
                                    size={14}
                                    color={theme.colors.accentText}
                                />
                                <AddPillText>{t('common.add')}</AddPillText>
                            </AddPill>
                        </PopPressable>
                    </HeaderRow>

                    <HeroCard>
                        <HeroTopRow>
                            <HeroLabel>{t('incomes.availableTotal')}</HeroLabel>
                            <MonthPill>
                                <MonthPillText>
                                    {formatMonthLabel(selectedMonth, lang)}
                                </MonthPillText>
                            </MonthPill>
                        </HeroTopRow>

                        <HeroAmountRow>
                            <HeroAmount>{animatedSpendable}</HeroAmount>
                            <HeroCurrency>{currencySymbol}</HeroCurrency>
                        </HeroAmountRow>

                        <LivePreviewBox>
                            <LivePreviewSand signal={previewSignal} />
                            <LivePreviewLabel>
                                {t('profile.livePreviewLabel')}
                            </LivePreviewLabel>
                            <LivePreviewValue>
                                {`${animatedDailyLimit} ${currencySymbol} ${t('common.perDay')}`}
                            </LivePreviewValue>
                        </LivePreviewBox>

                        <BreakdownList>
                            <BreakdownRow>
                                <BreakdownLabel>{t('incomes.baseBudget')}</BreakdownLabel>
                                <BreakdownValue>
                                    {formatMoney(liveSummary.monthlyBudget, currency)}
                                </BreakdownValue>
                            </BreakdownRow>

                            <BreakdownRow>
                                <BreakdownLabel>{t('incomes.monthIncomes')}</BreakdownLabel>
                                <BreakdownValue
                                    $tone={
                                        liveSummary.incomesTotal > 0 ? 'positive' : 'muted'
                                    }
                                >
                                    {`${liveSummary.incomesTotal > 0 ? '+' : ''}${formatMoney(
                                        liveSummary.incomesTotal,
                                        currency,
                                    )}`}
                                </BreakdownValue>
                            </BreakdownRow>

                            {liveSummary.fixedExpenses > 0 && (
                                <BreakdownRow>
                                    <BreakdownLabel>
                                        {t('incomes.fixedExpenses')}
                                    </BreakdownLabel>
                                    <BreakdownValue $tone="muted">
                                        {`-${formatMoney(liveSummary.fixedExpenses, currency)}`}
                                    </BreakdownValue>
                                </BreakdownRow>
                            )}

                            {liveSummary.subscriptionsTotal > 0 && (
                                <BreakdownRow>
                                    <BreakdownLabel>
                                        {t('incomes.subscriptions')}
                                    </BreakdownLabel>
                                    <BreakdownValue $tone="muted">
                                        {`-${formatMoney(
                                            liveSummary.subscriptionsTotal,
                                            currency,
                                        )}`}
                                    </BreakdownValue>
                                </BreakdownRow>
                            )}
                        </BreakdownList>
                    </HeroCard>

                    <SectionBlock>
                        <SectionHeaderRow>
                            <SectionHeading>{t('budgetScreen.sourcesTitle')}</SectionHeading>
                        </SectionHeaderRow>

                        {!hasAnyIncomes ? (
                            <EmptyCard>
                                <EmptyText>{t('incomes.emptyText')}</EmptyText>
                                <PopPressable scaleTo={1.04} haptic onPress={handleOpenNew}>
                                    <EmptyActionPill>
                                        <Feather
                                            name="plus"
                                            size={14}
                                            color={theme.colors.accent}
                                        />
                                        <EmptyActionText>
                                            {t('incomes.addIncomeBtn')}
                                        </EmptyActionText>
                                    </EmptyActionPill>
                                </PopPressable>
                            </EmptyCard>
                        ) : (
                            <>
                                {grouped.recurringAll.length > 0 && (
                                    <>
                                        <SectionSubLabel>
                                            {t('incomes.sectionRecurring')}
                                        </SectionSubLabel>
                                        <ListStack>
                                            {grouped.recurringAll.map((item) => {
                                                const inactive = item.is_active === false;
                                                const isForeign = item.currency !== currency;
                                                const converted = convertCurrency(
                                                    item.amount,
                                                    item.currency,
                                                    currency,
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
                                                                        currency,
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
                                        <SectionSubLabel>
                                            {t('incomes.sectionOneTime')}
                                        </SectionSubLabel>
                                        <ListStack>
                                            {grouped.monthOneTime.map((item) => {
                                                const isForeign = item.currency !== currency;
                                                const converted = convertCurrency(
                                                    item.amount,
                                                    item.currency,
                                                    currency,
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
                                                                        currency,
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
                    </SectionBlock>

                    <SettingsCard>
                        <SectionHeading>{t('budgetScreen.baseParamsTitle')}</SectionHeading>
                        <CardSubtitle>{t('profile.budgetSubtitle')}</CardSubtitle>

                        <FieldLabel>{t('budgetScreen.baseBudgetLabel')}</FieldLabel>
                        <FieldHint>{t('budgetScreen.baseBudgetHint')}</FieldHint>
                        <Input
                            value={monthlyBudget}
                            onChangeText={setBudgetDraft}
                            keyboardType="decimal-pad"
                            placeholder="0"
                            placeholderTextColor={theme.colors.textMuted}
                        />

                        <FieldLabel>{t('profile.fixedExpensesLabel')}</FieldLabel>
                        <Input
                            value={fixedExpenses}
                            onChangeText={setFixedDraft}
                            keyboardType="decimal-pad"
                            placeholder="0"
                            placeholderTextColor={theme.colors.textMuted}
                        />

                        <FieldLabel>{t('profile.currencyLabel')}</FieldLabel>
                        <ChipsRow>
                            {currencies.map((item) => (
                                <Chip
                                    key={item.code}
                                    $active={currency === item.code}
                                    onPress={() => handleSelectCurrency(item.code)}
                                >
                                    <ChipText $active={currency === item.code}>
                                        {item.label}
                                    </ChipText>
                                </Chip>
                            ))}
                        </ChipsRow>

                        <SaveActionWrap>
                            <PopPressable scaleTo={1.03} onPress={handleSaveBudget}>
                                <PrimaryButton>
                                    {savedHint && (
                                        <Feather
                                            name="check"
                                            size={15}
                                            color={theme.colors.accentText}
                                        />
                                    )}
                                    <PrimaryButtonText>
                                        {savedHint
                                            ? t('common.saved')
                                            : t('profile.saveSettings')}
                                    </PrimaryButtonText>
                                </PrimaryButton>
                            </PopPressable>
                            <SandBurst triggerKey={saveBurstKey} mode="radial" duration={500} />
                        </SaveActionWrap>
                    </SettingsCard>
                </ContentPad>
            </ScrollView>

            <IncomeSheetModal
                visible={sheetOpen}
                income={editingIncome}
                defaultCurrency={currency}
                onClose={() => setSheetOpen(false)}
                onSave={handleSaveIncome}
                onDelete={handleDeleteIncome}
            />
        </Screen>
    );
}
