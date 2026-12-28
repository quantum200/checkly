import { useState, useMemo } from 'react';
import { ScrollView, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedMonth } from '../../features/budget/budgetSlice';
import {
    loadBudgetData,
    addReceipt,
    updateReceipt,
    deleteReceipt,
} from '../../features/budget/budgetThunks';
import { calculateBudgetSummary } from '../../utils/budgetMath';
import { getMonthKey } from '../../utils/dateUtils';
import { triggerSuccessHaptic } from '../../utils/haptics';
import { useTranslation } from '../../hooks/useTranslation';
import { MonthSwitcher } from '../../components/MonthSwitcher/MonthSwitcher';
import { ThemeToggleButton } from '../../components/ThemeToggleButton/ThemeToggleButton';
import { SafeBudgetCard } from '../../components/SafeBudgetCard/SafeBudgetCard';
import { QuickAddBar } from '../../components/QuickAddBar/QuickAddBar';
import { ReceiptItem } from '../../components/ReceiptItem/ReceiptItem';
import { EmptyReceiptsCard } from '../../components/EmptyReceiptsCard/EmptyReceiptsCard';
import { ReceiptScannerModal } from '../../components/ReceiptScannerModal/ReceiptScannerModal';
import { ReceiptDetailModal } from '../../components/ReceiptDetailModal/ReceiptDetailModal';
import {
    Screen,
    ContentPad,
    HeaderRow,
    BrandLeft,
    HeaderRight,
    ScreenTitle,
    SectionHeader,
    SectionTitle,
    SectionLink,
    SectionLinkText,
    ListStack,
} from '../../styles/screens/home.styles';

export default function HomeScreen() {
    const dispatch = useDispatch();
    const router = useRouter();
    const { t } = useTranslation();
    const { profile, receipts, subscriptions, aliases, selectedMonth, loading } = useSelector(
        (state) => state.budget,
    );

    const [scannerOpen, setScannerOpen] = useState(false);
    const [selectedReceipt, setSelectedReceipt] = useState(null);

    const summary = useMemo(() => {
        return calculateBudgetSummary({
            profile,
            receipts,
            subscriptions,
            monthKey: selectedMonth,
        });
    }, [profile, receipts, subscriptions, selectedMonth]);

    const recentReceipts = useMemo(() => {
        return receipts
            .filter((item) => getMonthKey(item.spent_at) === selectedMonth)
            .slice(0, 6);
    }, [receipts, selectedMonth]);

    const handleRefresh = () => {
        dispatch(loadBudgetData());
    };

    const handleSaveReceipt = async (receiptPayload) => {
        await dispatch(addReceipt(receiptPayload)).unwrap();
        triggerSuccessHaptic();
    };

    const handleUpdateReceipt = async (id, updates) => {
        await dispatch(updateReceipt({ id, updates })).unwrap();
    };

    const handleDeleteReceipt = async (id) => {
        await dispatch(deleteReceipt(id)).unwrap();
    };

    return (
        <Screen>
            <ScrollView
                style={{ flex: 1 }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={handleRefresh} />
                }
            >
                <ContentPad>
                    <HeaderRow>
                        <BrandLeft>
                            <ScreenTitle>Checkly</ScreenTitle>
                        </BrandLeft>
                        <HeaderRight>
                            <MonthSwitcher
                                monthKey={selectedMonth}
                                onChange={(nextMonth) => dispatch(setSelectedMonth(nextMonth))}
                            />
                            <ThemeToggleButton />
                        </HeaderRight>
                    </HeaderRow>

                    <SafeBudgetCard
                        summary={summary}
                        onPressSpent={() => router.push('/(tabs)/spending')}
                        onPressAvailable={() => router.push('/(tabs)/profile')}
                        onPressSubscriptions={() => router.push('/(tabs)/subscriptions')}
                    />

                    <SectionHeader>
                        <SectionTitle>{t('home.recentTitle')}</SectionTitle>
                        <SectionLink onPress={() => router.push('/(tabs)/spending')}>
                            <SectionLinkText>{t('home.seeAll')}</SectionLinkText>
                        </SectionLink>
                    </SectionHeader>

                    {recentReceipts.length > 0 ? (
                        <ListStack>
                            {recentReceipts.map((item) => (
                                <ReceiptItem
                                    key={item.id}
                                    receipt={item}
                                    onPress={setSelectedReceipt}
                                />
                            ))}
                        </ListStack>
                    ) : (
                        <EmptyReceiptsCard
                            title={t('home.emptyTitle')}
                            subtitle={t('home.emptySubtitle')}
                            actionLabel={t('home.emptyAction')}
                            onAction={() => setScannerOpen(true)}
                        />
                    )}
                </ContentPad>
            </ScrollView>

            <QuickAddBar onOpenScanner={() => setScannerOpen(true)} />

            <ReceiptScannerModal
                visible={scannerOpen}
                onClose={() => setScannerOpen(false)}
                onSaveReceipt={handleSaveReceipt}
                receipts={receipts}
                aliases={aliases}
                baseCurrency={profile.currency || 'UAH'}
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
