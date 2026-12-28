import { Feather } from '@expo/vector-icons';
import { useTheme } from 'styled-components/native';
import { formatMoney, getCurrencySymbol } from '../../utils/currency';
import { useAnimatedNumber } from '../../hooks/useAnimatedNumber';
import { useTranslation } from '../../hooks/useTranslation';
import { AmbientParticles } from '../AmbientParticles/AmbientParticles';
import { PopPressable } from '../PopPressable/PopPressable';
import {
    CardContainer,
    TopRow,
    CardLabel,
    StatusBadge,
    StatusBadgeText,
    HeroAmountWrap,
    AmountRow,
    DailyAmount,
    DailyCurrency,
    SubNoteRow,
    SubNote,
    ProgressPercentText,
    ProgressOuter,
    ProgressTrack,
    ProgressFill,
    PaceMarker,
    TodayRow,
    TodayDot,
    TodayText,
    MetricsRow,
    MetricTile,
    MetricLabelRow,
    MetricLabel,
    MetricValue,
} from './SafeBudgetCard.styles';

export const SafeBudgetCard = ({
    summary,
    onPressSpent,
    onPressAvailable,
    onPressSubscriptions,
}) => {
    const theme = useTheme();
    const { t } = useTranslation();
    const {
        baseCurrency,
        spendableBudget,
        subscriptionsTotal,
        spentThisMonth,
        spentToday,
        isCurrentMonth,
        monthElapsedRatio = 0,
        remainingBudget,
        remainingDays,
        safeDailyLimit,
        progressRatio,
        status,
    } = summary;

    const isOver = remainingBudget < 0;
    const usedPercent = Math.round(progressRatio * 100);
    const elapsedPercent = Math.round(monthElapsedRatio * 100);
    const animatedDigits = useAnimatedNumber(safeDailyLimit, 340);
    const currencySymbol = getCurrencySymbol(baseCurrency);

    const statusLabel =
        status === 'over'
            ? t('home.statusOver')
            : status === 'warning'
              ? t('home.statusWarning')
              : t('home.statusHealthy');

    return (
        <CardContainer>
            <TopRow>
                <CardLabel>{t('home.safeLimitTitle')}</CardLabel>
                <StatusBadge $status={status}>
                    <StatusBadgeText $status={status}>{statusLabel}</StatusBadgeText>
                </StatusBadge>
            </TopRow>

            <HeroAmountWrap>
                <AmbientParticles />
                <AmountRow>
                    <DailyAmount $isOver={isOver}>{animatedDigits}</DailyAmount>
                    <DailyCurrency $isOver={isOver}>{currencySymbol}</DailyCurrency>
                </AmountRow>
            </HeroAmountWrap>

            <SubNoteRow>
                <SubNote numberOfLines={1}>
                    {isOver
                        ? t('home.overspentNote', {
                              amount: formatMoney(Math.abs(remainingBudget), baseCurrency),
                          })
                        : t('home.remainingNote', {
                              amount: formatMoney(remainingBudget, baseCurrency),
                              days: remainingDays,
                          })}
                </SubNote>
                <ProgressPercentText>
                    {isCurrentMonth
                        ? `${usedPercent}% · ${t('common.ofMonth')} ${elapsedPercent}%`
                        : `${usedPercent}% ${t('common.budgetSuffix')}`}
                </ProgressPercentText>
            </SubNoteRow>

            <ProgressOuter>
                <ProgressTrack>
                    <ProgressFill $ratio={progressRatio} $status={status} />
                </ProgressTrack>
                {isCurrentMonth && <PaceMarker $ratio={monthElapsedRatio} />}
            </ProgressOuter>

            {isCurrentMonth && spentToday > 0 && (
                <TodayRow>
                    <TodayDot />
                    <TodayText>
                        {t('home.spentToday', {
                            amount: formatMoney(spentToday, baseCurrency),
                        })}
                    </TodayText>
                </TodayRow>
            )}

            <MetricsRow>
                <PopPressable
                    containerStyle={{ flex: 1 }}
                    scaleTo={1.04}
                    haptic
                    onPress={onPressSpent}
                >
                    <MetricTile>
                        <MetricLabelRow>
                            <MetricLabel>{t('home.metricSpent')}</MetricLabel>
                            <Feather name="chevron-right" size={12} color={theme.colors.textMuted} />
                        </MetricLabelRow>
                        <MetricValue>{formatMoney(spentThisMonth, baseCurrency)}</MetricValue>
                    </MetricTile>
                </PopPressable>

                <PopPressable
                    containerStyle={{ flex: 1 }}
                    scaleTo={1.04}
                    haptic
                    onPress={onPressAvailable}
                >
                    <MetricTile>
                        <MetricLabelRow>
                            <MetricLabel>{t('home.metricAvailable')}</MetricLabel>
                            <Feather name="edit-2" size={11} color={theme.colors.textMuted} />
                        </MetricLabelRow>
                        <MetricValue>{formatMoney(spendableBudget, baseCurrency)}</MetricValue>
                    </MetricTile>
                </PopPressable>

                <PopPressable
                    containerStyle={{ flex: 1 }}
                    scaleTo={1.04}
                    haptic
                    onPress={onPressSubscriptions}
                >
                    <MetricTile>
                        <MetricLabelRow>
                            <MetricLabel>{t('home.metricSubscriptions')}</MetricLabel>
                            <Feather name="chevron-right" size={12} color={theme.colors.textMuted} />
                        </MetricLabelRow>
                        <MetricValue>{formatMoney(subscriptionsTotal, baseCurrency)}</MetricValue>
                    </MetricTile>
                </PopPressable>
            </MetricsRow>
        </CardContainer>
    );
};
