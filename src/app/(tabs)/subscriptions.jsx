import { useState, useMemo, useRef, useEffect } from 'react';
import { ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import {
    addSubscription,
    updateSubscription,
    deleteSubscription,
} from '../../features/budget/budgetThunks';
import { getSubscriptionsSummary } from '../../utils/budgetMath';
import { getCurrencySymbol } from '../../utils/currency';
import { getDaysUntilBillingDay, formatDaysUntilLabel } from '../../utils/dateUtils';
import { triggerSuccessHaptic } from '../../utils/haptics';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { useTranslation } from '../../hooks/useTranslation';
import { PopPressable } from '../../components/PopPressable/PopPressable';
import { AerodynamicSandFlow } from '../../components/AerodynamicSandFlow/AerodynamicSandFlow';
import { SubscriptionCard } from '../../components/SubscriptionCard/SubscriptionCard';
import { SubscriptionModal } from '../../components/SubscriptionModal/SubscriptionModal';
import {
    Screen,
    ContentPad,
    HeaderRow,
    ScreenTitle,
    AddPill,
    AddPillText,
    SummaryCard,
    SummaryLabel,
    HeroFlowArea,
    HeroAmountRow,
    AmountGroup,
    TotalMonthly,
    TotalCurrency,
    ActivePill,
    ActivePillText,
    BottomMetaRow,
    MetaCol,
    MetaLabel,
    MetaValue,
    NoteBanner,
    NoteBannerText,
    NoteCloseBtn,
    ListStack,
    SectionLabel,
    EmptyCard,
    EmptyText,
} from '../../styles/screens/subscriptions.styles';

const TOGGLE_SETTLE_MS = 380;

export default function SubscriptionsScreen() {
    const dispatch = useDispatch();
    const theme = useTheme();
    const { lang, t } = useTranslation();
    const { profile, subscriptions } = useSelector((state) => state.budget);

    const [modalOpen, setModalOpen] = useState(false);
    const [editingSub, setEditingSub] = useState(null);
    const [showInfoBanner, setShowInfoBanner] = useState(true);
    const [settlingBuckets, setSettlingBuckets] = useState({});
    const [amountBox, setAmountBox] = useState(null);
    const settleTimersRef = useRef({});

    useEffect(() => {
        const timers = settleTimersRef.current;
        return () => {
            Object.values(timers).forEach((timerId) => clearTimeout(timerId));
        };
    }, []);

    const baseCurrency = profile.currency || 'UAH';
    const currencySymbol = getCurrencySymbol(baseCurrency);

    const summary = useMemo(() => {
        return getSubscriptionsSummary(subscriptions, baseCurrency);
    }, [subscriptions, baseCurrency]);

    const animatedMonthly = useAnimatedNumber(summary.monthlyTotal, 340);
    const animatedYearly = useAnimatedNumber(summary.yearlyTotal, 340);

    const nextUpcoming = useMemo(() => {
        const liveActive = subscriptions
            .filter((item) => item.is_active)
            .sort(
                (a, b) =>
                    getDaysUntilBillingDay(a.billing_day) -
                    getDaysUntilBillingDay(b.billing_day),
            );
        return liveActive[0] || null;
    }, [subscriptions]);

    const activeSubs = useMemo(() => {
        return subscriptions
            .filter((item) => {
                const pinned = settlingBuckets[item.id];
                if (pinned) {
                    return pinned === 'active';
                }
                return item.is_active;
            })
            .sort(
                (a, b) =>
                    getDaysUntilBillingDay(a.billing_day) -
                    getDaysUntilBillingDay(b.billing_day),
            );
    }, [subscriptions, settlingBuckets]);

    const pausedSubs = useMemo(() => {
        return subscriptions.filter((item) => {
            const pinned = settlingBuckets[item.id];
            if (pinned) {
                return pinned === 'paused';
            }
            return !item.is_active;
        });
    }, [subscriptions, settlingBuckets]);

    const handleAmountLayout = (event) => {
        const { width, height } = event.nativeEvent.layout;
        if (width <= 0 || height <= 0) {
            return;
        }
        const nextBox = {
            x: 18,
            y: 14,
            width: Math.round(width),
            height: Math.round(height),
        };
        setAmountBox((prev) => {
            if (
                prev &&
                Math.abs(prev.width - nextBox.width) <= 3 &&
                Math.abs(prev.height - nextBox.height) <= 2
            ) {
                return prev;
            }
            return nextBox;
        });
    };

    const handleOpenNew = () => {
        setEditingSub(null);
        setModalOpen(true);
    };

    const handleOpenEdit = (sub) => {
        setEditingSub(sub);
        setModalOpen(true);
    };

    const handleToggleActive = (id, isActive) => {
        const previousBucket = isActive ? 'paused' : 'active';
        setSettlingBuckets((prev) => ({ ...prev, [id]: previousBucket }));

        if (settleTimersRef.current[id]) {
            clearTimeout(settleTimersRef.current[id]);
        }

        settleTimersRef.current[id] = setTimeout(() => {
            delete settleTimersRef.current[id];
            setSettlingBuckets((prev) => {
                if (!(id in prev)) {
                    return prev;
                }
                const next = { ...prev };
                delete next[id];
                return next;
            });
        }, TOGGLE_SETTLE_MS);

        dispatch(updateSubscription({ id, updates: { is_active: isActive } }));
    };

    const handleSave = async (payload) => {
        if (payload.id) {
            const { id, ...updates } = payload;
            await dispatch(updateSubscription({ id, updates })).unwrap();
            triggerSuccessHaptic();
            return;
        }
        await dispatch(addSubscription(payload)).unwrap();
        triggerSuccessHaptic();
    };

    const handleDelete = async (id) => {
        await dispatch(deleteSubscription(id)).unwrap();
    };

    return (
        <Screen>
            <ScrollView showsVerticalScrollIndicator={false}>
                <ContentPad>
                    <HeaderRow>
                        <ScreenTitle>{t('subscriptions.title')}</ScreenTitle>
                        <PopPressable scaleTo={1.05} haptic onPress={handleOpenNew}>
                            <AddPill>
                                <Feather name="plus" size={14} color={theme.colors.accentText} />
                                <AddPillText>{t('common.add')}</AddPillText>
                            </AddPill>
                        </PopPressable>
                    </HeaderRow>

                    <SummaryCard>
                        <SummaryLabel>{t('subscriptions.perMonthSeparate')}</SummaryLabel>

                        <HeroFlowArea>
                            <AerodynamicSandFlow obstacle={amountBox} />
                            <HeroAmountRow>
                                <AmountGroup onLayout={handleAmountLayout}>
                                    <TotalMonthly>{animatedMonthly}</TotalMonthly>
                                    <TotalCurrency>{currencySymbol}</TotalCurrency>
                                </AmountGroup>
                                <ActivePill>
                                    <ActivePillText>
                                        {t('subscriptions.activeCount', {
                                            count: summary.activeCount,
                                        })}
                                    </ActivePillText>
                                </ActivePill>
                            </HeroAmountRow>
                        </HeroFlowArea>

                        <BottomMetaRow>
                            <MetaCol>
                                <MetaLabel>{t('subscriptions.perYearLabel')}</MetaLabel>
                                <MetaValue>{`${animatedYearly} ${currencySymbol}`}</MetaValue>
                            </MetaCol>
                            <MetaCol $wide>
                                <MetaLabel>{t('subscriptions.nextChargeLabel')}</MetaLabel>
                                <MetaValue numberOfLines={1}>
                                    {nextUpcoming
                                        ? `${nextUpcoming.name} · ${formatDaysUntilLabel(
                                              getDaysUntilBillingDay(nextUpcoming.billing_day),
                                              lang,
                                          ).toLowerCase()}`
                                        : t('subscriptions.noActive')}
                                </MetaValue>
                            </MetaCol>
                        </BottomMetaRow>
                    </SummaryCard>

                    {showInfoBanner && (
                        <NoteBanner>
                            <NoteBannerText>{t('subscriptions.infoBanner')}</NoteBannerText>
                            <NoteCloseBtn
                                onPress={() => setShowInfoBanner(false)}
                                accessibilityLabel={t('subscriptions.hideHint')}
                            >
                                <Feather name="x" size={15} color={theme.colors.textMuted} />
                            </NoteCloseBtn>
                        </NoteBanner>
                    )}

                    {subscriptions.length === 0 ? (
                        <EmptyCard>
                            <EmptyText>{t('subscriptions.emptyText')}</EmptyText>
                        </EmptyCard>
                    ) : (
                        <>
                            {activeSubs.length > 0 && (
                                <>
                                    <SectionLabel>{t('subscriptions.sectionActive')}</SectionLabel>
                                    <ListStack>
                                        {activeSubs.map((item) => (
                                            <SubscriptionCard
                                                key={item.id}
                                                subscription={item}
                                                baseCurrency={baseCurrency}
                                                onPress={handleOpenEdit}
                                                onToggleActive={handleToggleActive}
                                            />
                                        ))}
                                    </ListStack>
                                </>
                            )}

                            {pausedSubs.length > 0 && (
                                <>
                                    <SectionLabel>{t('subscriptions.sectionPaused')}</SectionLabel>
                                    <ListStack>
                                        {pausedSubs.map((item) => (
                                            <SubscriptionCard
                                                key={item.id}
                                                subscription={item}
                                                baseCurrency={baseCurrency}
                                                onPress={handleOpenEdit}
                                                onToggleActive={handleToggleActive}
                                            />
                                        ))}
                                    </ListStack>
                                </>
                            )}
                        </>
                    )}
                </ContentPad>
            </ScrollView>

            <SubscriptionModal
                visible={modalOpen}
                subscription={editingSub}
                defaultCurrency={baseCurrency}
                onClose={() => setModalOpen(false)}
                onSave={handleSave}
                onDelete={handleDelete}
            />
        </Screen>
    );
}
