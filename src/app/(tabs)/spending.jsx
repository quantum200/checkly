import { useState, useMemo, useEffect } from 'react';
import { Animated, Easing, Platform, ScrollView, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { setSelectedMonth } from '../../features/budget/budgetSlice';
import {
    addReceipt,
    updateReceipt,
    deleteReceipt,
    addIncome,
} from '../../features/budget/budgetThunks';
import { getLocalizedCategories, getCategoryMeta } from '../../utils/categories';
import { convertCurrency, formatMoney, getCurrencySymbol } from '../../utils/currency';
import { getMonthKey, formatShortDate, formatDateForInput } from '../../utils/dateUtils';
import {
    buildMerchantRankings,
    buildCategoryBreakdown,
    getAvailableMonthBounds,
} from '../../utils/budgetMath';
import { triggerSelectionHaptic, triggerSuccessHaptic } from '../../utils/haptics';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { useTranslation } from '../../hooks/useTranslation';
import { MonthSwitcher } from '../../components/MonthSwitcher/MonthSwitcher';
import { SegmentedPillSwitch } from '../../components/SegmentedPillSwitch/SegmentedPillSwitch';
import { LivePreviewSand } from '../../components/LivePreviewSand/LivePreviewSand';
import { ReceiptItem } from '../../components/ReceiptItem/ReceiptItem';
import { EmptyReceiptsCard } from '../../components/EmptyReceiptsCard/EmptyReceiptsCard';
import { PopPressable } from '../../components/PopPressable/PopPressable';
import { MerchantRankingList } from '../../components/MerchantRankingList/MerchantRankingList';
import { ReceiptScannerModal } from '../../components/ReceiptScannerModal/ReceiptScannerModal';
import { ReceiptDetailModal } from '../../components/ReceiptDetailModal/ReceiptDetailModal';
import {
    Screen,
    ContentPad,
    HeaderRow,
    HeaderRight,
    ScreenTitle,
    AddIconBtn,
    SearchWrap,
    SearchInput,
    ClearSearchBtn,
    FilterStrip,
    FilterChip,
    FilterChipText,
    SummaryStrip,
    SummaryLabel,
    SummaryAmount,
    DaySection,
    DayHeader,
    DayTitle,
    DayTotal,
    ListStack,
    BreakdownCard,
    BreakdownHeader,
    BreakdownTitle,
    BreakdownTotal,
    StackedBar,
    StackedSegment,
    LegendRow,
    LegendItem,
    LegendDot,
    LegendText,
    EmptyBox,
    EmptyText,
} from '../../styles/screens/spending.styles';

const AnimatedCategoryBar = ({ breakdown, themeMode, lang, animSignal }) => {
    const [barWidth, setBarWidth] = useState(0);
    const [reveal] = useState(() => new Animated.Value(0));

    useEffect(() => {
        reveal.setValue(0);
        const anim = Animated.timing(reveal, {
            toValue: 1,
            duration: 440,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        });
        anim.start();
        return () => anim.stop();
    }, [animSignal, reveal]);

    const handleLayout = (event) => {
        const nextW = Math.round(event.nativeEvent.layout.width);
        if (nextW > 0 && Math.abs(nextW - barWidth) > 2) {
            setBarWidth(nextW);
        }
    };

    const clipWidth = reveal.interpolate({
        inputRange: [0, 1],
        outputRange: [0, Math.max(barWidth, 1)],
    });

    return (
        <StackedBar onLayout={handleLayout}>
            {barWidth > 0 && (
                <Animated.View
                    style={{
                        width: clipWidth,
                        height: '100%',
                        overflow: 'hidden',
                    }}
                >
                    <View
                        style={{
                            width: barWidth,
                            height: '100%',
                            flexDirection: 'row',
                            gap: 2,
                        }}
                    >
                        {breakdown.map((entry) => {
                            const meta = getCategoryMeta(entry.categoryId, themeMode, lang);
                            return (
                                <StackedSegment
                                    key={entry.categoryId}
                                    $weight={entry.total}
                                    $color={meta.color}
                                />
                            );
                        })}
                    </View>
                </Animated.View>
            )}
        </StackedBar>
    );
};

export default function SpendingScreen() {
    const dispatch = useDispatch();
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const { profile, receipts, aliases, incomes, selectedMonth } = useSelector(
        (state) => state.budget,
    );

    const monthBounds = useMemo(() => {
        return getAvailableMonthBounds(receipts, incomes);
    }, [receipts, incomes]);

    const effectiveMonth =
        selectedMonth < monthBounds.minMonth
            ? monthBounds.minMonth
            : selectedMonth > monthBounds.maxMonth
              ? monthBounds.maxMonth
              : selectedMonth;

    useEffect(() => {
        if (effectiveMonth !== selectedMonth) {
            dispatch(setSelectedMonth(effectiveMonth));
        }
    }, [dispatch, effectiveMonth, selectedMonth]);

    const [viewMode, setViewMode] = useState('feed');
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [scannerOpen, setScannerOpen] = useState(false);
    const [selectedReceipt, setSelectedReceipt] = useState(null);
    const [tabFade] = useState(() => new Animated.Value(1));

    const useNativeDriver = Platform.OS !== 'web';
    const baseCurrency = profile.currency || 'UAH';
    const currencySymbol = getCurrencySymbol(baseCurrency);
    const categories = useMemo(() => getLocalizedCategories(lang), [lang]);

    const segmentOptions = useMemo(
        () => [
            { value: 'feed', label: t('spending.tabFeed') },
            { value: 'merchants', label: t('spending.tabMerchants') },
        ],
        [t],
    );

    useEffect(() => {
        tabFade.setValue(0);
        const anim = Animated.timing(tabFade, {
            toValue: 1,
            duration: 210,
            easing: Easing.out(Easing.cubic),
            useNativeDriver,
        });
        anim.start();
        return () => anim.stop();
    }, [viewMode, tabFade, useNativeDriver]);

    const tabTranslateY = tabFade.interpolate({
        inputRange: [0, 1],
        outputRange: [6, 0],
    });

    const monthReceipts = useMemo(() => {
        return receipts.filter((item) => getMonthKey(item.spent_at) === effectiveMonth);
    }, [receipts, effectiveMonth]);

    const filteredReceipts = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        return monthReceipts.filter((item) => {
            if (activeCategory !== 'all' && item.category !== activeCategory) {
                return false;
            }
            if (!query) {
                return true;
            }
            const nameMatch = (item.merchant_name || '').toLowerCase().includes(query);
            const noteMatch = (item.note || '').toLowerCase().includes(query);
            const itemsMatch = Array.isArray(item.items)
                ? item.items.some((line) => (line.name || '').toLowerCase().includes(query))
                : false;
            return nameMatch || noteMatch || itemsMatch;
        });
    }, [monthReceipts, activeCategory, searchQuery]);

    const groupedByDay = useMemo(() => {
        const map = new Map();
        for (const item of filteredReceipts) {
            const dayKey = formatDateForInput(item.spent_at);
            if (!map.has(dayKey)) {
                map.set(dayKey, {
                    dayKey,
                    label: formatShortDate(item.spent_at, lang),
                    total: 0,
                    items: [],
                });
            }
            const group = map.get(dayKey);
            group.items.push(item);
            group.total += convertCurrency(item.amount, item.currency, baseCurrency);
        }
        return Array.from(map.values());
    }, [filteredReceipts, baseCurrency, lang]);

    const filteredTotal = useMemo(() => {
        return filteredReceipts.reduce(
            (sum, item) => sum + convertCurrency(item.amount, item.currency, baseCurrency),
            0,
        );
    }, [filteredReceipts, baseCurrency]);

    const monthTotal = useMemo(() => {
        return monthReceipts.reduce(
            (sum, item) => sum + convertCurrency(item.amount, item.currency, baseCurrency),
            0,
        );
    }, [monthReceipts, baseCurrency]);

    const animatedFilteredTotal = useAnimatedNumber(filteredTotal, 280);
    const animatedMonthTotal = useAnimatedNumber(monthTotal, 300);

    const summarySignal = `${effectiveMonth}-${activeCategory}-${searchQuery.trim()}-${Math.round(filteredTotal)}`;
    const breakdownSignal = `${effectiveMonth}-${Math.round(monthTotal)}-${viewMode}`;

    const merchantRankings = useMemo(() => {
        return buildMerchantRankings(receipts, effectiveMonth, baseCurrency);
    }, [receipts, effectiveMonth, baseCurrency]);

    const categoryBreakdown = useMemo(() => {
        return buildCategoryBreakdown(receipts, effectiveMonth, baseCurrency);
    }, [receipts, effectiveMonth, baseCurrency]);

    const handleSaveReceipt = async (receiptPayload) => {
        await dispatch(addReceipt(receiptPayload)).unwrap();
        triggerSuccessHaptic();
    };

    const handleSaveIncome = async (incomePayload) => {
        await dispatch(addIncome(incomePayload)).unwrap();
        triggerSuccessHaptic();
    };

    const handleUpdateReceipt = async (id, updates) => {
        await dispatch(updateReceipt({ id, updates })).unwrap();
    };

    const handleDeleteReceipt = async (id) => {
        await dispatch(deleteReceipt(id)).unwrap();
    };

    const handleSelectCategoryFromBar = (categoryId) => {
        triggerSelectionHaptic();
        setActiveCategory(categoryId);
        setViewMode('feed');
    };

    return (
        <Screen>
            <ScrollView showsVerticalScrollIndicator={false}>
                <ContentPad>
                    <HeaderRow>
                        <ScreenTitle>{t('spending.title')}</ScreenTitle>
                        <HeaderRight>
                            <MonthSwitcher
                                monthKey={effectiveMonth}
                                minMonth={monthBounds.minMonth}
                                maxMonth={monthBounds.maxMonth}
                                onChange={(nextMonth) => dispatch(setSelectedMonth(nextMonth))}
                            />
                            <PopPressable
                                scaleTo={1.08}
                                haptic
                                onPress={() => setScannerOpen(true)}
                                accessibilityLabel={t('spending.addReceiptA11y')}
                            >
                                <AddIconBtn>
                                    <Feather name="plus" size={17} color={theme.colors.accentText} />
                                </AddIconBtn>
                            </PopPressable>
                        </HeaderRight>
                    </HeaderRow>

                    <SegmentedPillSwitch
                        options={segmentOptions}
                        value={viewMode}
                        onChange={setViewMode}
                        fullWidth
                        variant="surface"
                        burstStyle="ripple"
                    />

                    <Animated.View
                        style={{
                            gap: 14,
                            opacity: tabFade,
                            transform: [{ translateY: tabTranslateY }],
                        }}
                    >
                        {viewMode === 'feed' ? (
                            <>
                                <SearchWrap>
                                    <Feather name="search" size={15} color={theme.colors.textMuted} />
                                    <SearchInput
                                        value={searchQuery}
                                        onChangeText={setSearchQuery}
                                        placeholder={t('spending.searchPlaceholder')}
                                        placeholderTextColor={theme.colors.textMuted}
                                    />
                                    {Boolean(searchQuery) && (
                                        <ClearSearchBtn
                                            onPress={() => setSearchQuery('')}
                                            accessibilityLabel={t('spending.clearSearch')}
                                        >
                                            <Feather
                                                name="x"
                                                size={14}
                                                color={theme.colors.textMuted}
                                            />
                                        </ClearSearchBtn>
                                    )}
                                </SearchWrap>

                                <FilterStrip
                                    horizontal
                                    showsHorizontalScrollIndicator={false}
                                    contentContainerStyle={{
                                        paddingVertical: 3,
                                        paddingHorizontal: 1,
                                    }}
                                >
                                    <PopPressable
                                        scaleTo={1.06}
                                        haptic
                                        onPress={() => setActiveCategory('all')}
                                    >
                                        <FilterChip $active={activeCategory === 'all'}>
                                            <FilterChipText $active={activeCategory === 'all'}>
                                                {t('common.all')}
                                            </FilterChipText>
                                        </FilterChip>
                                    </PopPressable>
                                    {categories.map((category) => (
                                        <PopPressable
                                            key={category.id}
                                            scaleTo={1.06}
                                            haptic
                                            onPress={() => setActiveCategory(category.id)}
                                        >
                                            <FilterChip $active={activeCategory === category.id}>
                                                <FilterChipText
                                                    $active={activeCategory === category.id}
                                                >
                                                    {category.shortLabel}
                                                </FilterChipText>
                                            </FilterChip>
                                        </PopPressable>
                                    ))}
                                </FilterStrip>

                                <SummaryStrip>
                                    <LivePreviewSand signal={summarySignal} showIdle={false} />
                                    <SummaryLabel>
                                        {t('spending.receiptsCount', {
                                            count: filteredReceipts.length,
                                        })}
                                    </SummaryLabel>
                                    <SummaryAmount>
                                        {`${animatedFilteredTotal} ${currencySymbol}`}
                                    </SummaryAmount>
                                </SummaryStrip>

                                {groupedByDay.length > 0 ? (
                                    groupedByDay.map((group) => (
                                        <DaySection key={group.dayKey}>
                                            <DayHeader>
                                                <DayTitle>{group.label}</DayTitle>
                                                <DayTotal>
                                                    -{formatMoney(group.total, baseCurrency)}
                                                </DayTotal>
                                            </DayHeader>
                                            <ListStack>
                                                {group.items.map((item) => (
                                                    <ReceiptItem
                                                        key={item.id}
                                                        receipt={item}
                                                        hideDate
                                                        onPress={setSelectedReceipt}
                                                    />
                                                ))}
                                            </ListStack>
                                        </DaySection>
                                    ))
                                ) : monthReceipts.length === 0 ? (
                                    <EmptyReceiptsCard
                                        title={t('spending.emptyMonthTitle')}
                                        subtitle={t('spending.emptyMonthSubtitle')}
                                        actionLabel={t('spending.emptyMonthAction')}
                                        onAction={() => setScannerOpen(true)}
                                    />
                                ) : (
                                    <EmptyBox>
                                        <EmptyText>
                                            {searchQuery
                                                ? t('spending.emptySearch')
                                                : t('spending.emptyCategory')}
                                        </EmptyText>
                                    </EmptyBox>
                                )}
                            </>
                        ) : (
                            <>
                                {categoryBreakdown.length > 0 && (
                                    <BreakdownCard>
                                        <BreakdownHeader>
                                            <BreakdownTitle>
                                                {t('spending.byCategory')}
                                            </BreakdownTitle>
                                            <BreakdownTotal>
                                                {`${animatedMonthTotal} ${currencySymbol}`}
                                            </BreakdownTotal>
                                        </BreakdownHeader>
                                        <AnimatedCategoryBar
                                            breakdown={categoryBreakdown}
                                            themeMode={theme.mode}
                                            lang={lang}
                                            animSignal={breakdownSignal}
                                        />
                                        <LegendRow>
                                            {categoryBreakdown.map((entry) => {
                                                const meta = getCategoryMeta(
                                                    entry.categoryId,
                                                    theme.mode,
                                                    lang,
                                                );
                                                return (
                                                    <LegendItem
                                                        key={entry.categoryId}
                                                        onPress={() =>
                                                            handleSelectCategoryFromBar(
                                                                entry.categoryId,
                                                            )
                                                        }
                                                    >
                                                        <LegendDot $color={meta.color} />
                                                        <LegendText>
                                                            {`${meta.shortLabel} ${entry.percent}%`}
                                                        </LegendText>
                                                    </LegendItem>
                                                );
                                            })}
                                        </LegendRow>
                                    </BreakdownCard>
                                )}

                                <MerchantRankingList
                                    rankings={merchantRankings}
                                    baseCurrency={baseCurrency}
                                    selectedMonth={effectiveMonth}
                                    onSelectReceipt={setSelectedReceipt}
                                />
                            </>
                        )}
                    </Animated.View>
                </ContentPad>
            </ScrollView>

            <ReceiptScannerModal
                visible={scannerOpen}
                onClose={() => setScannerOpen(false)}
                onSaveReceipt={handleSaveReceipt}
                onSaveIncome={handleSaveIncome}
                receipts={receipts}
                aliases={aliases}
                baseCurrency={baseCurrency}
            />

            <ReceiptDetailModal
                receipt={selectedReceipt}
                visible={Boolean(selectedReceipt)}
                onClose={() => setSelectedReceipt(null)}
                onUpdate={handleUpdateReceipt}
                onDelete={handleDeleteReceipt}
            />
        </Screen>
    );
}
